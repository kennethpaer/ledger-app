import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  Image,
  ScrollView,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import * as DocumentPicker from 'expo-document-picker';
import * as FileSystem from 'expo-file-system';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { COLORS } from '../constants';
import { parseReceiptImage, parseReceiptPdf, ParsedReceipt } from '../api/anthropic';
import { loadCategories } from '../storage/expenses';

type Nav = NativeStackNavigationProp<RootStackParamList>;

export function ReceiptCaptureScreen() {
  const navigation = useNavigation<Nav>();
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const [loadingText, setLoadingText] = useState('Analyzing receipt...');

  const processImage = async (uri: string, mimeType: 'image/jpeg' | 'image/png' | 'image/webp') => {
    setPreview(uri);
    setLoading(true);
    setLoadingText('Reading receipt...');
    try {
      const base64 = await FileSystem.readAsStringAsync(uri, {
        encoding: FileSystem.EncodingType.Base64,
      });
      setLoadingText('Extracting details with AI...');
      const categories = await loadCategories();
      const parsed = await parseReceiptImage(base64, mimeType, categories);
      navigation.navigate('AddExpense', {
        receiptUri: uri,
        prefill: {
          vendor: parsed.vendor,
          amount: parsed.amount,
          date: parsed.date,
          categoryId: parsed.category,
          description: parsed.description,
        },
      });
    } catch (err: any) {
      Alert.alert('Parsing Failed', err.message ?? 'Could not read receipt. You can enter details manually.');
      navigation.navigate('AddExpense', { receiptUri: uri });
    } finally {
      setLoading(false);
    }
  };

  const processPdf = async (uri: string) => {
    setLoading(true);
    setLoadingText('Reading PDF...');
    try {
      const base64 = await FileSystem.readAsStringAsync(uri, {
        encoding: FileSystem.EncodingType.Base64,
      });
      setLoadingText('Extracting details with AI...');
      const categories = await loadCategories();
      const parsed = await parseReceiptPdf(base64, categories);
      navigation.navigate('AddExpense', {
        receiptUri: uri,
        prefill: {
          vendor: parsed.vendor,
          amount: parsed.amount,
          date: parsed.date,
          categoryId: parsed.category,
          description: parsed.description,
        },
      });
    } catch (err: any) {
      Alert.alert('Parsing Failed', err.message ?? 'Could not read PDF. You can enter details manually.');
      navigation.navigate('AddExpense', {});
    } finally {
      setLoading(false);
    }
  };

  const takePhoto = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission Required', 'Camera access is needed to take receipt photos.');
      return;
    }
    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ['images'],
      quality: 0.85,
      base64: false,
    });
    if (!result.canceled && result.assets[0]) {
      const asset = result.assets[0];
      const mime = (asset.mimeType as any) ?? 'image/jpeg';
      await processImage(asset.uri, mime);
    }
  };

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      quality: 0.85,
      base64: false,
    });
    if (!result.canceled && result.assets[0]) {
      const asset = result.assets[0];
      const mime = (asset.mimeType as any) ?? 'image/jpeg';
      await processImage(asset.uri, mime);
    }
  };

  const pickPdf = async () => {
    const result = await DocumentPicker.getDocumentAsync({
      type: 'application/pdf',
      copyToCacheDirectory: true,
    });
    if (!result.canceled && result.assets[0]) {
      await processPdf(result.assets[0].uri);
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        {preview && (
          <Image source={{ uri: preview }} style={styles.previewImage} resizeMode="contain" />
        )}
        <ActivityIndicator size="large" color={COLORS.gold} style={{ marginTop: 32 }} />
        <Text style={styles.loadingText}>{loadingText}</Text>
        <Text style={styles.loadingSubText}>Claude AI is reading your receipt</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Capture Receipt</Text>
      <Text style={styles.subtitle}>
        Take a photo, upload an image, or import a PDF. Claude AI will extract all details automatically.
      </Text>

      <View style={styles.options}>
        <TouchableOpacity style={styles.optionCard} onPress={takePhoto} activeOpacity={0.75}>
          <View style={[styles.optionIcon, { backgroundColor: COLORS.gold + '22' }]}>
            <Text style={styles.optionEmoji}>📷</Text>
          </View>
          <Text style={styles.optionTitle}>Take Photo</Text>
          <Text style={styles.optionDesc}>Use camera to photograph receipt</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.optionCard} onPress={pickImage} activeOpacity={0.75}>
          <View style={[styles.optionIcon, { backgroundColor: '#6A8FE022' }]}>
            <Text style={styles.optionEmoji}>🖼️</Text>
          </View>
          <Text style={styles.optionTitle}>Photo Library</Text>
          <Text style={styles.optionDesc}>Select receipt from gallery</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.optionCard} onPress={pickPdf} activeOpacity={0.75}>
          <View style={[styles.optionIcon, { backgroundColor: '#E06A9B22' }]}>
            <Text style={styles.optionEmoji}>📄</Text>
          </View>
          <Text style={styles.optionTitle}>Import PDF</Text>
          <Text style={styles.optionDesc}>Upload a PDF invoice or receipt</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        style={styles.skipBtn}
        onPress={() => navigation.navigate('AddExpense', {})}
      >
        <Text style={styles.skipText}>Enter manually instead</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    padding: 24,
    paddingTop: 32,
  },
  title: {
    color: COLORS.gold,
    fontSize: 26,
    fontWeight: '700',
    marginBottom: 10,
  },
  subtitle: {
    color: COLORS.textSecondary,
    fontSize: 14,
    lineHeight: 21,
    marginBottom: 32,
  },
  options: {
    gap: 14,
  },
  optionCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  optionIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  optionEmoji: {
    fontSize: 22,
  },
  optionTitle: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 3,
  },
  optionDesc: {
    color: COLORS.textMuted,
    fontSize: 12,
  },
  skipBtn: {
    marginTop: 32,
    alignItems: 'center',
    paddingVertical: 14,
  },
  skipText: {
    color: COLORS.textMuted,
    fontSize: 14,
    textDecorationLine: 'underline',
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  previewImage: {
    width: '100%',
    height: 220,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  loadingText: {
    color: COLORS.gold,
    fontSize: 18,
    fontWeight: '600',
    marginTop: 20,
  },
  loadingSubText: {
    color: COLORS.textMuted,
    fontSize: 13,
    marginTop: 6,
  },
});

import { Category } from '../types';

const API_KEY = process.env.EXPO_PUBLIC_ANTHROPIC_API_KEY ?? '';
const API_URL = 'https://api.anthropic.com/v1/messages';

export interface ParsedReceipt {
  vendor: string;
  amount: number;
  date: string;
  category: string;
  description: string;
}

export async function parseReceiptImage(
  base64Image: string,
  mimeType: 'image/jpeg' | 'image/png' | 'image/webp',
  categories: Category[]
): Promise<ParsedReceipt> {
  const categoryList = categories.map(c => `${c.id} (${c.name})`).join(', ');

  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': API_KEY,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify({
      model: 'claude-opus-4-7',
      max_tokens: 512,
      messages: [
        {
          role: 'user',
          content: [
            {
              type: 'image',
              source: {
                type: 'base64',
                media_type: mimeType,
                data: base64Image,
              },
            },
            {
              type: 'text',
              text: `Analyze this receipt image and extract the expense details.

Available category IDs: ${categoryList}

Respond with ONLY a valid JSON object (no markdown, no explanation) with exactly these fields:
{
  "vendor": "store or restaurant name",
  "amount": 12.34,
  "date": "YYYY-MM-DD",
  "category": "one of the category IDs listed above",
  "description": "brief description of purchase"
}

If you cannot determine a field, use reasonable defaults: vendor="Unknown", amount=0, date="${new Date().toISOString().slice(0, 10)}", category="other", description="Receipt expense".`,
            },
          ],
        },
      ],
    }),
  });

  if (!response.ok) {
    const err = await response.text();
    throw new Error(`Anthropic API error ${response.status}: ${err}`);
  }

  const data = await response.json();
  const text: string = data.content?.[0]?.text ?? '{}';

  const jsonMatch = text.match(/\{[\s\S]*\}/);
  if (!jsonMatch) throw new Error('No JSON found in response');

  const parsed = JSON.parse(jsonMatch[0]) as ParsedReceipt;

  const validCategoryIds = categories.map(c => c.id);
  if (!validCategoryIds.includes(parsed.category)) {
    parsed.category = 'other';
  }

  return parsed;
}

export async function parseReceiptPdf(
  base64Pdf: string,
  categories: Category[]
): Promise<ParsedReceipt> {
  const categoryList = categories.map(c => `${c.id} (${c.name})`).join(', ');

  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': API_KEY,
      'anthropic-version': '2023-06-01',
      'anthropic-beta': 'pdfs-2024-09-25',
    },
    body: JSON.stringify({
      model: 'claude-opus-4-7',
      max_tokens: 512,
      messages: [
        {
          role: 'user',
          content: [
            {
              type: 'document',
              source: {
                type: 'base64',
                media_type: 'application/pdf',
                data: base64Pdf,
              },
            },
            {
              type: 'text',
              text: `Analyze this receipt/invoice PDF and extract the expense details.

Available category IDs: ${categoryList}

Respond with ONLY a valid JSON object (no markdown, no explanation) with exactly these fields:
{
  "vendor": "store or business name",
  "amount": 12.34,
  "date": "YYYY-MM-DD",
  "category": "one of the category IDs listed above",
  "description": "brief description of purchase"
}

If you cannot determine a field, use reasonable defaults: vendor="Unknown", amount=0, date="${new Date().toISOString().slice(0, 10)}", category="other", description="Receipt expense".`,
            },
          ],
        },
      ],
    }),
  });

  if (!response.ok) {
    const err = await response.text();
    throw new Error(`Anthropic API error ${response.status}: ${err}`);
  }

  const data = await response.json();
  const text: string = data.content?.[0]?.text ?? '{}';

  const jsonMatch = text.match(/\{[\s\S]*\}/);
  if (!jsonMatch) throw new Error('No JSON found in response');

  const parsed = JSON.parse(jsonMatch[0]) as ParsedReceipt;

  const validCategoryIds = categories.map(c => c.id);
  if (!validCategoryIds.includes(parsed.category)) {
    parsed.category = 'other';
  }

  return parsed;
}

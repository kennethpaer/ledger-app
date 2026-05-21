---
name: project-ledger-app
description: Ledger expense tracking app — Expo/TypeScript project on the user's Desktop
metadata:
  type: project
---

Ledger is an Expo + TypeScript expense tracking app built from scratch in `C:\Users\kpaer.NCETRADE\Desktop\ledger-app`.

**Why:** User wanted a personal mobile expense tracker with AI-powered receipt scanning (Claude claude-opus-4-7 via Anthropic API).

**How to apply:** When working on this project, the full app is already scaffolded — don't re-scaffold. Refer to existing screen/component paths. The API key goes in `.env` as `EXPO_PUBLIC_ANTHROPIC_API_KEY`.

Key architecture:
- `src/api/anthropic.ts` — receipt parsing (image + PDF) via Claude claude-opus-4-7
- `src/storage/expenses.ts` — AsyncStorage CRUD for expenses and categories
- `src/hooks/useExpenses.ts` — single hook wiring storage to React state
- `src/screens/` — 6 screens: List, ReceiptCapture, AddExpense, EditExpense, Detail, CategoryManager
- `src/constants/index.ts` — `COLORS` (dark theme, gold `#C9A96E`), `DEFAULT_CATEGORIES`
- TypeScript compiles clean (`npx tsc --noEmit`)

import type { SpendingSummary } from './aiCoach';

export interface ParsedTransaction {
  date: string;
  amount: number;
  description: string;
  category: string;
}

const CATEGORY_KEYWORDS: Record<string, string[]> = {
  'Food & Dining': ['market', 'restaurant', 'cafe', 'coffee', 'migros', 'bim', 'a101', 'carrefour', 'yemeksepeti', 'getir', 'food', 'burger', 'pizza'],
  'Transport': ['akbil', 'taxi', 'uber', 'taksi', 'benzin', 'petrol', 'akaryakit', 'otopark', 'toll', 'metro', 'otobus'],
  'Subscriptions': ['netflix', 'spotify', 'youtube', 'apple', 'google', 'amazon', 'disney', 'hulu', 'subscription', 'abonelik'],
  'Shopping': ['zara', 'h&m', 'trendyol', 'hepsiburada', 'amazon', 'shop', 'mağaza', 'giyim'],
  'Entertainment': ['cinema', 'sinema', 'bilet', 'ticket', 'eğlence', 'oyun', 'game', 'bar'],
  'Health': ['eczane', 'pharmacy', 'doktor', 'doctor', 'hastane', 'hospital', 'medikal'],
  'Bills': ['elektrik', 'su', 'doğalgaz', 'internet', 'telefon', 'fatura', 'electric', 'water', 'gas'],
};

function categorize(description: string): string {
  const lower = description.toLowerCase();
  for (const [cat, keywords] of Object.entries(CATEGORY_KEYWORDS)) {
    if (keywords.some(k => lower.includes(k))) return cat;
  }
  return 'Other';
}

export function buildSpendingSummary(transactions: ParsedTransaction[], prevTransactions: ParsedTransaction[] = []): SpendingSummary {
  const totalSpend = transactions.reduce((s, t) => s + Math.abs(t.amount), 0);

  const categoryMap: Record<string, number> = {};
  for (const t of transactions) {
    const cat = t.category;
    categoryMap[cat] = (categoryMap[cat] ?? 0) + Math.abs(t.amount);
  }

  const prevCategoryMap: Record<string, number> = {};
  for (const t of prevTransactions) {
    prevCategoryMap[t.category] = (prevCategoryMap[t.category] ?? 0) + Math.abs(t.amount);
  }

  const categories = Object.entries(categoryMap).map(([name, amount]) => {
    const prev = prevCategoryMap[name] ?? 0;
    const changePercent = prev > 0 ? Math.round(((amount - prev) / prev) * 100) : 0;
    return { name, amount, changePercent };
  });

  const essentials = (categoryMap['Food & Dining'] ?? 0) + (categoryMap['Transport'] ?? 0) + (categoryMap['Bills'] ?? 0);
  const essentialsPercent = totalSpend > 0 ? Math.round((essentials / totalSpend) * 100) : 0;
  const subscriptions = categoryMap['Subscriptions'] ?? 0;

  return { essentialsPercent, subscriptions, totalSpend, categories };
}

export async function parsePdfBuffer(buffer: Buffer): Promise<ParsedTransaction[]> {
  try {
    const pdfParse = await import('pdf-parse');
    const data = await pdfParse.default(buffer);
    return parseTextTransactions(data.text);
  } catch (err) {
    console.error('PDF parse error:', err);
    return [];
  }
}

export function parseTextTransactions(text: string): ParsedTransaction[] {
  const lines = text.split('\n').filter(l => l.trim().length > 0);
  const transactions: ParsedTransaction[] = [];

  // Generic pattern: date + description + amount
  const pattern = /(\d{1,2}[.\/\-]\d{1,2}[.\/\-]\d{2,4})\s+(.+?)\s+([\-+]?\d+[.,]\d{2})/;

  for (const line of lines) {
    const match = line.match(pattern);
    if (match) {
      const [, dateStr, description, amountStr] = match;
      const amount = parseFloat(amountStr.replace(',', '.').replace('.', ''));
      if (!isNaN(amount) && amount !== 0) {
        transactions.push({
          date: dateStr,
          amount: Math.abs(amount),
          description: description.trim(),
          category: categorize(description),
        });
      }
    }
  }

  return transactions;
}

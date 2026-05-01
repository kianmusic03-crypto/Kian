import XLSX from 'xlsx';
import type { ParsedTransaction } from './pdfParser';

function categorize(description: string): string {
  const lower = description.toLowerCase();
  const CATEGORY_KEYWORDS: Record<string, string[]> = {
    'Food & Dining': ['market', 'restaurant', 'cafe', 'migros', 'bim', 'a101', 'carrefour', 'yemeksepeti', 'getir'],
    'Transport': ['akbil', 'taxi', 'uber', 'benzin', 'petrol', 'metro', 'otobus'],
    'Subscriptions': ['netflix', 'spotify', 'youtube', 'apple', 'google', 'amazon'],
    'Shopping': ['zara', 'h&m', 'trendyol', 'hepsiburada'],
    'Entertainment': ['cinema', 'sinema', 'bilet', 'ticket'],
    'Health': ['eczane', 'pharmacy', 'doktor'],
    'Bills': ['elektrik', 'su', 'dogalgaz', 'internet', 'telefon', 'fatura'],
  };
  for (const [cat, keywords] of Object.entries(CATEGORY_KEYWORDS)) {
    if (keywords.some(k => lower.includes(k))) return cat;
  }
  return 'Other';
}

export function parseExcelBuffer(buffer: Buffer): ParsedTransaction[] {
  const workbook = XLSX.read(buffer, { type: 'buffer' });
  const sheet = workbook.Sheets[workbook.SheetNames[0]];
  const rows = XLSX.utils.sheet_to_json<Record<string, unknown>>(sheet);
  const transactions: ParsedTransaction[] = [];

  for (const row of rows) {
    // Try common column patterns
    const dateVal = row['Date'] ?? row['Tarih'] ?? row['date'] ?? '';
    const descVal = row['Description'] ?? row['Açıklama'] ?? row['description'] ?? '';
    const amountVal = row['Amount'] ?? row['Tutar'] ?? row['amount'] ?? 0;

    const amount = typeof amountVal === 'number' ? Math.abs(amountVal) : parseFloat(String(amountVal).replace(',', '.'));

    if (!isNaN(amount) && amount > 0 && descVal) {
      transactions.push({
        date: String(dateVal),
        amount,
        description: String(descVal),
        category: categorize(String(descVal)),
      });
    }
  }

  return transactions;
}

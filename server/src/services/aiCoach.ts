import Anthropic from '@anthropic-ai/sdk';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export interface SpendingSummary {
  essentialsPercent: number;
  subscriptions: number;
  totalSpend: number;
  categories: Array<{ name: string; amount: number; changePercent: number }>;
}

export interface CoachAnalysis {
  coachMessage: string;
  warnings: string[];
  ruleViolations: Array<{ rule: string; category: string; current: number; target: number }>;
  priority: string;
  goalFeedback: string | null;
}

interface UserProfile {
  name: string;
  country: string;
  currency: string;
  monthlyIncome?: number;
  goal?: string;
  language: string;
}

function getMockAnalysis(summary: SpendingSummary): CoachAnalysis {
  const violations = [];
  const warnings = [];

  if (summary.essentialsPercent > 50) {
    violations.push({ rule: '25-15-50-10', category: 'essentials', current: summary.essentialsPercent, target: 50 });
    warnings.push(`Essential spending at ${summary.essentialsPercent}% — target is 50%`);
  }
  if (summary.subscriptions > 500) {
    warnings.push(`${summary.subscriptions} on subscriptions — review unused ones`);
  }

  return {
    coachMessage: warnings.length > 0
      ? `${warnings[0]}. Focus on this first.`
      : 'Good week. Keep investing consistently.',
    warnings,
    ruleViolations: violations,
    priority: violations.length > 0 ? 'harcama_azalt' : 'yatirim',
    goalFeedback: null,
  };
}

function buildSystemPrompt(profile: UserProfile, config: { tone: string; instructions?: string | null }): string {
  return `You are KARPAY's personal finance coach.
Tone: ${config.tone}
${config.instructions ? `Additional instructions: ${config.instructions}` : ''}

Knowledge base:
- 25-15-50-10 rule: 25% growth, 15% security, 50% essentials, 10% rewards
- Lifestyle creep detection
- Subscription trap identification
- Emergency fund: 3-6 months baseline
- Compound interest importance
- Avalanche debt method

User: ${profile.name}, ${profile.country}, ${profile.currency}${profile.monthlyIncome ?? ''}, Goal: ${profile.goal ?? 'general savings'}

Rules:
1. Specific numbers only
2. Max 2-3 sentences
3. Most critical issue first
4. No investment advice — general info only
5. Correct unrealistic goals
6. Respond in ${profile.language}`;
}

function buildAnalysisPrompt(summary: SpendingSummary): string {
  return `Weekly spending summary:
Total: ${summary.totalSpend}
Essentials: ${summary.essentialsPercent}%
Subscriptions: ${summary.subscriptions}

Categories:
${summary.categories.map(c => `${c.name}: ${c.amount} (${c.changePercent > 0 ? '+' : ''}${c.changePercent}% vs last)`).join('\n')}

Respond with JSON: { "coachMessage": "...", "warnings": [...], "ruleViolations": [...], "priority": "...", "goalFeedback": null }`;
}

export async function analyzeSpending(summary: SpendingSummary, profile: UserProfile): Promise<CoachAnalysis> {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey || apiKey === 'mock') {
    return getMockAnalysis(summary);
  }

  const config = await prisma.coachConfig.findFirst() ?? { tone: 'balanced', instructions: null };

  try {
    const client = new Anthropic({ apiKey });
    const response = await client.messages.create({
      model: 'claude-sonnet-4-5',
      max_tokens: 512,
      system: buildSystemPrompt(profile, config),
      messages: [{ role: 'user', content: buildAnalysisPrompt(summary) }],
    });

    const text = response.content[0].type === 'text' ? response.content[0].text : '';
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]) as CoachAnalysis;
    }
  } catch (err) {
    console.error('Claude API error:', err);
  }

  return getMockAnalysis(summary);
}

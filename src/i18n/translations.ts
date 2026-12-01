export type Language = 'zh' | 'en';

/**
 * Prioritize Traditional Chinese if the device/browser language is Chinese (zh-HK, zh-TW, zh-Hant, etc.),
 * otherwise default to English.
 */
export function detectPreferredLanguage(): Language {
  if (typeof navigator === 'undefined') return 'en';
  const langs = navigator.languages?.length ? navigator.languages : [navigator.language];
  for (const lang of langs) {
    if (!lang) continue;
    const normalized = lang.toLowerCase();
    if (normalized.startsWith('zh')) {
      return 'zh';
    }
    if (normalized.startsWith('en')) {
      return 'en';
    }
  }
  return 'en';
}

export const translations = {
  zh: {
    appTitle: '餐廳小費計數機',
    appSubtitle: '快速對比 Tip % · 多人輕鬆分單',
    themeSystem: '跟隨系統',
    themeLight: '淺色',
    themeDark: '深色',
    billLabel: '帳單金額',
    billPlaceholder: '0.00',
    clear: '清除',
    roundingLabel: '總額取整',
    roundNone: '精確計算',
    roundNearest: '四捨五入 ($1)',
    roundUp: '向上取整 ($1)',
    splitSection: '多人分單 (AA 制)',
    personUnit: '人',
    comparisonSection: '小費百分比對比',
    customTipLabel: '自訂 Tip %',
    tipCol: '小費',
    totalCol: '總數',
    perPersonCol: '每人',
    summarySection: '帳單明細',
    billRow: '帳單金額',
    tipRow: '小費',
    grandTotalRow: '應付總額',
    perPersonTotalRow: '每人應付',
    perPersonBreakdown: '帳單 {bill} ＋ 小費 {tip}',
    footerCopyright: '© {year} PlanckBit · 版權所有',
  },
  en: {
    appTitle: 'Tip Calculator',
    appSubtitle: 'Quick tip comparison · Easy bill split',
    themeSystem: 'Auto',
    themeLight: 'Light',
    themeDark: 'Dark',
    billLabel: 'Bill Amount',
    billPlaceholder: '0.00',
    clear: 'Clear',
    roundingLabel: 'Rounding',
    roundNone: 'Exact',
    roundNearest: 'Nearest $1',
    roundUp: 'Round Up $1',
    splitSection: 'Split Bill',
    personUnit: 'people',
    comparisonSection: 'Tip Comparison',
    customTipLabel: 'Custom Tip %',
    tipCol: 'Tip',
    totalCol: 'Total',
    perPersonCol: 'Each',
    summarySection: 'Summary',
    billRow: 'Bill Amount',
    tipRow: 'Tip',
    grandTotalRow: 'Grand Total',
    perPersonTotalRow: 'Per Person',
    perPersonBreakdown: '{bill} bill + {tip} tip',
    footerCopyright: '© {year} PlanckBit. All rights reserved.',
  },
} as const;

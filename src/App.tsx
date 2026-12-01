import { useEffect, useMemo, useState } from 'react';
import {
  ChevronDown,
  Globe,
  Moon,
  Sun,
  SunMoon,
  Users,
} from 'lucide-react';
import { AdBanner } from './components/AdBanner';
import { detectPreferredLanguage, translations, type Language } from './i18n/translations';
import {
  calculateBill,
  calculateComparison,
  type RoundingMode,
} from './utils/calculator';

type ThemeMode = 'system' | 'light' | 'dark';

const PRESET_TIPS = [10, 15, 18, 20, 25];
const CURRENCY = '$';
const CURRENT_YEAR = String(new Date().getFullYear());

function formatMoney(amount: number): string {
  return `${CURRENCY}${amount.toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function App() {
  // Theme: default to 'system' (follows phone light/dark mode)
  const [themeMode, setThemeMode] = useState<ThemeMode>(() => {
    const saved = localStorage.getItem('tipcalc_theme') as ThemeMode | null;
    return saved === 'light' || saved === 'dark' || saved === 'system' ? saved : 'system';
  });

  // Language: prioritize phone language unless user explicitly toggled
  const [lang, setLang] = useState<Language>(() => {
    const saved = localStorage.getItem('tipcalc_lang') as Language | null;
    return saved === 'zh' || saved === 'en' ? saved : detectPreferredLanguage();
  });

  const t = translations[lang];

  // Apply light/dark class on <html> and listen to system changes when in 'system' mode
  useEffect(() => {
    const root = document.documentElement;
    const media = window.matchMedia('(prefers-color-scheme: dark)');

    const applyTheme = () => {
      const isDark =
        themeMode === 'dark' || (themeMode === 'system' && media.matches);
      root.classList.toggle('dark', isDark);
    };

    applyTheme();
    media.addEventListener('change', applyTheme);
    return () => media.removeEventListener('change', applyTheme);
  }, [themeMode]);

  const cycleTheme = () => {
    const next: ThemeMode =
      themeMode === 'system' ? 'light' : themeMode === 'light' ? 'dark' : 'system';
    setThemeMode(next);
    localStorage.setItem('tipcalc_theme', next);
  };

  const toggleLanguage = () => {
    const next: Language = lang === 'zh' ? 'en' : 'zh';
    setLang(next);
    localStorage.setItem('tipcalc_lang', next);
  };

  // Bill & Tip state
  const [billInput, setBillInput] = useState<string>('100');
  const [selectedTipPercent, setSelectedTipPercent] = useState<number>(18);
  const [customTipInput, setCustomTipInput] = useState<string>('18');
  const [peopleCount, setPeopleCount] = useState<number>(1);
  const [rounding, setRounding] = useState<RoundingMode>('none');

  const billAmount = Math.max(0, parseFloat(billInput) || 0);

  const comparisonRows = useMemo(
    () => calculateComparison(billAmount, PRESET_TIPS, peopleCount, rounding),
    [billAmount, peopleCount, rounding],
  );

  const activeResult = useMemo(
    () =>
      calculateBill({
        billAmount,
        tipPercent: selectedTipPercent,
        peopleCount,
        rounding,
      }),
    [billAmount, selectedTipPercent, peopleCount, rounding],
  );

  const ThemeIcon =
    themeMode === 'system' ? SunMoon : themeMode === 'light' ? Sun : Moon;
  const themeLabel =
    themeMode === 'system'
      ? t.themeSystem
      : themeMode === 'light'
        ? t.themeLight
        : t.themeDark;

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 dark:bg-stone-950 dark:text-stone-100 transition-colors">
      <div className="mx-auto max-w-xl px-4 py-4 sm:py-6 md:max-w-3xl">
        {/* Header */}
        <header className="mb-4 flex items-center justify-between gap-3">
          <div>
            <h1 className="text-xl font-bold tracking-tight sm:text-2xl">
              {t.appTitle}
            </h1>
            <p className="text-xs text-stone-500 dark:text-stone-400 sm:text-sm">
              {t.appSubtitle}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={cycleTheme}
              className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-white px-3 py-1.5 text-xs font-medium text-stone-700 shadow-xs hover:bg-stone-100 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-200 dark:hover:bg-stone-800"
              aria-label="Toggle theme"
            >
              <ThemeIcon className="h-3.5 w-3.5" />
              <span>{themeLabel}</span>
            </button>
            <button
              type="button"
              onClick={toggleLanguage}
              className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-white px-3 py-1.5 text-xs font-medium text-stone-700 shadow-xs hover:bg-stone-100 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-200 dark:hover:bg-stone-800"
              aria-label="Switch language"
            >
              <Globe className="h-3.5 w-3.5" />
              <span>{lang === 'zh' ? 'EN' : '繁中'}</span>
            </button>
          </div>
        </header>

        <main className="space-y-3.5">
          {/* 1. Bill Amount & Rounding (Horizontal on desktop) */}
          <section className="rounded-2xl border border-stone-200 bg-white p-4 shadow-xs dark:border-stone-800 dark:bg-stone-900">
            <div className="flex flex-col gap-3.5 md:flex-row md:items-end md:gap-5">
              <div className="flex-1">
                <div className="mb-1.5 flex items-center justify-between">
                  <label
                    htmlFor="bill-input"
                    className="text-sm font-semibold text-stone-700 dark:text-stone-200"
                  >
                    {t.billLabel}
                  </label>
                  {billInput && (
                    <button
                      type="button"
                      onClick={() => setBillInput('')}
                      className="text-xs font-medium text-stone-400 hover:text-stone-600 dark:hover:text-stone-200"
                    >
                      {t.clear}
                    </button>
                  )}
                </div>

                <div className="relative">
                  <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-2xl font-bold text-stone-400">
                    {CURRENCY}
                  </span>
                  <input
                    id="bill-input"
                    type="number"
                    inputMode="decimal"
                    step="0.01"
                    min="0"
                    placeholder={t.billPlaceholder}
                    value={billInput}
                    onChange={(e) => setBillInput(e.target.value)}
                    className="w-full rounded-xl border border-stone-200 bg-stone-50 py-2.5 pl-12 pr-4 text-right text-3xl font-bold tracking-tight outline-none focus:border-amber-500 dark:border-stone-700 dark:bg-stone-800/80 dark:focus:border-amber-400"
                  />
                </div>
              </div>

              <div className="md:w-84 md:shrink-0">
                <span className="mb-1.5 block text-xs font-medium text-stone-500 dark:text-stone-400">
                  {t.roundingLabel}
                </span>
                <div className="grid grid-cols-3 gap-1 rounded-xl border border-stone-200 bg-stone-50 p-1 dark:border-stone-700 dark:bg-stone-800/80">
                  {(
                    [
                      ['none', t.roundNone],
                      ['nearest', t.roundNearest],
                      ['up', t.roundUp],
                    ] as const
                  ).map(([mode, label]) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setRounding(mode)}
                      className={`whitespace-nowrap rounded-lg px-2.5 py-2 text-xs font-medium transition ${
                        rounding === mode
                          ? 'bg-white text-stone-900 shadow-xs dark:bg-stone-700 dark:text-stone-100'
                          : 'text-stone-500 hover:text-stone-800 dark:text-stone-400'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* 2. Multi-Percentage Tip Comparison (5-column horizontal grid on desktop) */}
          <section className="rounded-2xl border border-stone-200 bg-white p-4 shadow-xs dark:border-stone-800 dark:bg-stone-900">
            <h2 className="mb-2.5 text-sm font-semibold text-stone-700 dark:text-stone-200">
              {t.comparisonSection}
            </h2>

            <div className="grid grid-cols-1 gap-2 md:grid-cols-5 md:gap-2.5">
              {comparisonRows.map(({ tipPercent, result }) => {
                const isSelected = selectedTipPercent === tipPercent;
                return (
                  <button
                    key={tipPercent}
                    type="button"
                    onClick={() => {
                      setSelectedTipPercent(tipPercent);
                      setCustomTipInput(String(tipPercent));
                    }}
                    className={`flex w-full items-center justify-between rounded-xl border px-3 py-2 text-left transition md:flex-col md:items-stretch md:justify-between md:p-3 ${
                      isSelected
                        ? 'border-amber-500 bg-amber-50/80 ring-1 ring-amber-500 dark:border-amber-400 dark:bg-amber-950/30 dark:ring-amber-400'
                        : 'border-stone-200 bg-stone-50/60 hover:border-stone-300 dark:border-stone-800 dark:bg-stone-800/40 dark:hover:border-stone-700'
                    }`}
                  >
                    <div className="flex items-center gap-3 md:mb-2 md:justify-between md:gap-0">
                      <span
                        className={`inline-flex min-w-[3.25rem] justify-center rounded-lg px-2 py-1 text-sm font-bold md:min-w-0 md:px-2.5 md:py-0.5 ${
                          isSelected
                            ? 'bg-amber-600 text-white dark:bg-amber-500 dark:text-stone-950'
                            : 'bg-stone-200/80 text-stone-700 dark:bg-stone-700 dark:text-stone-200'
                        }`}
                      >
                        {tipPercent}%
                      </span>
                      <div className="md:hidden">
                        <div className="text-xs text-stone-500 dark:text-stone-400">
                          {t.tipCol}
                        </div>
                        <div className="text-sm font-bold tabular-nums text-amber-700 dark:text-amber-400">
                          +{formatMoney(result.tipAmount)}
                        </div>
                      </div>
                    </div>

                    <div className="text-right md:text-left">
                      <div className="text-[11px] uppercase tracking-wide text-stone-400 md:hidden">
                        {t.totalCol}
                      </div>
                      <div className="text-base font-bold tabular-nums md:text-lg">
                        {formatMoney(result.grandTotal)}
                      </div>
                      <div className="hidden md:mt-1 md:flex md:items-baseline md:justify-between md:gap-1">
                        <span className="text-xs text-stone-500 dark:text-stone-400">
                          {t.tipCol}
                        </span>
                        <span className="text-sm font-bold tabular-nums text-amber-700 dark:text-amber-400">
                          +{formatMoney(result.tipAmount)}
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Compact Inline Custom Tip */}
            <div className="mt-3 flex flex-wrap items-center gap-3 rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 dark:border-stone-800 dark:bg-stone-800/50">
              <label
                htmlFor="custom-tip-input"
                className="shrink-0 text-xs font-medium text-stone-600 dark:text-stone-300"
              >
                {t.customTipLabel}
              </label>
              <input
                type="range"
                min="0"
                max="35"
                step="0.5"
                value={Math.min(35, selectedTipPercent)}
                onChange={(e) => {
                  const val = parseFloat(e.target.value);
                  setSelectedTipPercent(val);
                  setCustomTipInput(String(val));
                }}
                aria-label={t.customTipLabel}
                className="min-w-24 flex-1 accent-amber-600 dark:accent-amber-400"
              />
              <div className="relative w-20 shrink-0">
                <input
                  id="custom-tip-input"
                  type="number"
                  inputMode="decimal"
                  min="0"
                  max="100"
                  step="0.5"
                  value={customTipInput}
                  onChange={(e) => {
                    setCustomTipInput(e.target.value);
                    const val = parseFloat(e.target.value);
                    setSelectedTipPercent(Number.isFinite(val) ? Math.max(0, val) : 0);
                  }}
                  className="w-full rounded-lg border border-stone-200 bg-white px-2 py-1 pr-5 text-right text-sm font-bold outline-none focus:border-amber-500 dark:border-stone-700 dark:bg-stone-900"
                />
                <span className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-xs text-stone-400">
                  %
                </span>
              </div>
              <div className="flex w-full items-center justify-end gap-3 border-t border-stone-200/80 pt-1.5 text-xs dark:border-stone-700/80 sm:w-auto sm:border-t-0 sm:border-l sm:pl-3 sm:pt-0">
                <span className="font-bold tabular-nums text-amber-700 dark:text-amber-400">
                  {t.tipCol} +{formatMoney(activeResult.tipAmount)}
                </span>
                <span className="font-bold tabular-nums text-stone-900 dark:text-stone-100">
                  {t.totalCol} {formatMoney(activeResult.grandTotal)}
                </span>
              </div>
            </div>
          </section>

          {/* 3. Standalone Split Bill Card (Horizontal on desktop, always last on mobile & desktop) */}
          <section className="rounded-2xl border border-stone-200 bg-white p-4 shadow-xs dark:border-stone-800 dark:bg-stone-900">
            <div className="grid grid-cols-1 gap-3 md:grid-cols-12 md:items-center md:gap-5">
              <div className="md:col-span-6">
                <div className="mb-2.5 flex items-center gap-2 text-sm font-semibold text-stone-700 dark:text-stone-200">
                  <Users className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                  <span>{t.splitSection}</span>
                </div>

                <div className="relative">
                  <select
                    value={peopleCount}
                    onChange={(e) => setPeopleCount(parseInt(e.target.value, 10))}
                    aria-label={t.splitSection}
                    className="w-full appearance-none rounded-xl border border-stone-200 bg-stone-50 px-3.5 py-2.5 pr-10 text-sm font-semibold outline-none transition focus:border-amber-500 dark:border-stone-700 dark:bg-stone-800/80 dark:focus:border-amber-400"
                  >
                    {Array.from({ length: 20 }, (_, i) => i + 1).map((n) => (
                      <option key={n} value={n}>
                        {n}{' '}
                        {lang === 'zh'
                          ? t.personUnit
                          : n === 1
                            ? 'person'
                            : t.personUnit}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
                </div>
              </div>

              <div className="rounded-xl bg-stone-100 p-3 dark:bg-stone-800 md:col-span-6 md:px-4 md:py-3.5">
                <div className="flex items-baseline justify-between">
                  <span className="text-sm font-semibold">{t.perPersonTotalRow}</span>
                  <span className="text-2xl font-extrabold tabular-nums text-amber-600 dark:text-amber-400">
                    {formatMoney(activeResult.perPersonTotal)}
                  </span>
                </div>
                <p className="mt-0.5 text-right text-xs text-stone-500 dark:text-stone-400">
                  {t.perPersonBreakdown
                    .replace('{bill}', formatMoney(activeResult.perPersonBill))
                    .replace('{tip}', formatMoney(activeResult.perPersonTip))}
                </p>
              </div>
            </div>
          </section>

          <AdBanner label={t.adLabel} />
        </main>

        <footer className="mt-6 border-t border-stone-200/80 pt-4 text-center text-xs text-stone-400 dark:border-stone-800/80 dark:text-stone-500">
          {t.footerCopyright.replace('{year}', CURRENT_YEAR)}
        </footer>
      </div>
    </div>
  );
}

export default App;

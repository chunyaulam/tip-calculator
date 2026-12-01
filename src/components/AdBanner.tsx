import { useEffect, useRef } from 'react';

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

interface AdBannerProps {
  label: string;
}

const AD_CLIENT = import.meta.env.VITE_ADSENSE_CLIENT?.trim() || '';
const AD_SLOT = import.meta.env.VITE_ADSENSE_SLOT?.trim() || '';

export function AdBanner({ label }: AdBannerProps) {
  const pushedRef = useRef(false);

  useEffect(() => {
    if (!AD_CLIENT || !AD_SLOT) return;

    const scriptId = 'google-adsense-script';
    if (!document.getElementById(scriptId)) {
      const script = document.createElement('script');
      script.id = scriptId;
      script.async = true;
      script.crossOrigin = 'anonymous';
      script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(AD_CLIENT)}`;
      document.head.appendChild(script);
    }

    if (!pushedRef.current) {
      pushedRef.current = true;
      try {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      } catch {
        // Ignore AdSense push errors (e.g. ad blocker active)
      }
    }
  }, []);

  if (!AD_CLIENT || !AD_SLOT) {
    return null;
  }

  return (
    <aside
      aria-label={label}
      className="rounded-2xl border border-stone-200 bg-white p-3 shadow-xs dark:border-stone-800 dark:bg-stone-900"
    >
      <div className="mb-1.5 text-[10px] font-medium uppercase tracking-wider text-stone-400 dark:text-stone-500">
        {label}
      </div>
      <div className="min-h-[90px] overflow-hidden">
        <ins
          className="adsbygoogle"
          style={{ display: 'block' }}
          data-ad-client={AD_CLIENT}
          data-ad-slot={AD_SLOT}
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      </div>
    </aside>
  );
}

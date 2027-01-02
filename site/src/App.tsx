import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { APP_DETAILS_MAP } from './data/appDetails';
import { t } from './data/i18n';
import type { FlagshipAppId, Lang, Theme } from './data/types';
import { EASE_OUT, LightboxModal, Toast, cn, copyToClipboard, type LightboxImage } from './components/ui/Primitives';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { WorkflowRibbon } from './components/WorkflowRibbon';
import { EcosystemCenterpiece } from './components/EcosystemCenterpiece';

const AppDetailPage = lazy(() =>
  import('./components/AppDetailPage').then((m) => ({ default: m.AppDetailPage })),
);

const THEME_KEY = 'dsh-site.theme';
const LANG_KEY = 'dsh-site.lang';

function readInitialTheme(): Theme {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // ignore storage errors
  }
  return 'light';
}

function readInitialLang(): Lang {
  try {
    return localStorage.getItem(LANG_KEY) === 'en' ? 'en' : 'zh';
  } catch {
    return 'zh';
  }
}

function parseAppRoute(hash: string): FlagshipAppId | null {
  const match = hash.match(/^#\/apps\/([a-z0-9-]+)\/?$/i);
  if (!match) return null;
  const candidate = match[1] as FlagshipAppId;
  return candidate in APP_DETAILS_MAP ? candidate : null;
}

export default function App() {
  const [theme, setTheme] = useState<Theme>(readInitialTheme);
  const [lang, setLang] = useState<Lang>(readInitialLang);
  const [activeAppId, setActiveAppId] = useState<FlagshipAppId | null>(() =>
    typeof window !== 'undefined' ? parseAppRoute(window.location.hash) : null,
  );
  const [motionPaused, setMotionPaused] = useState(false);
  const [toast, setToast] = useState<{ message: string; visible: boolean }>({ message: '', visible: false });
  const [lightboxImage, setLightboxImage] = useState<LightboxImage | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 280, damping: 36, bounce: 0 });

  useEffect(() => {
    const onHashChange = () => {
      const next = parseAppRoute(window.location.hash);
      setActiveAppId(next);
      if (next || window.location.hash === '' || window.location.hash === '#/') {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // ignore
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang === 'en' ? 'en' : 'zh-CN';
    if (activeAppId) {
      const detail = APP_DETAILS_MAP[activeAppId];
      document.title =
        lang === 'zh'
          ? `${detail.name.zh} · APP 中心`
          : `${detail.name.en} · APP Center`;
    } else {
      document.title =
        lang === 'zh'
          ? 'APP 中心 — 直接造原生应用，天生拥有 DSH 全套能力'
          : 'APP Center — Build native macOS apps powered by DSH';
    }
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch {
      // ignore
    }
  }, [lang, activeAppId]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const navigateToApp = useCallback((id: FlagshipAppId) => {
    setActiveAppId(id);
    if (window.location.hash !== `#/apps/${id}`) {
      window.location.hash = `/apps/${id}`;
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const navigateHome = useCallback(() => {
    setActiveAppId(null);
    if (window.location.hash) {
      window.history.pushState(null, '', window.location.pathname + window.location.search);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const showToast = useCallback((message: string) => {
    setToast({ message, visible: true });
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
    }, 2000);
  }, []);

  const handleCopy = useCallback(
    async (text: string) => {
      const ok = await copyToClipboard(text);
      showToast(ok ? t(lang, 'toast.copied') : t(lang, 'toast.copyFailed'));
    },
    [lang, showToast],
  );

  return (
    <div className={cn('min-h-screen bg-[var(--ui-bg-canvas)] text-[var(--ui-ink-1)]', motionPaused && 'motion-paused')}>
      {/* Whisper-thin 2px Scroll Progress Hairline */}
      <motion.div className="scroll-progress-bar" style={{ scaleX: smoothProgress }} aria-hidden="true" />

      <Navbar
        lang={lang}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        onToggleLang={() => setLang((prev) => (prev === 'zh' ? 'en' : 'zh'))}
      />

      <main>
        <AnimatePresence mode="wait" initial={false}>
          {activeAppId ? (
            <motion.div
              key={`app-${activeAppId}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: EASE_OUT }}
            >
              <Suspense fallback={<div className="min-h-screen" />}>
                <AppDetailPage
                  appId={activeAppId}
                  lang={lang}
                  onBack={navigateHome}
                  onSelectApp={navigateToApp}
                  onCopy={handleCopy}
                  onOpenLightbox={setLightboxImage}
                />
              </Suspense>
            </motion.div>
          ) : (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: EASE_OUT }}
            >
              <Hero
                lang={lang}
                motionPaused={motionPaused}
                onToggleMotion={() => setMotionPaused((prev) => !prev)}
                onNavigateApp={navigateToApp}
                onOpenLightbox={setLightboxImage}
              />
              <WorkflowRibbon lang={lang} onNavigateApp={navigateToApp} onOpenLightbox={setLightboxImage} />
              <EcosystemCenterpiece lang={lang} onNavigateApp={navigateToApp} onCopy={handleCopy} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* 4-Layer Progressive Bottom Blur (DSH Go Signature) */}
      <div className="viewport-softness" aria-hidden="true">
        <div className="viewport-softness-layer viewport-softness-layer-1" />
        <div className="viewport-softness-layer viewport-softness-layer-2" />
        <div className="viewport-softness-layer viewport-softness-layer-3" />
        <div className="viewport-softness-layer viewport-softness-layer-4" />
      </div>

      <LightboxModal image={lightboxImage} onClose={() => setLightboxImage(null)} />
      <Toast message={toast.message} visible={toast.visible} />
    </div>
  );
}

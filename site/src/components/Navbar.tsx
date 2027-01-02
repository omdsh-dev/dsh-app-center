import { Github, Moon, Sun } from 'lucide-react';
import { SITE_META } from '../data/siteData';
import { t } from '../data/i18n';
import type { Lang, Theme } from '../data/types';

interface NavbarProps {
  lang: Lang;
  theme: Theme;
  onToggleTheme: () => void;
  onToggleLang: () => void;
}

export function Navbar({ lang, theme, onToggleTheme, onToggleLang }: NavbarProps) {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 h-[84px]">
      <div className="site-container flex h-full items-center justify-end">
        <div className="pointer-events-auto inline-flex items-center gap-1 rounded-full bg-[var(--ui-bg-subtle)]/90 p-1 backdrop-blur-md">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label="Switch language"
            className="inline-flex h-8 items-center justify-center whitespace-nowrap rounded-full px-3 text-[12px] font-medium text-[var(--ui-ink-2)] transition-colors duration-150 hover:bg-[var(--ui-bg-base)] hover:text-[var(--ui-ink-1)] max-sm:min-h-[36px]"
          >
            {lang === 'zh' ? 'EN' : '中'}
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? t(lang, 'nav.themeLight') : t(lang, 'nav.themeDark')}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[var(--ui-ink-2)] transition-colors duration-150 hover:bg-[var(--ui-bg-base)] hover:text-[var(--ui-ink-1)] max-sm:h-9 max-sm:w-9"
          >
            {theme === 'dark' ? <Sun className="h-3.5 w-3.5" strokeWidth={1.8} /> : <Moon className="h-3.5 w-3.5" strokeWidth={1.8} />}
          </button>

          <a
            href={SITE_META.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t(lang, 'nav.github')}
            className="inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-[12px] font-medium text-[var(--ui-ink-2)] transition-colors duration-150 hover:bg-[var(--ui-bg-base)] hover:text-[var(--ui-ink-1)] max-sm:min-h-[36px]"
          >
            <Github className="h-3.5 w-3.5" strokeWidth={1.8} />
            <span className="hidden sm:inline">GitHub</span>
          </a>
        </div>
      </div>
    </header>
  );
}

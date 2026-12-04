export type ThemeOverride = 'light' | 'dark' | null;
export type EffectiveTheme = 'light' | 'dark';

export const THEME_STORAGE_KEY = 'schema-web-theme';

export function resolveEffectiveTheme(stored: ThemeOverride, osIsDark: boolean): EffectiveTheme {
  if (stored === 'light' || stored === 'dark') {
    return stored;
  }
  return osIsDark ? 'dark' : 'light';
}

export function computeNextThemeState(
  stored: ThemeOverride,
  osIsDark: boolean
): {
  nextStored: ThemeOverride;
  metaContent: 'light' | 'dark' | 'light dark';
  effective: EffectiveTheme;
} {
  const current = resolveEffectiveTheme(stored, osIsDark);
  const target: EffectiveTheme = current === 'dark' ? 'light' : 'dark';
  const osTheme: EffectiveTheme = osIsDark ? 'dark' : 'light';

  if (target === osTheme) {
    return {
      nextStored: null,
      metaContent: 'light dark',
      effective: target,
    };
  }

  return {
    nextStored: target,
    metaContent: target,
    effective: target,
  };
}

export function readStoredTheme(): ThemeOverride {
  try {
    const value = localStorage.getItem(THEME_STORAGE_KEY);
    return value === 'light' || value === 'dark' ? value : null;
  } catch {
    return null;
  }
}

export function applyThemeOverride(
  nextStored: ThemeOverride,
  metaContent: 'light' | 'dark' | 'light dark',
  onStateUpdate?: () => void
): void {
  const commit = () => {
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) {
      meta.setAttribute('content', metaContent);
    }
    try {
      if (nextStored === null) {
        localStorage.removeItem(THEME_STORAGE_KEY);
      } else {
        localStorage.setItem(THEME_STORAGE_KEY, nextStored);
      }
    } catch {
      // Ignore storage restrictions in private browsing.
    }
    onStateUpdate?.();
  };

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const docWithVT = document as Document & {
    startViewTransition?: (cb: () => void) => unknown;
  };

  if (!prefersReduced && typeof docWithVT.startViewTransition === 'function') {
    docWithVT.startViewTransition(commit);
    return;
  }

  commit();
}

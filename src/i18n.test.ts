import { describe, expect, it } from 'vitest';
import { getPortableZipDownloadUrl, PORTABLE_ZIP_ASSET } from './project-links';
import { version } from '../package.json';
import { LOCALES, LANGUAGE_NAMES, TRANSLATIONS, detectInitialLocale, type SiteCopy } from './i18n';
import { computeNextThemeState, resolveEffectiveTheme } from './theme';
import guides from './guides.json';
import reference from './reference.json';

it('keeps the guide and widget reference available in every language', () => {
  for (const locale of LOCALES) {
    const { articles, ...labels } = guides[locale];
    expect(Object.keys(articles)).toEqual(Object.keys(guides.en.articles));
    expect(Object.values(labels).every(s => s.trim())).toBe(true);
    for (const rows of Object.values(articles)) {
      expect(rows.length).toBeGreaterThanOrEqual(3);
      expect(rows.every(s => s.trim())).toBe(true);
    }
    expect(reference[locale]).toHaveLength(4);
  }
});

describe('website localization parity', () => {
  it('supports the exact six languages of Schema Launcher', () => {
    expect(LOCALES).toEqual(['en', 'ru', 'uk', 'es', 'pl', 'de']);
    for (const locale of LOCALES) {
      expect(LANGUAGE_NAMES[locale].trim().length).toBeGreaterThan(0);
    }
  });

  it('provides non-empty localized copy and screenshot tabs across all locales', () => {
    const enKeys = Object.keys(TRANSLATIONS.en) as Array<keyof SiteCopy>;

    for (const locale of LOCALES) {
      const entry = TRANSLATIONS[locale];
      expect(Object.keys(entry)).toEqual(enKeys);
      expect(entry.footerMeta.trim().length).toBeGreaterThan(0);
      expect(entry.capabilities).toHaveLength(4);
      expect(entry.showcaseTabs).toHaveLength(3);
      for (const tab of entry.showcaseTabs) {
        expect(tab.label.trim().length).toBeGreaterThan(0);
        expect(tab.caption.trim().length).toBeGreaterThan(0);
      }
      for (const item of entry.capabilities) {
        expect(item.title.trim().length).toBeGreaterThan(0);
        expect(item.body.trim().length).toBeGreaterThan(0);
      }
    }

  });

  it('defaults to English and respects explicit language choices', () => {
    expect(detectInitialLocale()).toBe('en');
    expect(detectInitialLocale('?lang=UK', 'ru')).toBe('uk');
    expect(detectInitialLocale('', 'de')).toBe('de');
    expect(detectInitialLocale('?lang=fr', 'pl')).toBe('pl');
    expect(detectInitialLocale('?lang=fr', 'fr')).toBe('en');
  });
});

describe('theme state transitions', () => {
  it('restores system following when toggling back to OS preference', () => {
    expect(resolveEffectiveTheme(null, true)).toBe('dark');
    expect(computeNextThemeState(null, true)).toEqual({
      nextStored: 'light',
      metaContent: 'light',
      effective: 'light',
    });
    expect(computeNextThemeState('light', true)).toEqual({
      nextStored: null,
      metaContent: 'light dark',
      effective: 'dark',
    });
  });

  it('derives direct GitHub Releases portable ZIP URL from the repository link', () => {
    expect(getPortableZipDownloadUrl('')).toBe('');
    expect(getPortableZipDownloadUrl('https://github.com/acme/schema-launcher/')).toBe(
      `https://github.com/acme/schema-launcher/releases/download/v${version}/${PORTABLE_ZIP_ASSET}`
    );
  });
});

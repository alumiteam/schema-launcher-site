import { useEffect, useRef, useState } from "react";
import {
  PORTABLE_ZIP_ASSET,
  getPortableZipDownloadUrl,
  githubRepositoryUrl,
} from "./project-links";
import { ArrowDown, Check, Copy, Download, Github, Moon, Sun, X } from "lucide-react";
import {
  LOCALE_STORAGE_KEY,
  TRANSLATIONS,
  detectInitialLocale,
  type Locale,
} from "./i18n";
import {
  applyThemeOverride,
  computeNextThemeState,
  readStoredTheme,
  resolveEffectiveTheme,
  type ThemeOverride,
} from "./theme";
import { LanguageMenu } from "./components/LanguageMenu";
import { ScreenshotShowcase } from "./components/ScreenshotShowcase";

import guides from "./guides.json";
import { Guide, topics, guideUrl, buildCommands as BUILD_COMMAND } from "./Guide";

const siteSource = "https://github.com/alumiteam/schema-launcher-site";

function getOsDarkPreference(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-color-scheme: dark)").matches
  );
}

export function App() {
  const [locale, setLocale] = useState<Locale>(() => {
    let stored: string | null = null;
    try {
      stored = localStorage.getItem(LOCALE_STORAGE_KEY);
    } catch {
      stored = null;
    }
    return detectInitialLocale(window.location.search, stored);
  });

  const [themeStored, setThemeStored] = useState<ThemeOverride>(() =>
    readStoredTheme(),
  );
  const [osIsDark, setOsIsDark] = useState<boolean>(() =>
    getOsDarkPreference(),
  );
  const [copied, setCopied] = useState(false);

  const dialogRef = useRef<HTMLDialogElement>(null);
  const copy = TRANSLATIONS[locale];
  const labels = guides[locale];
  const isGuide = /^\/docs\/?$/.test(location.pathname);
  const params = new URLSearchParams(location.search);
  const topic = topics.find(id => id === params.get('topic')) ?? 'start';
  const home = isGuide ? '/?lang=' + locale : '';
  const effectiveTheme = resolveEffectiveTheme(themeStored, osIsDark);
  const repoUrl = githubRepositoryUrl.trim();
  const portableZipUrl = getPortableZipDownloadUrl(repoUrl);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = isGuide ? labels.articles[topic][0] + " · Schema Launcher" : copy.pageTitle;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) {
      desc.setAttribute("content", isGuide ? labels.articles[topic][1] : copy.metaDescription);
    }
  }, [locale, copy, labels, topic, isGuide]);

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = (event: MediaQueryListEvent) => setOsIsDark(event.matches);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  function handleLocaleChange(nextLocale: Locale) {
    setLocale(nextLocale);
    const url = new URL(window.location.href);
    if (isGuide || url.searchParams.has("lang")) {
      url.searchParams.set("lang", nextLocale);
      window.history.replaceState(window.history.state, "", url);
    }
    try {
      localStorage.setItem(LOCALE_STORAGE_KEY, nextLocale);
    } catch {
      // Ignore storage access restrictions.
    }
  }

  function handleThemeToggle() {
    const next = computeNextThemeState(themeStored, osIsDark);
    applyThemeOverride(next.nextStored, next.metaContent, () => {
      setThemeStored(next.nextStored);
    });
  }

  function openDownloadDialog() {
    setCopied(false);
    dialogRef.current?.showModal();
  }

  function requestCloseDialog() {
    if (dialogRef.current) {
      dialogRef.current.close();
    }
  }

  async function handleCopyCommand() {
    try {
      await navigator.clipboard.writeText(BUILD_COMMAND);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div id="top">
      <a className="skip-link" href="#content">
        {copy.skipToContent}
      </a>

      <header className="site-header">
        <div className="container header-inner">
          <a className="brand-link" href={home || "#top"}>
            <img
              src="/schema-map.png"
              width={28}
              height={28}
              alt=""
              fetchPriority="high"
            />
            <span className="brand-name">Schema Launcher</span>
          </a>

          <nav className="header-nav" aria-label={copy.mainNavLabel}>
            <a className="nav-anchor" href={home + "#screens"}>
              {copy.showcaseControlsLabel}
            </a>
            <a className="nav-anchor" href={home + "#capabilities"}>
              {copy.overviewLink}
            </a>
            <a className="guide-link" href={guideUrl(locale)} aria-current={isGuide ? "page" : undefined}>{labels.guide}</a>
            {repoUrl && (
              <a className="btn-tonal github-link" href={repoUrl}>
                <Github size={18} strokeWidth={1.5} aria-hidden="true" />
                GitHub
              </a>
            )}
          </nav>

          <div className="header-actions">
            <LanguageMenu
              locale={locale}
              label={copy.languageLabel}
              onChange={handleLocaleChange}
            />

            <button
              type="button"
              className="icon-btn"
              aria-label={
                effectiveTheme === "dark"
                  ? copy.themeSwitchToLight
                  : copy.themeSwitchToDark
              }
              title={
                effectiveTheme === "dark"
                  ? copy.themeSwitchToLight
                  : copy.themeSwitchToDark
              }
              onClick={handleThemeToggle}
            >
              {effectiveTheme === "dark" ? (
                <Sun size={18} strokeWidth={1.5} aria-hidden="true" />
              ) : (
                <Moon size={18} strokeWidth={1.5} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {isGuide ? <Guide key={locale} locale={locale} topic={topic} /> : <main className="site-main container">
        <section className="hero-band">
          <div className="hero-copy">
            <h1 id="content" tabIndex={-1}>
              {copy.heroTitle}
            </h1>
            <p className="hero-subtitle">{copy.heroSubtitle}</p>
            <div className="hero-actions">
              <button type="button" className="btn-primary" onClick={openDownloadDialog}>
                <Download size={18} strokeWidth={1.5} aria-hidden="true" />
                {copy.windowsAction} · Windows
              </button>
              <a className="horizon-link" href="#horizon">
                {copy.horizonLink}
                <ArrowDown size={16} strokeWidth={1.5} aria-hidden="true" />
              </a>
            </div>
            <small>{copy.windowsSubtitle} · <a href={guideUrl(locale, "accounts")}>{labels.articles.accounts[0]}</a></small>
          </div>
          <figure className="hero-scene">
            <img
              src="./minecraft-meadow.jpg"
              width="1920"
              height="1200"
              alt=""
              fetchPriority="high"
            />
          </figure>
        </section>

        <section id="horizon" className="horizon-guide" aria-labelledby="horizon-heading">
          <div className="horizon-intro">
            <h2 id="horizon-heading">{copy.horizonHeading}</h2>
            <p>{copy.horizonDescription}</p>
          </div>
          <ol className="horizon-steps">
            {copy.horizonSteps.map((step) => <li key={step}>{step}</li>)}
          </ol>
        </section>

        <ScreenshotShowcase copy={copy} />

        <section
          id="capabilities"
          className="features"
          aria-labelledby="features-heading"
        >
          <div><h2 id="features-heading">{copy.capabilitiesHeading}</h2>
            <a className="btn-tonal widget-link" href={guideUrl(locale, 'widgets')}>{labels.articles.widgets[0]} →</a>
          </div>
          <div className="feature-list">
            {copy.capabilities.map((item) => (
              <article key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </section>
      </main>}

      <footer className="site-footer">
        <div className="container footer-inner">
          <span>{copy.footerMeta}</span>
          <div className="footer-right">
            <a href={siteSource}>{labels.source}</a>
            <a href={siteSource + "/blob/main/LICENSE"}>AGPLv3</a>
            {repoUrl && <a href={repoUrl + "/blob/main/LICENSE"}>Schema · GPLv3</a>}
            <a href="#top" className="footer-top-link">
              {copy.backToTop}
            </a>
          </div>
        </div>
      </footer>

      <dialog
        ref={dialogRef}
        className="m3-dialog"
        aria-labelledby="download-dialog-title"
        {...({ closedby: "any" } as Record<string, string>)}
        onClick={(event) => {
          if (event.target === dialogRef.current) {
            requestCloseDialog();
          }
        }}
      >
        <div className="dialog-head">
          <h2 id="download-dialog-title" className="dialog-title">
            {copy.dialogTitle}
          </h2>
          <button
            type="button"
            className="icon-btn"
            aria-label={copy.dialogClose}
            onClick={requestCloseDialog}
          >
            <X size={18} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>

        <p className="dialog-body">{copy.dialogDescription} <a href={guideUrl(locale, "accounts")}>{labels.required}</a></p>

        {portableZipUrl ? <div className="dialog-artifact">
          <span className="dialog-artifact-label">
            {copy.dialogArtifactLabel}
          </span>
            <a
              className="btn-primary"
              href={portableZipUrl}
              rel="noopener noreferrer"
              download={PORTABLE_ZIP_ASSET}
            >
              <Download size={18} aria-hidden="true" />
              {copy.windowsAction} ZIP
            </a>
        </div> : (
          <p className="dialog-pending-note">
            {copy.dialogReleasePending}
          </p>
        )}

        <details className="build-details">
          <summary>{copy.buildFromSource}</summary>
          <p className="dialog-note">{copy.dialogBuildNote}</p>

          <div className="dialog-command-row">
            <code className="dialog-code">{BUILD_COMMAND}</code>
            <button
              type="button"
              className="btn-tonal"
              onClick={handleCopyCommand}
            >
              {copied ? (
                <Check size={14} strokeWidth={1.75} aria-hidden="true" />
              ) : (
                <Copy size={14} strokeWidth={1.5} aria-hidden="true" />
              )}
              <span>{copied ? copy.dialogCopied : copy.dialogCopyCommand}</span>
            </button>
          </div>
        </details>
        <div className="dialog-actions">
          <button
            type="button"
            className="btn-tonal"
            onClick={requestCloseDialog}
          >
            {copy.dialogClose}
          </button>
        </div>
      </dialog>
    </div>
  );
}

import { useId, useRef } from "react";
import { Check, ChevronDown, Globe } from "lucide-react";
import { LANGUAGE_NAMES, LOCALES, type Locale } from "../i18n";

export function LanguageMenu({
  locale,
  label,
  onChange,
}: {
  locale: Locale;
  label: string;
  onChange: (locale: Locale) => void;
}) {
  const menuId = useId();
  const trigger = useRef<HTMLButtonElement>(null);

  return (
    <div className="language-control">
      <button
        ref={trigger}
        type="button"
        className="language-trigger"
        popoverTarget={menuId}
        aria-label={`${label} · ${LANGUAGE_NAMES[locale]}`}
      >
        <Globe size={16} strokeWidth={1.5} aria-hidden="true" />
        <span className="locale-name" lang={locale}>{LANGUAGE_NAMES[locale]}</span>
        <span className="locale-code" aria-hidden="true">{locale.toUpperCase()}</span>
        <ChevronDown size={16} strokeWidth={1.5} aria-hidden="true" />
      </button>
      <div id={menuId} className="language-menu" popover="auto" role="group" aria-label={label}>
        {LOCALES.map((code) => (
          <button
            key={code}
            type="button"
            lang={code}
            aria-current={code === locale ? "true" : undefined}
            popoverTarget={menuId}
            popoverTargetAction="hide"
            onClick={() => {
              onChange(code);
              trigger.current?.focus();
            }}
          >
            {LANGUAGE_NAMES[code]}
            {code === locale && <Check size={16} strokeWidth={1.5} aria-hidden="true" />}
          </button>
        ))}
      </div>
      <select
        className="language-fallback"
        value={locale}
        aria-label={label}
        onChange={(event) => onChange(event.target.value as Locale)}
      >
        {LOCALES.map((code) => (
          <option key={code} value={code} lang={code}>
            {LANGUAGE_NAMES[code]}
          </option>
        ))}
      </select>
    </div>
  );
}

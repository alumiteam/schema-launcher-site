<div align="center">

<img src="public/schema-map.png" width="88" alt="">

# Schema Launcher Website

[**Website öffnen**](https://schema-launcher.pages.dev/?lang=de) · [Launcher](https://github.com/alumiteam/schema-launcher) · [Veröffentlichungen](https://github.com/alumiteam/schema-launcher/releases)

[English](README.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Español](README.es.md) · [Polski](README.pl.md) · **Deutsch**

</div>

Downloadseite für Schema unter Windows x64. Sieh dir die Oberfläche an, erfahre, wie du Horizon spielst, und lade die portable Version von GitHub herunter. Die Website ist in sechs Sprachen verfügbar und öffnet sich standardmäßig auf Englisch.

## Lokal starten

Installiere Node.js 24 und npm. Die Website lässt sich unabhängig vom Quellcode des Launchers bauen.

```sh
npm ci
npm run dev
```

## Veröffentlichen

Die Version in `package.json` bestimmt den Release-Tag und den ZIP-Namen. Veröffentliche zuerst die passende [Launcher-Version](https://github.com/alumiteam/schema-launcher/releases) und aktualisiere dann die Version mit `npm version X.Y.Z --no-git-tag-version`.

```sh
npm test
npm run build
npx wrangler pages deploy dist --project-name schema-launcher --branch main
```

Cloudflare Pages stellt die aus `dist` hochgeladenen Dateien bereit. Setze vor dem Build `VITE_SCHEMA_REPOSITORY=owner/repo`, um auf ein anderes Repository zu verweisen. Ein leerer Wert blendet die Links zu GitHub und zur ZIP-Datei aus.

[Handbuch](https://schema-launcher.pages.dev/docs?lang=de) · [Eigenes Widget](https://schema-launcher.pages.dev/docs?lang=de&topic=widgets) · [AGPLv3](LICENSE)

Der Code von Schema steht unter GPLv3, Website und Handbuch unter AGPLv3. Für Minecraft, Horizon und Inhalte und Bibliotheken Dritter gelten eigene Bedingungen.

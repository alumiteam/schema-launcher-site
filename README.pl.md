<div align="center">

<img src="public/schema-map.png" width="88" alt="">

# Witryna Schema Launcher

[**Otwórz witrynę**](https://schema-launcher.pages.dev/?lang=pl) · [Launcher](https://github.com/alumiteam/schema-launcher) · [Wydania](https://github.com/alumiteam/schema-launcher/releases)

[English](README.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Español](README.es.md) · **Polski** · [Deutsch](README.de.md)

</div>

Strona pobierania Schema dla Windows x64. Zobacz interfejs, dowiedz się, jak uruchomić Horizon, i pobierz wersję przenośną z GitHuba. Witryna jest dostępna w sześciu językach i domyślnie otwiera się po angielsku.

## Uruchomienie lokalne

Zainstaluj Node.js 24 i npm. Witryna kompiluje się niezależnie od kodu launchera.

```sh
npm ci
npm run dev
```

## Publikacja

Wersja w `package.json` określa tag wydania i nazwę ZIP. Opublikuj odpowiednie [wydanie launchera](https://github.com/alumiteam/schema-launcher/releases), a następnie zaktualizuj wersję poleceniem `npm version X.Y.Z --no-git-tag-version`.

```sh
npm test
npm run build
npx wrangler pages deploy dist --project-name schema-launcher --branch main
```

Cloudflare Pages udostępnia pliki przesłane z `dist`. Ustaw `VITE_SCHEMA_REPOSITORY=owner/repo` przed kompilacją, aby wskazać inne repozytorium. Pusta wartość ukrywa linki do GitHuba i pliku ZIP.

[Poradnik](https://schema-launcher.pages.dev/docs?lang=pl) · [Własny widżet](https://schema-launcher.pages.dev/docs?lang=pl&topic=widgets) · [AGPLv3](LICENSE)

Kod Schema ma licencję GPLv3, a witryna i poradnik AGPLv3. Minecraft, Horizon, materiały i biblioteki innych autorów mają odrębne warunki.

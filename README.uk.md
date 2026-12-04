<div align="center">

<img src="public/schema-map.png" width="88" alt="">

# Сайт Schema Launcher

[**Відкрити сайт**](https://schema-launcher.pages.dev/?lang=uk) · [Лаунчер](https://github.com/alumiteam/schema-launcher) · [Випуски](https://github.com/alumiteam/schema-launcher/releases)

[English](README.md) · [Русский](README.ru.md) · **Українська** · [Español](README.es.md) · [Polski](README.pl.md) · [Deutsch](README.de.md)

</div>

Сторінка завантаження Schema для Windows x64. Переглядайте інтерфейс, дізнавайтеся, як запустити Horizon, і завантажуйте портативну версію з GitHub. Сайт доступний шістьма мовами й за замовчуванням відкривається англійською.

## Локальний запуск

Установіть Node.js 24 та npm. Сайт збирається незалежно від вихідного коду лаунчера.

```sh
npm ci
npm run dev
```

## Публікація

Версія в `package.json` визначає тег випуску й назву ZIP. Спочатку опублікуйте відповідний [випуск лаунчера](https://github.com/alumiteam/schema-launcher/releases), а потім оновіть версію через `npm version X.Y.Z --no-git-tag-version`.

```sh
npm test
npm run build
npx wrangler pages deploy dist --project-name schema-launcher --branch main
```

Cloudflare Pages роздає файли з `dist`. Для посилання на інший репозиторій задайте `VITE_SCHEMA_REPOSITORY=owner/repo` перед збіркою. Порожнє значення приховує посилання на GitHub і ZIP.

[Довідник](https://schema-launcher.pages.dev/docs?lang=uk) · [Власний віджет](https://schema-launcher.pages.dev/docs?lang=uk&topic=widgets) · [AGPLv3](LICENSE)

Код Schema поширюється за GPLv3, сайт і довідник — за AGPLv3. Minecraft, Horizon, сторонні матеріали й бібліотеки мають власні умови.

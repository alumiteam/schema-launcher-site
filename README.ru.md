<div align="center">

<img src="public/schema-map.png" width="88" alt="">

# Сайт Schema Launcher

[**Открыть сайт**](https://schema-launcher.pages.dev/?lang=ru) · [Лаунчер](https://github.com/alumiteam/schema-launcher) · [Релизы](https://github.com/alumiteam/schema-launcher/releases)

[English](README.md) · **Русский** · [Українська](README.uk.md) · [Español](README.es.md) · [Polski](README.pl.md) · [Deutsch](README.de.md)

</div>

Страница загрузки Schema для Windows x64. Здесь можно посмотреть интерфейс, узнать, как запустить Horizon, и скачать переносимую версию с GitHub. Сайт доступен на шести языках и по умолчанию открывается на английском.

## Локальный запуск

Установите Node.js 24 и npm. Сайт собирается независимо от исходников лаунчера.

```sh
npm ci
npm run dev
```

## Публикация

Версия в `package.json` задаёт тег релиза и имя ZIP. Сначала опубликуйте соответствующий [релиз лаунчера](https://github.com/alumiteam/schema-launcher/releases), затем обновите версию через `npm version X.Y.Z --no-git-tag-version`.

```sh
npm test
npm run build
npx wrangler pages deploy dist --project-name schema-launcher --branch main
```

Cloudflare Pages раздаёт файлы, загруженные из `dist`. Для ссылки на другой репозиторий задайте `VITE_SCHEMA_REPOSITORY=owner/repo` перед сборкой. Пустое значение скрывает ссылки на GitHub и ZIP.

[Справочник](https://schema-launcher.pages.dev/docs?lang=ru) · [Свой виджет](https://schema-launcher.pages.dev/docs?lang=ru&topic=widgets) · [AGPLv3](LICENSE)

Код Schema распространяется по GPLv3, сайт и справочник — по AGPLv3. У Minecraft, Horizon, сторонних материалов и библиотек свои условия.

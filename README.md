<div align="center">

<img src="public/schema-map.png" width="88" alt="">

# Schema Launcher website

[**Open website**](https://schema-launcher.pages.dev/) · [Launcher](https://github.com/alumiteam/schema-launcher) · [Releases](https://github.com/alumiteam/schema-launcher/releases)

**English** · [Русский](README.ru.md) · [Українська](README.uk.md) · [Español](README.es.md) · [Polski](README.pl.md) · [Deutsch](README.de.md)

</div>

The Windows x64 download page for Schema. Preview the launcher, learn how to play Horizon and download the portable build from GitHub. The site supports six languages and starts in English.

## Run locally

Install Node.js 24 and npm. The site builds independently of the launcher source.

```sh
npm ci
npm run dev
```

## Deploy

The version in `package.json` determines the release tag and ZIP name. Publish the matching [launcher release](https://github.com/alumiteam/schema-launcher/releases) first, then update the version with `npm version X.Y.Z --no-git-tag-version`.

```sh
npm test
npm run build
npx wrangler pages deploy dist --project-name schema-launcher --branch main
```

Cloudflare Pages serves the files uploaded from `dist`. Set `VITE_SCHEMA_REPOSITORY=owner/repo` before building to link to a different launcher repository. An empty value hides the GitHub and ZIP links.

[Guide](https://schema-launcher.pages.dev/docs?lang=en) · [Build a widget](https://schema-launcher.pages.dev/docs?lang=en&topic=widgets) · [AGPLv3](LICENSE)

Schema code is GPLv3. The site and its guide use AGPLv3. Minecraft, Horizon, third-party assets and dependencies have separate terms.

<div align="center">

<img src="public/schema-map.png" width="88" alt="">

# Sitio web de Schema Launcher

[**Abrir el sitio**](https://schema-launcher.pages.dev/?lang=es) · [Lanzador](https://github.com/alumiteam/schema-launcher) · [Versiones](https://github.com/alumiteam/schema-launcher/releases)

[English](README.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · **Español** · [Polski](README.pl.md) · [Deutsch](README.de.md)

</div>

Página de descarga de Schema para Windows x64. Explora la interfaz, aprende a jugar a Horizon y descarga la versión portátil desde GitHub. El sitio está disponible en seis idiomas y se abre en inglés por defecto.

## Inicio local

Instala Node.js 24 y npm. El sitio se compila de forma independiente del código del lanzador.

```sh
npm ci
npm run dev
```

## Publicación

La versión en `package.json` determina la etiqueta y el nombre del ZIP. Publica primero la [versión correspondiente del lanzador](https://github.com/alumiteam/schema-launcher/releases) y después actualiza el número con `npm version X.Y.Z --no-git-tag-version`.

```sh
npm test
npm run build
npx wrangler pages deploy dist --project-name schema-launcher --branch main
```

Cloudflare Pages sirve los archivos subidos desde `dist`. Para enlazar a otro repositorio, define `VITE_SCHEMA_REPOSITORY=owner/repo` antes de compilar. Un valor vacío oculta los enlaces a GitHub y al ZIP.

[Guía](https://schema-launcher.pages.dev/docs?lang=es) · [Crea un widget](https://schema-launcher.pages.dev/docs?lang=es&topic=widgets) · [AGPLv3](LICENSE)

El código de Schema usa GPLv3. El sitio y la guía usan AGPLv3. Minecraft, Horizon, los recursos y las bibliotecas de terceros tienen sus propios términos.

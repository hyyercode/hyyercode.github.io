# GitHub Pages

The initial Pages address is [https://hyyercode.github.io/](https://hyyercode.github.io/). The deployment workflow builds from `main` and uploads only the static `dist/` directory. Pull requests build but do not deploy.

The workflow uses the GitHub Pages addresses in canonical tags, social metadata, and site-to-site navigation while the custom domains are not connected. Future custom-domain releases can set the repository-level variables `SITE_ORIGIN` and `PUBLIC_EDGEDRIFT_URL` after the hostnames are verified and the cutover is approved. No DNS setup is required for the initial GitHub Pages release.

Node is pinned in `.nvmrc`. For a local Pages-equivalent build:

```sh
npm ci
ASTRO_TELEMETRY_DISABLED=1 SITE_ORIGIN=https://hyyercode.github.io/ PUBLIC_EDGEDRIFT_URL=https://edgedrift.github.io/ npm run build
```

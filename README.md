# HyyerCode Labs

An independent, single-page Astro studio site. This folder is a standalone candidate for **hyyercode/hyyercode.github.io**. It is not the research repository. Nothing in this directory publishes automatically.

## Run it

Use the version pinned in `.nvmrc` (Node 24.24.0) and bundled npm. A clean installation needs internet access to the npm registry. The generated site has no runtime package, API, remote asset or analytics requirement.

```sh
nvm use  # or select the pinned Node version another way
npm ci
PUBLIC_EDGEDRIFT_URL=http://127.0.0.1:4322/ npm run build
npm run preview -- --host 127.0.0.1 --port 4321
```

Open http://127.0.0.1:4321/ and start EdgeDrift separately on port 4322 to test the links. Stop the preview with Ctrl+C. In PowerShell, set `$env:PUBLIC_EDGEDRIFT_URL='http://127.0.0.1:4322/'` before the build and clear with `Remove-Item Env:PUBLIC_EDGEDRIFT_URL` afterward. The URL is baked in at **build** time. For offline sibling folders, set it to `../edgedrift/index.html` and copy the contents of both generated `dist/` folders into the corresponding review directories. Use a local HTTP server if a browser blocks local assets.

- Run `npm run dev` for source edits. Edit page copy in `src/pages/index.astro`, links and shared text in `src/identity.ts`, typography and layout in `src/styles/site.css`. The relative font declarations live in the page head to preserve paths for file previews. The reviewed logo, social card, illustrations, favicons, fonts and their licenses live in `public/`.
- Keep the founder and organization GitHub link as the only public contact details. Do not add employer details, research files, email addresses or a working inference endpoint. The six-node illustration is conceptual. The controlled test was on probe traffic only.
- To test a release candidate, unset `PUBLIC_EDGEDRIFT_URL`, remove any local .env override and run `npm run build`, then `npx --no-install tsc --noEmit` for the TypeScript modules. Check the rendered link points to https://edgedrift.io/ and metadata uses https://hyyercode.com/. Those are intended destinations, not proof of deployment.
- Test at 390, 768 and 1440 pixels with keyboard, reduced motion and scripting disabled. Check the skip link, header, section links, both project links, the return link from EdgeDrift, console, image paths, focus outlines and horizontal overflow. Re-generate the 1200 × 630 social graphic if the visual direction changes.
- `css-what` is pinned via npm overrides to 8.1.0 to avoid advisories in a build-only SVG parser. Check the override when upgrading Astro/SVGO; remove it when their dependency ranges include a patched version.

## Proposed release only

The [inactive workflow](proposed/pages.yml.example) is a proposal, not an installed GitHub Action. After approval, confirm repository ownership, visibility, valid [Pages actions](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages) and version pins, then review the source and rendered files for private data. Configure Pages for Actions before enabling the workflow as `.github/workflows/pages.yml`. Pull requests build only; only successful pushes to main upload `dist/` for deployment via the protected github-pages environment.

Smoke-test the organization site before any approved domain cutover. Verify domain ownership and the current authoritative DNS provider; preserve existing web, mail, verification and forwarding records. Follow [GitHub’s custom-domain guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages/managing-a-custom-domain-for-your-github-pages-site) and set the approved domain in Pages before changing apex/www records. Test TLS, redirects, assets, project links and forwarding. Roll back code with the last valid build; for a bad cutover restore saved DNS records before disconnecting the domain.

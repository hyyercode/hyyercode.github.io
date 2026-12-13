# HyyerCode Labs

An independent, single-page Astro studio site. The public studio site is deployed with GitHub Pages from this repository. It is not the research repository.

## Run it

Use the version pinned in `.nvmrc` (Node 24.24.0) and bundled npm. A clean installation needs internet access to the npm registry. The generated site has no runtime package, API, remote asset or analytics requirement.

```sh
nvm use  # or select the pinned Node version another way
npm ci
PUBLIC_EDGEDRIFT_URL=http://127.0.0.1:4322/ npm run build
npm run preview -- --host 127.0.0.1 --port 4321
```

Open http://127.0.0.1:4321/ and start EdgeDrift separately on port 4322 to test the links. Stop the preview with Ctrl+C. In PowerShell, set `$env:PUBLIC_EDGEDRIFT_URL='http://127.0.0.1:4322/'` before the build and clear with `Remove-Item Env:PUBLIC_EDGEDRIFT_URL` afterward. The URL is baked in at **build** time. For offline sibling folders, set it to `../edgedrift/index.html` and copy the contents of both generated `dist/` folders into the corresponding review directories. Use a local HTTP server if a browser blocks local assets.

- Run `npm run dev` for source edits. Edit page copy in `src/pages/index.astro`, links and shared text in `src/identity.ts`, typography and layout in `src/styles/site.css`. The relative font declarations live in the page head to preserve paths for file previews. The Swiss Editorial palette and typography tokens are in `src/styles/brand-tokens.css`. The supplied cube-grid and EdgeDrift vector assets, social card, illustrations, favicons, local Geist fonts and their licenses are in `public/`. The horizontal lockup embeds the same licensed Geist face for standalone SVG display. The social card source is `design/og-card-light.svg`; render to a 1200 × 630 PNG with Geist/Geist Mono at the intended weights.
- Keep the founder and organization GitHub link as the only public contact details. Do not add employer details, research files, email addresses or a working inference endpoint. The six-node illustration is conceptual. The controlled test was on probe traffic only.
- To test a release candidate, remove any local .env override and run `SITE_ORIGIN=https://hyyercode.github.io/ PUBLIC_EDGEDRIFT_URL=https://edgedrift.github.io/ npm run build`, then `npx --no-install tsc --noEmit` for the TypeScript modules. Verify the canonical URL, product links, and the original IEEE Xplore research link in the output.
- Test at 390, 768 and 1440 pixels with keyboard, reduced motion and scripting disabled. Check the skip link, header, section links, both project links, the return link from EdgeDrift, console, image paths, focus outlines and horizontal overflow. Re-generate the 1200 × 630 social graphic if the visual direction changes.
- `css-what` is pinned via npm overrides to 8.1.0 to avoid advisories in a build-only SVG parser. Check the override when upgrading Astro/SVGO; remove it when their dependency ranges include a patched version.

## GitHub Pages deployment

Pull requests to main build only. Successful pushes to main deploy the static site through `.github/workflows/pages.yml`. See [GITHUB-PAGES.md](GITHUB-PAGES.md) for repository variables and settings.

Smoke-test the organization site before any approved domain cutover. Verify domain ownership and the current authoritative DNS provider; preserve existing web, mail, verification and forwarding records. Follow [GitHub’s custom-domain guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages/managing-a-custom-domain-for-your-github-pages-site) and set the approved domain in Pages before changing apex/www records. Test TLS, redirects, assets, project links and forwarding. Roll back code with the last valid build; for a bad cutover restore saved DNS records before disconnecting the domain.

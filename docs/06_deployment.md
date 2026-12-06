# T8. Deployment and launch

## Hosting platform

- Platform: InfinityFree
- Public protocol: HTTPS
- Public URL: https://mamedovniyaz.free.nf/
- Repository: https://github.com/mbpack-et/tsis01-24B031875
- Requested release tag: `v1.0`; no local Git tag was found during audit

## Deployment process

1. Built and locally tested the static website with Python's HTTP server.
2. Prepared `src/index.html`, `src/css/style.css`, and `src/js/` for upload.
3. Uploaded the website files to the hosting provider's public `htdocs` directory.
4. Removed the default hosting page that initially appeared after upload.
5. Checked that the entry file and asset folders were in the correct public location.
6. Opened the public URL over HTTPS and repeated the important tests.

## Launch date

- Launch and hosted testing: 2026-12-06

## Public checks

- The public page load was verified in a browser over HTTPS on 2026-12-06.
- Kazakh, Russian, and English switching was verified on the deployed site at 375 px.
- Compatibility testing uses Microsoft Edge and Google Chrome.
- Mobile navigation opens and closes at a 375 px viewport.
- GitHub and Outlook links are visible and usable.
- The layout has no horizontal overflow in the tested mobile viewport.
- No authentication, form, or secret-bearing feature is exposed.

## Screenshots and evidence

Deployment and testing screenshots are stored in `docs/evidence/`:

- `t(1).jpg` to `t(9).jpg`
- `t(10).jpg`, `t(11).png`, `t(12).png`, and `t(13).png`

The testing matrix is available in `docs/tests.csv`, and its results are summarized in `docs/04_testing.md`.

## Hosting limitations

- InfinityFree availability and HTTPS configuration depend on the provider.
- The free subdomain is publicly visible and may change if the hosting account or plan changes.
- The static site has no server-side database or authentication.
- Browser language preference is saved only in localStorage and is not synchronized across devices.


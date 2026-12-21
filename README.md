# Udit Ranjan Medhi

[Public portfolio](https://uditranjanmedhi.pages.dev) · [Previous design](https://0072028b.uditranjanmedhi.pages.dev)

## Local editing

Open this folder in VS Code. Double-click `index.html` or run `python -m http.server 8000` and open http://localhost:8000. No build step is needed.

- Page sections and metadata live in `index.html`.
- Use `assets/style.css` to adjust layout and typography.
- Edit `assets/content.js` for detail panels and survey figures. The controls, sample calculators and hover interactions live in `assets/main.js`.
- Only use public-safe materials in the assets directory. Keep personal documents, original letters, phone numbers and private IDs outside this repository.

## Publication and rollback

GitHub Actions runs Publish portfolio on pushes to main when the repository secrets CLOUDFLARE_API_TOKEN and CLOUDFLARE_ACCOUNT_ID are configured. Only the website files are staged for Cloudflare Pages. Maintain those secrets in repository settings and never commit them. The private ChatGPT Site is a separate copy.

To switch the public site back, use Actions → Publish portfolio → Run workflow on main and select restore-original. Choose current to republish the latest version. A future push to main will publish that version again. The workflow does not rewrite Git history.

Cloudflare also supports restoring a prior production deployment from Workers & Pages → uditranjanmedhi → Deployments. Use the options for deployment 0072028b. The source for that release is permanently identified by commit 7a59219a10279156331fa9f6df073476e05e8f3a and saved on backup/v1-2026-12-21. If automatic deployment is unavailable, upload index.html and assets from that commit as a ZIP, with index.html at its root.

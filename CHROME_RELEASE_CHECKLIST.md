# Chrome Release Checklist

Use this checklist before each Chrome Web Store submission.

## 1. Build and validate

Run from `extension/`:

```bash
npm ci
npm run validate:release
```

Expected outcomes:

- `dist/content.js` and `dist/popup.js` are rebuilt.
- TypeScript type checking completes without errors.
- `chrome-artifacts/overleaf-comment-exporter-chrome-0.1.0.zip` is generated and passes `unzip -t`.

## 2. Manifest and metadata

- Confirm `version` is updated in `extension/manifest.json`.
- Confirm the manifest contains no Firefox-only `browser_specific_settings`.
- Confirm icon paths exist for 16, 48, 96, and 128 px files.
- Confirm `homepage_url` points to this repository.
- Confirm requested permissions remain narrowly scoped and documented in `PRIVACY.md`.

## 3. Listing assets

- Provide screenshots that avoid private project content.
- Use `PRIVACY.md` as the policy source for listing text.
- Credit and link the original project in the listing description.

## 4. Functional smoke test in Chrome

1. Load `extension/` unpacked from `chrome://extensions`.
2. Open an Overleaf project with review comments.
3. Run CSV export and verify the output opens correctly.
4. Run XLSX export and verify the output opens correctly.

## 5. Submission

- Upload the generated ZIP from `extension/chrome-artifacts/`.
- Fill in listing summary, screenshots, privacy details, and release notes.

# Overleaf Comment Exporter for Chrome

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.20513057.svg)](https://doi.org/10.5281/zenodo.20513057)

A Chrome Manifest V3 port of Nadia M. Ady's [Overleaf Comment Exporter](https://github.com/nmady/OverleafCommentExporter). It exports the review comments visible in an Overleaf project to CSV or XLSX.

This repository is an independent port and is not the official upstream project. The original Firefox extension, its authorship, research context, and citation are preserved and acknowledged below.

## Install locally

Requirements: Google Chrome or another Chromium browser, access to an Overleaf project with review comments, and Node.js 20+ with npm 10+ for building.

```bash
git clone https://github.com/dafraile/overleaf-comment-exporter-chrome.git
cd overleaf-comment-exporter-chrome/extension
npm ci
npm run build
```

Then:

1. Open `chrome://extensions`.
2. Enable **Developer mode**.
3. Click **Load unpacked**.
4. Select the repository's `extension` directory.
5. Open an Overleaf project and its Review panel.
6. Use the extension button to export CSV or XLSX.

Chrome cannot directly install an unsigned ZIP. Use the unpacked directory for local installation.

## Build and package

```bash
cd extension
npm ci
npm run validate:release
```

The Chrome Web Store-ready ZIP is written to `extension/chrome-artifacts/`. Generated files under `extension/dist/` and `extension/chrome-artifacts/` are intentionally not committed.

## Permissions and privacy

The extension requests `activeTab` and access only to `https://www.overleaf.com/*`. Comment extraction and spreadsheet generation happen locally in the browser; the extension does not transmit extracted content to an external server. See [PRIVACY.md](PRIVACY.md).

## Upstream attribution

This port is derived from [nmady/OverleafCommentExporter](https://github.com/nmady/OverleafCommentExporter), created by Nadia M. Ady and developed within the [Autotelic Interaction Research Group](https://www.aalto.fi/en/department-of-computer-science/autotelic-interaction-research) at Aalto University, with support from the [Helsinki Institute for Information Technology (HIIT)](https://www.hiit.fi/).

The upstream Firefox release is available from [Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/overleaf-comment-exporter/). This Chrome port retains the upstream source structure and MIT license; the browser-specific changes are summarized in [NOTICE](NOTICE).

## Citation

If this tool assists your academic writing or research workflow, please cite the original work:

> Ady, Nadia M. (2026). *Overleaf Comment Extractor* (Version 0.1.0) [Browser Extension]. Zenodo. https://doi.org/10.5281/zenodo.20513057

## License

Licensed under the MIT License. See [LICENSE](LICENSE). The original copyright notice is retained, and Chrome-port modifications are identified separately.

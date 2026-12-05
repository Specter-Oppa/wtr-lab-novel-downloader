# WTR-LAB Novel Downloader

A Chrome extension based on WTR LAB userscript 7.9.3, packaged as extension version 7.9.4. EPUB chapters are formatted with book-style paragraphs and retain only letters, numbers, commas, and periods in visible text.

## Install in Chrome

1. Download or clone this repository.
2. Open `chrome://extensions`.
3. Enable **Developer mode**.
4. Choose **Load unpacked** and select this repository folder.
5. Open a supported WTR LAB page.

The extension currently matches:

- `https://wtr-lab.com/en/*`
- `https://beta.wtr-lab.com/*`

## Files

- `manifest.json` — Chrome Manifest V3 configuration.
- `content.js` — extension content script.
- `vendor/jszip.min.js` — bundled JSZip dependency used for EPUB creation.
- `icon.png` — extension icon.

The extension stores its settings and replacement data in the supported site's browser storage.

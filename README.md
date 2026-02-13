# Fakexy AutoFill Extension

Fakexy AutoFill is a browser extension for quickly filling forms with realistic dummy data for testing.

## Highlights

- Auto-detects and fills common form fields:
  - first name, last name, full name
  - address, city, state/province, zip/postal code, country
  - phone
- Supports 9 countries with localized names and address datasets.
- Works with dynamic forms (React/Vue/Angular-friendly event dispatch).
- Provides popup UI for data generation and selective fill.
- Adds right-click context menu actions.
- Includes Firefox variant with sidebar support.

## Supported Countries

- Indonesia (`ID`)
- United States (`US`)
- United Kingdom (`UK`)
- South Korea (`KR`)
- Singapore (`SG`)
- Australia (`AU`)
- Ukraine (`UA`)
- Vietnam (`VN`)
- Malaysia (`MY`)

## Project Structure

- `manifest.json`: Chrome-focused manifest (MV3)
- `manifest.firefox.json`: Firefox-specific manifest
- `background.js`: context menu + runtime messaging
- `content.js`: field detection + form fill logic
- `popup.html`, `popup.css`, `popup.js`: extension UI
- `faker.js`: fake data generator
- `data/`: country datasets
- `icons/`: extension icons
- `firefox/`: ready-to-load Firefox package folder
- `fakexy-ext.zip`: Chrome package archive
- `fakexy-ext-firefox.zip`: Firefox package archive

## Install on Chrome (Load unpacked)

1. Open `chrome://extensions`.
2. Enable **Developer mode**.
3. Click **Load unpacked**.
4. Select this project root folder.

## Install on Firefox (Temporary Add-on)

1. Open `about:debugging`.
2. Click **This Firefox**.
3. Click **Load Temporary Add-on...**.
4. Select `firefox/manifest.json`.

Notes for Firefox:
- This version uses `sidebar_action`.
- Click the extension toolbar icon to open the sidebar UI.

## Development Notes

- Cross-browser API compatibility is handled in scripts by detecting `browser` vs `chrome`.
- Firefox package content is prepared in `firefox/` using `manifest.firefox.json` as `firefox/manifest.json`.

## Permissions Used

- `activeTab`
- `tabs` (Firefox package)
- `storage`
- `contextMenus`
- `host_permissions: <all_urls>`

## Disclaimer

This extension is for development/testing. Do not use generated data as real identity data.

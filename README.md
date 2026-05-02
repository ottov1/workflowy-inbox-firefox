# Send to Workflowy Inbox

A Firefox extension that adds the current tab to your [Workflowy](https://workflowy.com) inbox as a markdown hyperlink with a single click.

![icon](icons/icon-48.png)

## How it works

Clicking the toolbar icon sends a `POST` to `https://workflowy.com/api/v1/nodes` with:

```json
{
  "parent_id": "inbox",
  "name": "[Page Title](https://example.com/page)",
  "position": "top"
}
```

The page title and URL come from the active tab. A desktop notification confirms success or surfaces the error.

## Requirements

- Firefox 115 or newer
- A Workflowy API key — generate one at <https://workflowy.com/api-key/>

## Installation

### Option A — Temporary install (development / personal use)

Temporary add-ons are removed when Firefox restarts, but they don't require signing.

1. Clone or download this folder somewhere on disk.
2. Open `about:debugging#/runtime/this-firefox` in Firefox.
3. Click **Load Temporary Add-on…**.
4. Select `manifest.json` from this folder.
5. The Workflowy icon should now appear in your toolbar. If it doesn't, open the extensions menu (puzzle icon) and pin it.

### Option B — Permanent install (signed `.xpi`)

Firefox release/beta only loads signed extensions permanently. To get a signed build:

1. Zip the extension contents (not the parent folder):
   ```sh
   cd workflowy-firefox-addon
   zip -r ../workflowy-inbox.zip manifest.json background.js options.html options.js icons
   ```
2. Submit the zip to <https://addons.mozilla.org/developers/> — choose self-distribution if you don't want a public listing. AMO returns a signed `.xpi`.
3. Open the `.xpi` in Firefox to install.

For unsigned permanent installs, use [Firefox Developer Edition](https://www.mozilla.org/firefox/developer/) or [Firefox ESR](https://www.mozilla.org/firefox/enterprise/) and set `xpinstall.signatures.required = false` in `about:config`.

## Configuration

1. Right-click the toolbar icon → **Manage Extension** → **Preferences**, or open `about:addons` and click the extension's **Options** tab.
2. Paste your API key (from <https://workflowy.com/api-key/>).
3. Click **Save**.

The key is stored locally via `browser.storage.local`. It's never sent anywhere except `workflowy.com`.

## Usage

Click the icon on any tab. That's it. The current page is added to the top of your Workflowy inbox as `[Title](URL)`.

If the API key is missing, the options page opens automatically.

## File layout

| File | Purpose |
| --- | --- |
| `manifest.json` | MV3 manifest, Firefox-specific via `browser_specific_settings.gecko` |
| `background.js` | Handles toolbar clicks, calls the Workflowy API |
| `options.html` / `options.js` | API key config UI |
| `icons/` | Workflowy favicon, resized to 16/32/48/96/128 |

## Troubleshooting

- **No notification appears** — Check that Firefox notifications are allowed at the OS level. The request may still have succeeded; verify in your Workflowy inbox.
- **`401 Unauthorized`** — Key is wrong or revoked. Regenerate at <https://workflowy.com/api-key/>.
- **`403 Forbidden`** — The API key doesn't have permission to write. Check Workflowy account settings.
- **Icon missing after restart** — Temporary add-ons don't survive restarts. Reinstall via `about:debugging`, or sign and install via AMO (Option B above).

## License

MIT — see [LICENSE](LICENSE). Free to use, modify, and redistribute for any purpose.

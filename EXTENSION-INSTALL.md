# Install Computer Time as a Chrome New Tab Extension

This branch contains the Chrome extension version of Computer Time.

## Install it in Chrome

1. Open the `chrome-extension` branch on GitHub.
2. Download the branch as a ZIP: open the branch dropdown, choose `chrome-extension`, then use **Code → Download ZIP**.
3. Extract the ZIP into a normal folder on your computer.
4. In Google Chrome, open `chrome://extensions`.
5. Turn on **Developer mode** (top-right).
6. Select **Load unpacked**.
7. Choose the extracted folder that contains `manifest.json`.
8. Open a new tab. Computer Time should appear.

## Permissions

- **Location:** Chrome may ask permission so the dashboard can show your approximate city. You can deny it; the dashboard will still work.
- **Internet access:** The location label uses OpenStreetMap's Nominatim service to look up a city name. The clocks themselves use the browser's built-in time-zone data.

## Notes

- This is an unpacked, local installation for testing. It is not published on the Chrome Web Store.
- To update it after downloading newer files, return to `chrome://extensions` and press the reload icon on the Computer Time extension.
- Keep the image files in the same folder as `index.html`; the dashboard uses those local images.

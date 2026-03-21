# Translator — Chrome Extension

A Chrome extension that instantly translates selected text to Russian using Google Gemini AI.

## Features

- **Instant translation** — select any text on any webpage and get a translation popup
- **Smart language detection** — skips translation if the text is already in Russian
- **Clean UI** — modern popup with smooth animations
- **Works everywhere** — compatible with all websites
- **Fast & accurate** — powered by Gemini 2.5 Flash model

## Requirements

- Google Chrome or any Chromium-based browser
- Google Gemini API key (free tier available)

## Installation

### Step 1: Get an API key

1. Go to [Google AI Studio](https://aistudio.google.com/app/apikey)
2. Sign in with your Google account
3. Click **Create API Key** and copy it

### Step 2: Load the extension

1. Open Chrome and navigate to `chrome://extensions/`
2. Enable **Developer mode** (top right toggle)
3. Click **Load unpacked**
4. Select the extension folder
5. Open the extension popup and paste your API key

## Usage

1. Open any webpage
2. Select the text you want to translate
3. A popup will appear with the translation
4. Click **×** or anywhere outside the popup to close it

## Project Structure

```
Translator-extension/
├── manifest.json      # Extension config (Manifest V3)
├── background.js      # Service worker — Gemini API calls
├── content.js         # Detects text selection on pages
├── content.css        # Popup styles
├── popup.html         # Extension settings popup
└── popup.js           # Popup logic (API key input)
```

## Tech Stack

- **Manifest V3** — latest Chrome extension format
- **Google Gemini API** — `gemini-2.5-flash` model
- **Vanilla JavaScript** — zero dependencies

## How It Works

1. `content.js` monitors text selection events on the page
2. On selection, a translation popup is created
3. A request is sent to `background.js` via Chrome Runtime API
4. `background.js` calls the Gemini API
5. The translation is displayed in the popup

## Configuration

### Change the Gemini model

Edit the API URL in `background.js`:

```javascript
// Available models:
// gemini-2.5-flash  (fast, recommended)
// gemini-1.5-flash  (fast, stable)
// gemini-1.5-pro    (more powerful)
```

### Change the target language

Edit the prompt in `background.js` to translate into any language instead of Russian.

## Troubleshooting

**Translation popup doesn't appear**
- Check the browser console (F12) for errors
- Make sure your API key is saved in the extension popup
- Verify the extension is enabled at `chrome://extensions/`

**API key not working**
- Make sure you copied the full key
- Check that the key has Gemini API access enabled
- Try generating a new key

## License

MIT — free for personal and commercial use.

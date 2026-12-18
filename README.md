# Muzan Interview Coder

A powerful tool designed to help solve coding problems by capturing screenshots and utilizing AI for analysis — plus live listening for spoken interview questions.

[Download Muzan for macOS or Windows](https://github.com/kennydageek/muzan/releases/latest) · [User manual (PDF)](output/pdf/Muzan-Interview-Coder-User-Manual.pdf)

## Setup

1. Install dependencies with `npm install`, then launch with `npm start`.
2. On first launch, choose OpenAI, Anthropic, or OpenRouter, enter a model ID and your API key, then save.
3. Use **API key settings** in the bottom-left corner to change providers, models, or keys later. Each provider keeps its own saved key; leave the key field blank to reuse it. Changing it stops live listening and clears the pending transcript.

Provider keys and settings are encrypted with Electron's OS-backed `safeStorage` and saved in the app's user-data directory as `api-key.enc`. Keys are never loaded from `config.json`. If secure storage is unavailable, saving is disabled. API usage is billed by the selected provider. Saving checks required fields; authentication and model access are checked when making requests. Existing OpenAI-only saved keys are loaded automatically.

Screenshot answers work with all three providers when the selected model supports images. Model IDs are editable, including OpenRouter IDs such as `openai/gpt-4o-mini`.

**Live transcription still uses OpenAI.** Save an OpenAI key first to enable listening, then select any answer provider. Anthropic and OpenRouter keys are never sent to OpenAI. Without an OpenAI key, screenshot answers still work; listening prompts you to configure one.

`config.json` is optional and only controls model preferences:

```json
{
  "model": "gpt-4o-mini",
  "sttModel": "gpt-4o-mini-transcribe"
}
```

These are also the defaults when no config file exists.


> Running from a VS Code terminal? If the app exits immediately, VS Code may have set `ELECTRON_RUN_AS_NODE=1`; run `env -u ELECTRON_RUN_AS_NODE npm start`.

### Optional settings

| Key | Default | What it does |
| --- | --- | --- |
| `model` | `gpt-4o-mini` | Chat model used for answers. |
| `reasoningEffort` | `"low"` | Sent only for reasoning models (`gpt-5*`, `o*`). Lower = faster. Use `"minimal"` for the fastest answers, or `null` to not send it. |
| `maxTokens` | `16000` for reasoning models, else `5000` | Output budget. Reasoning tokens count toward this. |
| `sttModel` | `gpt-4o-mini-transcribe` | Live speech-to-text model. |
| `language` | `en` | Spoken language for transcription. |
| `echoCancellation` | `false` | Mic echo cancellation. Leave off if the interviewer's voice comes through your speakers, since echo cancellation can filter it out. |
| `historyTurns` | `3` | How many previous Q&A turns are sent, so follow-ups ("now make it O(n)") have context. `0` disables. |
| `transcriptWindowSeconds` | `90` | How much recent speech is kept for the next answer. |
| `screenshotMaxWidth` | `1920` | Screenshots are downscaled to this width and sent as JPEG. |
| `screenshotJpegQuality` | `80` | JPEG quality (1–100). |

## Usage

The overlay opens at 600 × 600. Drag an edge to resize it. The overlay stays above ordinary app windows while you work. Use Alt+H to hide or show it and Alt+F to bring it into focus.

Use Option for Alt on macOS. On macOS, allow Accessibility and Input Monitoring if prompted. Global shortcuts can conflict with other apps or system shortcuts.

| Action | Default |
| --- | --- |
| Start listening, then stop and answer | Alt+L |
| Answer using recent speech and queued screenshots | Alt+Enter |
| Capture and solve from images only, or finish multi-mode | Alt+S |
| Show or hide Muzan | Alt+H |
| Show and focus Muzan, including when hidden or minimized | Alt+F |
| Add a screenshot to multi-mode | Alt+A |
| Cancel and clear results, history and queued inputs while keeping listening active | Alt+R |
| Scroll up or down | Alt+K or Alt+J |
| Decrease or increase opacity | Alt+[ or Alt+] |
| Move the window | Hold Alt and an arrow key. Release either key to stop. |
| Quit | Alt+Q |

Answers stream into the overlay with syntax highlighting and a Copy button on each code block.

## How it works
1. Launch the app using `npm start`.
2. Press **Alt+L** to begin listening.
3. Press **Alt+L** again to stop listening and show the answer. Use **Alt+Enter** to answer while keeping the microphone on.
4. For on-screen problems or code to troubleshoot: **multi** (or **screenshot** for image-only solve). To combine speech and screen, capture with **multi**, then press **answer**.
5. The answer streams into the overlay window.

## Install

**macOS** — paste into Terminal:

```bash
curl -fsSL https://raw.githubusercontent.com/kennydageek/muzan/main/install.sh | bash
```

It downloads the latest release for your Mac (Apple Silicon or Intel), installs it into `/Applications` and opens it. Installing this way avoids the "unidentified developer" block, because the app isn't notarized by Apple. On first launch, allow Microphone, Screen Recording and Accessibility (System Settings → Privacy & Security). After an update, macOS may ask again, and may ask to let the app use its "Safe Storage" keychain item — choose **Always Allow**.

**Windows** — download `muzan-interview-coder-windows-setup.exe` from the [latest release](https://github.com/kennydageek/muzan/releases/latest) and run it. SmartScreen will warn because it is unsigned: **More info → Run anyway**.

## Packaging and releasing
Installers are built with electron-builder into `dist/`:

```bash
npm run dist:mac   # muzan-interview-coder-mac-{arm64,x64}.{dmg,zip}
npm run dist:win   # muzan-interview-coder-windows-setup.exe
npm run dist       # both
npm run release    # build both, then upload to the GitHub release v<package.json version>
```

To ship an update: bump `version` in `package.json`, run `npm run release`. `install.sh` always fetches the newest release, so the install command never changes. The release step needs the GitHub CLI (`gh auth login`) with write access to the repo.

The macOS app is ad-hoc signed (no Apple Developer ID). `config.json` is **never bundled** (it can hold an API key); in an installed app, put an optional `config.json` in the user-data folder instead:
- macOS: `~/Library/Application Support/Muzan Interview Coder/config.json`
- Windows: `%APPDATA%\Muzan Interview Coder\config.json`

## Security notes
The overlay renders model output as HTML, and that output can echo text from screenshots. So the renderer runs sandboxed with context isolation (no Node access), output is sanitized with DOMPurify, and a Content-Security-Policy blocks remote scripts and images. Libraries are bundled from `node_modules`, not loaded from a CDN.

<p align="center">
  <img src="icon.png" width="96" alt="Marvel Buddy icon, a red mask with white eyes">
</p>

<h1 align="center">Marvel Buddy</h1>

<p align="center">
  A tiny buddy hanging from a rope in the corner of your editor.<br>
  Works in <strong>Visual Studio Code</strong> and <strong>Cursor</strong>. Offline, lightweight, and free of telemetry.
</p>

<p align="center">
  <img src="docs/images/where-it-hangs.png" width="880" alt="Spider-Man hanging upside down in the top-right corner of the editor. The status bar on the right reads Spider-Man (Hanging).">
</p>

The picture shows the buddy at about 108px wide so it is easy to see. The default size is **32px**. Use **Marvel Buddy: Bigger** to grow it (up to 128px).

## Where you will see it

| Place | What you get |
| --- | --- |
| **Top-right of the editor** | The buddy hangs here and sways. This is the default (`topRight`). |
| **Status bar, right side** | The current charm, for example `🕷️ Spider-Man (Hanging)`. **Click it** to change charms. |
| **Command Palette** | Every action. Press <kbd>Cmd</kbd>+<kbd>Shift</kbd>+<kbd>P</kbd> (macOS) or <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>P</kbd> (Windows and Linux) and type `Marvel Buddy`. |

Open a file to see the buddy. It is drawn inside the text editor.

Set **Position** to **End of first line** (`lineEnd`) when you want the buddy at the end of the first visible line.

Two settings change when it stays on screen:

- **Only while coding** hides it when you leave the text editor (terminal, Settings, and so on).
- **Hide when the window loses focus** hides it as soon as you switch to another app. Useful on a shared screen.

## How to use

1. Open any file. Spider-Man is hanging on a golden rope in the top-right.
2. Click the charm name in the status bar, or run **Marvel Buddy: Change Charm**.
3. Pick a buddy. The check mark is the one that is showing.
4. Run **Marvel Buddy: Next Charm** to cycle through them.
5. Run **Marvel Buddy: Bigger** or **Smaller** to resize. Each step is 8px, from 16px to 128px.
6. Before a screen share, run **Marvel Buddy: Hide (Screen Share Safe)**. Run **Marvel Buddy: Show** to bring the buddy back.

<p align="center">
  <img src="docs/images/change-charm.png" width="880" alt="The Choose your buddy picker open over the editor. Spider-Man (Hanging) is checked, and the same buddy is still hanging in the top-right.">
</p>

The top of that list is also where you add your own picture.

## Install

You need VS Code **1.80** or newer, or Cursor.

### From this folder

1. Open this folder in VS Code or Cursor.
2. Press <kbd>F5</kbd> (**Run Extension**). A second window opens with Marvel Buddy on.
3. Open a file in that window and look at the top-right corner.

### As a packaged extension

From this folder:

```bash
npx @vscode/vsce package
```

That writes `marvel-buddy-0.3.3.vsix` (the version in `package.json`).

Install it from the Extensions view: open the **⋯** menu and choose **Install from VSIX…**.

Or from a terminal:

```bash
code --install-extension ./marvel-buddy-0.3.3.vsix
```

```bash
cursor --install-extension ./marvel-buddy-0.3.3.vsix
```

## Commands

Open the Command Palette and type `Marvel Buddy`.

| Command | What it does |
| --- | --- |
| **Change Charm** | Opens the buddy list. Same as clicking the status bar. |
| **Next Charm** | Switches to the next buddy. |
| **Toggle Buddy** | Turns the buddy on or off. |
| **Bigger** / **Smaller** | Changes the width by 8px. |
| **Hide (Screen Share Safe)** | Hides the buddy until you show it again. |
| **Show** | Brings the buddy back. |
| **Add Custom Charm from Image…** | Adds an SVG, PNG, JPG, GIF, WEBP, or BMP from disk. |
| **Add Custom Charm from Clipboard** | Adds an image you just copied. |
| **Remove Custom Charm…** | Deletes one of your own charms. |
| **Show Diagnostics** | Writes the current setup to the **Marvel Buddy** output channel. |

## Settings

Open Settings and search for **Marvel Buddy**.

| Setting | Default | What it controls |
| --- | --- | --- |
| `marvelBuddy.enabled` | on | Show the buddy. |
| `marvelBuddy.character` | `spiderman-hang` | Which charm is hanging. Easiest to change from the picker. |
| `marvelBuddy.rope` | `golden` | `web`, `golden`, `chain`, `neon`, or `none`. |
| `marvelBuddy.animation` | on | Pendulum sway. |
| `marvelBuddy.animationSpeed` | `400` | Swing timing in milliseconds. Lower is faster. Range 100–2000. |
| `marvelBuddy.size` | `32` | Width in pixels. Height is 4/3 of the width. Range 16–128. |
| `marvelBuddy.position` | `topRight` | `topRight` (corner) or `lineEnd` (end of the first visible line). |
| `marvelBuddy.visibleWhileCoding` | off | Only show the buddy while a text editor is focused. |
| `marvelBuddy.hideOnBlur` | off | Hide the buddy when the window loses focus. |

## Charms

22 built-in charms, in four groups. The picker lists them in this order, then any charms you have added.

<p align="center">
  <img src="docs/images/charms.png" width="880" alt="Gallery of 22 charms on a golden rope: Marvel heroes, Batman, Superman, Wonder Woman, Naruto, Pikachu, Eevee, a daruma, a dream catcher, and a nazar.">
</p>

- **Marvel** — Spider-Man (hanging, web-shot, crouch, swinging), Venom, Iron Man, Hulk, Thor, Captain America, Groot, Baby Groot, Deadpool, Doctor Strange
- **DC** — Batman, Superman, Wonder Woman
- **Anime** — Naruto, Pikachu, Eevee
- **Luck & Charm** — Daruma, Dream Catcher, Nazar

## Ropes

The rope is part of the charm and sways with it. Golden is the default.

<p align="center">
  <img src="docs/images/ropes.png" width="880" alt="The same hanging Spider-Man on five ropes: web, golden, chain, neon, and no rope.">
</p>

| Rope | Look |
| --- | --- |
| `web` | Classic web thread |
| `golden` | Golden thread (default) |
| `chain` | Silver chain |
| `neon` | Neon glow |
| `none` | Buddy only, with the rope left out |

## Your own charm

Run **Marvel Buddy: Add Custom Charm from Image…**, or pick **Add custom charm from image…** at the top of the buddy list. You can also copy an image and run **Add Custom Charm from Clipboard**.

- Formats: SVG, PNG, JPG, GIF, WEBP, BMP.
- Size limit: 2 MB for SVG, 4 MB for other images.
- SVG files that contain scripts, event handlers, or external links are rejected.
- The file is copied into this extension’s local storage folder, `pramod-dev.marvel-buddy/charms`, on your machine.
- **Remove Custom Charm…** deletes one. If that charm was showing, the buddy goes back to Spider-Man (Hanging).

## Screen sharing

Run **Marvel Buddy: Hide (Screen Share Safe)** before you share. The buddy stays hidden until **Marvel Buddy: Show**.

For a standing rule, turn on **Hide when the window loses focus** so the buddy drops off whenever this window is in the background.

## Privacy

Marvel Buddy runs on your machine. It stays offline, with no telemetry, and custom images stay in local storage. It is allowed in untrusted and virtual workspaces.

## License

[MIT](LICENSE)

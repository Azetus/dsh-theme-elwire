# EL wire theme for DeepSeek Harness

An electroluminescent retro skin for the DeepSeek Harness Web UI: warm-black panels, amber or gold filament type, blooming glow and a faint scanline pass. Always dark — it changes colours and glow only, never the font or the layout.

**Amber**

![Amber palette](assets/preview/amber.png)

**Gold**

![Gold palette](assets/preview/gold.png)

## Install

### From npm

Add the package by name:

```sh
dsh plugin --profile web add dsh-theme-elwire
```

In the desktop app, open **Settings → Plugins → Add plugin** and enter `dsh-theme-elwire` instead.

### From a release tarball

Download `dsh-theme-elwire-<version>.tgz` from the repository's releases page, then point **Settings → Plugins → Add plugin** at its full path.

### From a local checkout

For development, point the same dialog at this directory.

Reload the page after installing; restart the app if the plugin manager asks for it.

## Use

Open **Settings → EL wire theme** (the last section):

- **Enable** turns the skin on or off; turning it off restores the stock appearance immediately;
- **Palette**: **Amber** / **Gold** — Gold runs on a warmer black base with its own line colour;
- **Global strong glow** (off by default) raises every text run to the strongest glow layer;
- **Scanlines** (on by default) controls the static scanline and vignette pass.

The choices live in the browser's local storage, not in the harness settings.

## Compatibility

DeepSeek Harness `>= 0.2.2-rc.5`.

## Limits

- Always dark: while the skin is on, the UI stays on its dark palette even when the harness appearance is set to light.
- Typography and layout are untouched; only colours, glow and corner radii change.

## Uninstall

Turn the master switch off, or remove the plugin from **Settings → Plugins**. Either way the stock appearance returns immediately — the plugin writes no profile files and changes no harness settings.

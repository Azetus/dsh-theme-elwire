# EL wire theme for DeepSeek Harness

English | [简体中文](README.zh.md)

[![npm](https://img.shields.io/npm/v/dsh-theme-elwire?style=flat-square&labelColor=191513&color=FFD75F)](https://www.npmjs.com/package/dsh-theme-elwire)
[![license](https://img.shields.io/npm/l/dsh-theme-elwire?style=flat-square&labelColor=191513&color=FFD75F)](https://github.com/Azetus/dsh-theme-elwire/blob/main/LICENSE)

An electroluminescent retro skin for the DeepSeek Harness Web UI: warm-black panels, amber or gold filament type, and blooming glow. It defaults to the EL style; switching on **Screen artifacts** turns it into a CRT screen with scanlines and a sweeping band (off by default). Always dark — colour, glow and corner radii only; the type and layout stay exactly as they are.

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

Reload the page after installing; restart the app if the plugin manager asks for it.

## Use

Open **Settings → EL wire theme** (the last section):

- **Enable** turns the skin on or off; turning it off restores the original look immediately.
- **Palette**: **Amber** / **Gold** — Gold runs on a warmer black base with its own line colour;
- **Global strong glow** (off by default) puts every text run on the strongest glow layer;
- **Screen artifacts** (off by default) switches from the EL style to the CRT style: **Scanlines and vignette**, three **Intensity** steps, and an optional **Band sweep**.

Your choices live in this browser's local storage and never touch the DSH settings.

## Compatibility

DeepSeek Harness `>= 0.2.2-rc.5`.

## Limits

- Always dark: while the skin is on, the UI stays dark even when the DSH appearance is set to light.
- Colour, glow and corner radii only; the type and layout stay exactly as they are.
- **Screen artifacts** stay off by default; turning them on switches from the EL style to the CRT style.

## Uninstall

Turn the master switch off, or remove the plugin from **Settings → Plugins**. Either way the original look returns immediately — the plugin writes no config files and changes no DSH settings.

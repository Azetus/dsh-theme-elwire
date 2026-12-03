# DeepSeek Harness 的 EL 线框主题

[English](README.md) | 简体中文

[![npm](https://img.shields.io/npm/v/dsh-theme-elwire?style=flat-square&labelColor=191513&color=FFD75F)](https://www.npmjs.com/package/dsh-theme-elwire)
[![license](https://img.shields.io/npm/l/dsh-theme-elwire?style=flat-square&labelColor=191513&color=FFD75F)](https://github.com/Azetus/dsh-theme-elwire/blob/main/LICENSE)

给 DeepSeek Harness Web UI 的电致发光（EL）复古皮肤：暖黑面板、琥珀或金黄灯丝字形、外溢辉光。默认是 EL 风格；打开「屏幕痕迹」，可切换成带扫描线和光带的 CRT 屏幕质感（默认关闭）。固定深色，只改颜色、辉光与圆角，字体和排版保持原样。

**琥珀橙**

![琥珀橙配色](assets/preview/amber.png)

**金黄**

![金黄配色](assets/preview/gold.png)

## 安装

### 通过 npm

按包名安装：

```sh
dsh plugin --profile web add dsh-theme-elwire
```

桌面版则在 **设置 → 插件 → 添加插件** 里填 `dsh-theme-elwire`。

### 通过发布包（tgz）

从仓库的 Releases 页下载 `dsh-theme-elwire-<版本>.tgz`，在 **设置 → 插件 → 添加插件** 里填它的完整路径。

安装后刷新页面；插件管理器提示需要重启时再重启应用。

## 使用

打开 **设置 → EL 线框主题**（排在最后）：

- **启用**：关闭后立即恢复原样；
- **配色**：**琥珀橙** / **金黄**——金黄用更暖的暖金黑底，描边单独调过；
- **全局强辉光**（默认关闭）：全界面文字都用最强的一档辉光；
- **屏幕痕迹**（默认关闭）：打开后从 EL 风格切到 CRT 风格，含**扫描线与暗角**、三档**强度**和可选的**光带动效**。

所有选择只保存在浏览器的本地存储里，不改动 DSH 自身的设置。

## 兼容性

DeepSeek Harness `>= 0.2.2-rc.5`。

## 限制

- 固定深色：皮肤开启期间，即使把 DSH 外观设为浅色，界面也保持深色。
- 只改颜色、辉光与圆角，字体和排版保持原样。
- 「屏幕痕迹」默认关闭；打开后会从 EL 风格切到 CRT 风格。

## 卸载

关掉总开关，或在 **设置 → 插件** 里移除插件。两种方式都会立即恢复原样——插件不写配置文件，也不改 DSH 的设置。

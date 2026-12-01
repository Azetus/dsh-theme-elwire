# dsh-theme-elwire

电致发光（EL）复古主题，给 DeepSeek Harness Web UI：暖黑底、琥珀／金黄灯丝、辉光、扫描线。固定深色，不改字体，只改颜色与质感。

## 安装

**设置 → 插件 → 添加插件**，填本目录路径，或填 `npm run bundle` 产出的 `.tgz` 完整路径，然后重启。

## 使用

**设置 → 通用 → EL 线框主题**：一个总开关、两个配色（琥珀橙 / 金黄），以及一个「全局强辉光」开关（默认关闭）。关掉即恢复宿主原样，选择记在本地，不写宿主设置。

## 开发

```sh
npm run check    # 语法 + token/对比度/悬停断言
npm run bundle   # 打包到 bundles/
```

## 文档

- 色表：[docs/PALETTE.md](docs/PALETTE.md)
- 功能与限制：[docs/DETAIL.md](docs/DETAIL.md)

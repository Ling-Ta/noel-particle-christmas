# Noël · 粒子圣诞 by Ling-Ta

[English](README.md) · **简体中文**

一棵可以旋转、换色、放烟花的粒子圣诞树。有飘雪、礼物和圣诞老人，支持网页和 Windows 离线运行。

[下载](https://github.com/Ling-Ta/noel-particle-christmas/releases/latest) · [演示视频](assets/demo.mp4)

![预览](assets/preview.png)

## 运行

- **Windows：**从 Releases 或 [portable/](portable/) 下载 `Noel-Particle-Christmas.exe`，双击打开。需要 Windows 10/11 64 位、.NET Framework 4.8+ 和 [WebView2 Runtime](https://developer.microsoft.com/en-us/microsoft-edge/webview2/)。EXE 未签名，附有 SHA-256 校验值。
- **浏览器：**下载 [Noel-Particle-Christmas.html](https://github.com/Ling-Ta/noel-particle-christmas/releases/latest/download/Noel-Particle-Christmas.html)，用浏览器打开。若 WebGL 无法启动，会自动切换到粒子较少的 Canvas 2D 模式。也可以下载整个仓库，打开 `index.html`。

新版降低了高分屏下的渲染负担，改善了较早款核显笔记本播放烟花时的流畅度。已在 Intel Iris Xe 核显上测试。

## 操作

拖动旋转，点击礼物、饰球或铃铛触发小特效。

`Space` 换色 · `L` 开关灯光 · `F` 放烟花 · `R` 重播。右侧按钮还可以暂停和全屏。

左侧显示实际使用的函数源码，悬停停止滚动，也可以手动滚动阅读。聚焦后支持方向键、Page Up/Down、Home 和空格。小屏幕会隐藏这一区域；系统开启“减少动态效果”时，画面默认暂停。

## 开发

动画由 JavaScript 调用 WebGL 和 Canvas 2D 绘制，HTML/CSS 负责布局，C# 通过 WebView2 提供桌面窗口。PowerShell 用来构建，Python 用来检查发布文件。

`tree.js` 是粒子场景，`show-fx.js` 和 `scene-details.js` 负责附加特效，`source-panel.js` 负责源码阅读区。Windows 窗口代码在 `desktop/`。

在 Windows 上构建：

```powershell
powershell -File tools/build-web.ps1
powershell -File tools/build-windows.ps1
```

桌面版使用 .NET Framework 编译器，首次构建会下载 WebView2 SDK **1.0.4370.26** 并核对 SHA-256；缓存后可加 `-Offline`。运行 `portable/Noel-Particle-Christmas.exe --self-test <输出目录>` 可检查渲染是否正常。

## 许可

由 **Ling-Ta** 维护，采用 [MIT 许可证](LICENSE)，按原样提供，不作担保；责任限制以许可证为准。WebView2 保留其[许可证与声明](THIRD_PARTY_NOTICES.md)。

作品不含统计追踪或上传功能。桌面版阻止页面 HTTP(S) 请求，缓存和许可证副本保存在 `%LOCALAPPDATA%\NoelParticleChristmas`；WebView2 自身服务由微软管理。

[素材来源](ASSET_SOURCES.md) · 视觉参考：[Eternal Rose Code](https://github.com/Ling-Ta/eternal-rose-code)。

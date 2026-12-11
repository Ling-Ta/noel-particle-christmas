<div align="center">

# Noël · 粒子圣诞 by Ling-Ta

[English](README.md) · **简体中文**

用光、雪与一点圣诞魔法，构成一个冬夜。

[Windows EXE](https://github.com/Ling-Ta/noel-particle-christmas/releases/latest/download/Noel-Particle-Christmas.exe) · [离线单文件网页](Noel-Particle-Christmas.html) · [动态预览](assets/demo.mp4)

![粒子圣诞预览](assets/preview.png)

</div>

一个由代码生成的可交互圣诞场景：发光粒子树、绵密飘雪、圣诞老人和麋鹿、运送礼物的小火车、摆动的玻璃挂饰，以及烟花。约 2 秒呈现完整圣诞树，第 7 秒左右进入高潮，随后回到完整树，供继续欣赏和互动。

## 运行

### Windows 桌面版

1. 从 [Releases](https://github.com/Ling-Ta/noel-particle-christmas/releases/latest) 或仓库的 [`portable/`](portable/) 下载 **Noel-Particle-Christmas.exe**。
2. 双击 EXE 即可打开。无需安装 Python、Node.js，也不需要另外下载源码或 HTML 文件。
3. 需要 Windows 10/11 **64 位**、.NET Framework **4.8 或更高版本**和 [Microsoft Edge WebView2 Runtime](https://developer.microsoft.com/en-us/microsoft-edge/webview2/)。运行时不包含在 EXE 中；若电脑缺少，请通过微软官方渠道安装。

程序内置作品页面与 WebView2 SDK 库，以独立桌面窗口打开，不会在线下载作品素材。EXE **未进行数字签名**；[`portable/SHA256SUMS.txt`](portable/SHA256SUMS.txt) 和 Release 附件提供 SHA-256 校验值。

### 网页版

在 [`Noel-Particle-Christmas.html`](Noel-Particle-Christmas.html) 文件页点击 GitHub 的 **Download raw file**，下载后用支持 WebGL 的现代浏览器打开。这是可离线运行的单文件网页。也可以下载或克隆整个仓库，直接打开 `index.html`。

## 交互

| 操作 | 效果 |
| --- | --- |
| 拖动圣诞树 | 旋转树和礼物 |
| 点击饰球或礼物 | 释放星光与一句简短祝福 |
| 点击悬挂饰品或铃铛 | 释放星光并带起一阵雪 |
| `Space` | 切换配色 |
| `L` | 切换装饰灯光 |
| `F` | 触发烟花高潮 |
| `R` | 重播开场 |
| 右侧图标 | 灯光、配色、高潮、重播、暂停、全屏 |
| 鼠标悬停左侧源码区 | 暂停源码自动滚动 |
| 在源码区滚动 | 手动阅读源码 |
| 聚焦源码区后使用方向键 / Page Up / Page Down / Home | 阅读定位；此时 Space 用于翻页，不切换配色 |

左侧通过 `Function.prototype.toString()` 直接读取本程序实际使用的四个函数定义，展示**真实源码节选**，并非逐行执行轨迹。较小屏幕会隐藏源码区，完整展示动画。如果系统启用了减少动态效果偏好，页面将以完整圣诞树和暂停状态启动，可手动开启播放。

## 目录

```text
index.html                   网页入口与布局
tree.js                      WebGL 几何、动画及交互
show-fx.js                   雪、烟花、祝福语与光效
scene-details.js             挂饰、铃铛及环境细节
source-panel.js              真实函数源码提取与阅读交互
Noel-Particle-Christmas.html 离线单文件网页
desktop/                     Windows 窗口程序源码与清单
portable/                    EXE、校验值及运行说明
assets/                      预览图、视频和应用图标
tools/                       构建脚本与发布内容检查
third-party/                 WebView2 许可证与声明
```

## 构建

网页部分直接使用 WebGL 与 Canvas 2D，无 JavaScript 包依赖、CDN 素材或远程字体。

在 Windows 上重新生成单文件网页：

```powershell
powershell -File tools/build-web.ps1
```

使用 .NET Framework 编译器构建 EXE：

```powershell
powershell -File tools/build-windows.ps1
```

首次桌面构建会从官方 NuGet 源下载 **Microsoft.Web.WebView2 1.0.4370.26**，并验证固定的 SHA-256 校验值。SDK 缓存在已忽略的 `.build/` 目录，后续可通过 `-Offline` 离线构建。发布的 EXE 不包含调试符号。

可运行 `portable/Noel-Particle-Christmas.exe --self-test <输出目录>` 进行桌面检查：程序在指定目录内创建测试配置，渲染内置页面，检查 WebGL 与源码区，输出 `result.json` 和预览图后退出。测试产物不包含在发布文件中。

## 隐私与免责声明

本作品由 GitHub 账户 **[Ling-Ta](https://github.com/Ling-Ta)** 独立维护。作品不包含登录、统计追踪、上传或外部素材请求。桌面程序会阻止页面的 HTTP(S) 请求，并在通用应用目录 `%LOCALAPPDATA%\NoelParticleChristmas` 中创建本地 WebView2 缓存及运行文件。Microsoft WebView2 自身的运行时行为和更新由微软管理。

本项目按 [MIT 许可证](LICENSE) **“按原样”提供，不作任何担保**。在适用法律允许的范围内，**Ling-Ta** 不对使用本项目产生的损害或损失承担责任。本项目是个人创作，不是微软产品，也不代表微软认可或背书。WebView2 组件适用其各自的[许可证与声明](THIRD_PARTY_NOTICES.md)。

项目署名仅使用 GitHub 账户名。发布内容不包含开发机器路径、私人联系方式、凭据、缓存或本地测试日志。

## 致谢

作品、系统字体、图标和依赖的来源见[素材来源与权利说明](ASSET_SOURCES.md)。单文件 HTML 内含项目许可证。EXE 内置项目许可证及未经修改的 WebView2 声明，启动时会将可阅读的副本写入 `%LOCALAPPDATA%\NoelParticleChristmas\Licenses`。

视觉方向延续 **Ling-Ta** 的另一个项目 [Eternal Rose Code](https://github.com/Ling-Ta/eternal-rose-code) 中代码与粒子画面并置的表现方式。圣诞场景、挂饰和人物均通过代码生成，无需图库素材、外部音乐或远程图片。

# Third-party components / 第三方组件

The web artwork has no third-party runtime JavaScript dependencies or external assets.

The Windows EXE redistributes these unmodified Microsoft.Web.WebView2 **1.0.4370.26** SDK components:

The EXE also embeds the project license and both third-party texts below. On startup it writes readable copies under `%LOCALAPPDATA%\NoelParticleChristmas\Licenses`, so these notices remain available when the EXE is copied by itself.

- `Microsoft.Web.WebView2.Core.dll`
- `Microsoft.Web.WebView2.WinForms.dll`
- `WebView2Loader.dll` (Windows x64)

Their original [license](third-party/WebView2-LICENSE.txt) and [third-party notices](third-party/WebView2-NOTICE.txt) are included. These notices also accompany the Windows release ZIP. The separately installed Microsoft Edge WebView2 Runtime is not bundled with this project.

网页作品不依赖第三方 JavaScript 运行库或外部素材。Windows EXE 内含上述未经修改的 WebView2 SDK 组件；原始许可证及第三方声明随仓库和 Windows 发布压缩包一同提供。Microsoft Edge WebView2 Runtime 需单独安装，不随本项目分发。

<div align="center">

# Noël · Particle Christmas by Ling-Ta

**English** · [简体中文](README.zh-CN.md)

A winter night made of light, snow, and a little Christmas magic.

[Windows EXE](https://github.com/Ling-Ta/noel-particle-christmas/releases/latest/download/Noel-Particle-Christmas.exe) · [Standalone HTML](Noel-Particle-Christmas.html) · [Watch the preview](assets/demo.mp4)

![Noël particle Christmas preview](assets/preview.png)

</div>

An interactive, code-generated Christmas scene: an illuminated particle tree, dense layered snowfall, Santa and his reindeer, a miniature gift train, swinging glass ornaments, and fireworks. The tree forms in about two seconds; the finale begins around seven seconds, then settles into a complete tree for continued viewing.

## Run it

### Windows desktop

1. Download **Noel-Particle-Christmas.exe** from [Releases](https://github.com/Ling-Ta/noel-particle-christmas/releases/latest), or from [`portable/`](portable/).
2. Double-click the EXE. No Python, Node.js, project checkout, or separate HTML file is needed.
3. Windows 10/11 **x64**, .NET Framework **4.8+**, and [Microsoft Edge WebView2 Runtime](https://developer.microsoft.com/en-us/microsoft-edge/webview2/) are required. The runtime is not bundled; install it from Microsoft if it is missing.

The application contains the artwork and WebView2 SDK libraries. It opens in its own desktop window and does not download artwork assets. It is **not digitally signed**; a SHA-256 checksum is provided in [`portable/SHA256SUMS.txt`](portable/SHA256SUMS.txt) and the release assets.

### Browser

Download [`Noel-Particle-Christmas.html`](Noel-Particle-Christmas.html) using GitHub's **Download raw file** action, then open it in a modern WebGL-enabled browser. This single file works offline. Alternatively, clone/download the repository and open `index.html`.

## Explore

| Interaction | Effect |
| --- | --- |
| Drag the tree | Rotate the tree and gifts |
| Click/tap a bauble or gift | Release stars and a short wish |
| Click/tap a hanging ornament or bell | Release stars and a small snow flurry |
| `Space` | Switch palette |
| `L` | Toggle decorative lights |
| `F` | Launch the finale |
| `R` | Replay the opening |
| Right-side icons | Lights, palette, finale, replay, pause, fullscreen |
| Hover over the source panel | Pause its automatic scrolling |
| Scroll the source panel | Read at your own pace |
| Focus the source panel; arrows / Page Up / Page Down / Home | Navigate the excerpt; Space scrolls instead of changing palette |

The source panel shows **verbatim definitions of four functions actually used by the application**, taken directly with `Function.prototype.toString()`. It is a source excerpt reader, **not a line-by-line execution trace**. The panel is hidden on smaller screens. Reduced-motion preferences start the scene fully formed and paused; playback can be enabled explicitly.

## Project layout

```text
index.html                   Browser entry and layout
tree.js                      WebGL geometry, animation, interaction
show-fx.js                   Snow, fireworks, greeting and light effects
scene-details.js             Hanging ornaments, bells and ambient details
source-panel.js              Runtime-source extraction and reader
Noel-Particle-Christmas.html Offline single-file artwork
desktop/                     Windows wrapper source and manifest
portable/                    Windows EXE, checksums and usage notes
assets/                      Preview, video and application icon
tools/                       Build scripts and release-content checks
third-party/                 WebView2 license and notices
```

## Build

The browser artwork uses native WebGL and Canvas 2D; it has no JavaScript package dependencies, CDN assets, or remote fonts.

On Windows, rebuild the standalone page:

```powershell
powershell -File tools/build-web.ps1
```

Build the Windows executable using the .NET Framework compiler:

```powershell
powershell -File tools/build-windows.ps1
```

The first desktop build downloads **Microsoft.Web.WebView2 1.0.4370.26** from the official NuGet feed and checks its pinned SHA-256 hash. SDK files are cached in the ignored `.build/` directory. Subsequent builds can use `-Offline`. Debug symbols are not included in the distributed executable.

For a desktop smoke test, run `portable/Noel-Particle-Christmas.exe --self-test <output-directory>`. It creates a temporary test profile under that directory, renders the embedded page, checks WebGL/source-panel output, writes `result.json` and a preview, then exits. Test output is not part of the release.

## Privacy and disclaimer

This independent artwork is maintained under the GitHub account **[Ling-Ta](https://github.com/Ling-Ta)**. The artwork has no login, analytics, uploads, or external asset requests. The desktop wrapper blocks HTTP(S) page requests and creates local WebView2 cache/runtime files under the generic application directory `%LOCALAPPDATA%\NoelParticleChristmas`. Microsoft WebView2's own runtime behavior and updates are governed by Microsoft.

The project is provided **“AS IS,” without warranties**, under the [MIT License](LICENSE). To the extent permitted by applicable law, **Ling-Ta** is not liable for damage or loss arising from its use. This is a personal creative project, not a Microsoft product, and no endorsement is implied. WebView2 components retain their own [license and notices](THIRD_PARTY_NOTICES.md).

Only the GitHub handle is used for project attribution. Release content excludes development-machine paths, private contact information, credentials, caches, and local test logs.

## Acknowledgment

See [asset sources and rights notes](ASSET_SOURCES.md) for the artwork, system fonts, icon and dependency provenance. The standalone HTML contains the project license. The EXE embeds the project license and unmodified WebView2 notices, and writes readable copies to `%LOCALAPPDATA%\NoelParticleChristmas\Licenses` at startup.

The visual direction continues the code-and-particles presentation of [Eternal Rose Code](https://github.com/Ling-Ta/eternal-rose-code), another project by **Ling-Ta**. The Christmas artwork, ornaments, and characters are generated by code; no stock artwork, external music, or remote image assets are required.

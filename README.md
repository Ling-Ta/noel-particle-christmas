# Noël · Particle Christmas by Ling-Ta

**English** · [简体中文](README.zh-CN.md)

An interactive particle Christmas tree, with snow, gifts and fireworks. Runs offline in a browser or as a Windows app.

[Download](https://github.com/Ling-Ta/noel-particle-christmas/releases/latest) · [Video](assets/demo.mp4)

![Preview](assets/preview.png)

## Run

- **Windows:** Download `Noel-Particle-Christmas.exe` from Releases or [portable/](portable/), then double-click it. Requires Windows 10/11 x64, .NET Framework 4.8+ and [WebView2 Runtime](https://developer.microsoft.com/en-us/microsoft-edge/webview2/). The EXE is unsigned; SHA-256 checksums are included.
- **Browser:** Download [Noel-Particle-Christmas.html](https://github.com/Ling-Ta/noel-particle-christmas/releases/latest/download/Noel-Particle-Christmas.html) and open it locally. If WebGL is unavailable, the app switches to a lighter Canvas 2D scene. You can also open `index.html` from a copy of this repository.

This release reduces rendering load on older laptops with integrated graphics, especially during fireworks on high-DPI screens. Tested on Intel Iris Xe.

## Controls

Drag to rotate. Click gifts, baubles or bells for small effects.

`Space` changes the palette · `L` toggles lights · `F` starts the finale · `R` replays the opening. The buttons also include pause and fullscreen.

The left panel shows real function definitions. Hover to stop scrolling, or scroll to read. When focused, it supports arrows, Page Up/Down, Home and Space. It is hidden on small screens. Reduced-motion settings start the scene paused.

## Development

JavaScript handles the animation through WebGL and Canvas 2D. HTML/CSS provides the layout; C# hosts the Windows app in WebView2. PowerShell builds the downloads; Python checks release files.

`tree.js` contains the particle scene; `show-fx.js` and `scene-details.js` draw the extra effects. `source-panel.js` drives the code reader. The Windows source is in `desktop/`.

Build on Windows:

```powershell
powershell -File tools/build-web.ps1
powershell -File tools/build-windows.ps1
```

The desktop build uses the .NET Framework compiler and downloads WebView2 SDK **1.0.4370.26**, checking its SHA-256 hash. Use `-Offline` once the SDK is cached. Run `portable/Noel-Particle-Christmas.exe --self-test <output-directory>` for a rendering check.

## License

By **Ling-Ta**, under [MIT](LICENSE). Provided as is, without warranty; liability is limited as stated in the license. WebView2 has its own [license and notices](THIRD_PARTY_NOTICES.md).

The artwork has no analytics or uploads. The app blocks HTTP(S) page requests and stores its cache and license copies under `%LOCALAPPDATA%\NoelParticleChristmas`. WebView2's own services are managed by Microsoft.

[Asset sources](ASSET_SOURCES.md) · Inspired by [Eternal Rose Code](https://github.com/Ling-Ta/eternal-rose-code).

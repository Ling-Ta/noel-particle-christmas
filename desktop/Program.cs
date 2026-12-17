using System;
using System.Drawing;
using System.IO;
using System.Reflection;
using System.Runtime.CompilerServices;
using System.Runtime.InteropServices;
using System.Threading.Tasks;
using System.Windows.Forms;
using Microsoft.Web.WebView2.Core;
using Microsoft.Web.WebView2.WinForms;

[assembly: AssemblyTitle("Noel Particle Christmas")]
[assembly: AssemblyDescription("An offline particle Christmas artwork by Ling-Ta")]
[assembly: AssemblyCompany("Ling-Ta")]
[assembly: AssemblyProduct("Noel Particle Christmas")]
[assembly: AssemblyCopyright("Copyright (c) 2026 Ling-Ta")]
[assembly: AssemblyVersion("1.0.1.0")]
[assembly: AssemblyFileVersion("1.0.1.1")]
[assembly: AssemblyInformationalVersion("1.0.1-dpi-local")]

internal static class Program
{
    [DllImport("kernel32.dll", CharSet = CharSet.Unicode, SetLastError = true)]
    private static extern bool SetDllDirectory(string path);

    internal static string TestDirectory;
    internal static string DataDirectory;

    internal static byte[] Resource(string name)
    {
        using (Stream stream = Assembly.GetExecutingAssembly().GetManifestResourceStream(name))
        using (MemoryStream buffer = new MemoryStream())
        {
            if (stream == null) throw new InvalidOperationException("Missing application resource.");
            stream.CopyTo(buffer);
            return buffer.ToArray();
        }
    }

    [STAThread]
    private static void Main(string[] args)
    {
        try
        {
            if (args.Length == 2 && args[0] == "--self-test")
            {
                TestDirectory = Path.GetFullPath(args[1]);
                Directory.CreateDirectory(TestDirectory);
            }
            DataDirectory = TestDirectory == null
                ? Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "NoelParticleChristmas")
                : Path.Combine(TestDirectory, "runtime");
            // Keep license texts with every standalone EXE, including offline copies.
            string licenses = Path.Combine(DataDirectory, "Licenses");
            Directory.CreateDirectory(licenses);
            foreach (string name in new[] { "LICENSE.txt", "WebView2-LICENSE.txt", "WebView2-NOTICE.txt" })
                File.WriteAllBytes(Path.Combine(licenses, name), Resource("Noel." + name));
            string native = Path.Combine(DataDirectory, "sdk-1.0.4370.26-x64");
            Directory.CreateDirectory(native);
            byte[] loader = Resource("Noel.WebView2Loader.dll");
            string target = Path.Combine(native, "WebView2Loader.dll");
            bool same = File.Exists(target) && Convert.ToBase64String(File.ReadAllBytes(target)) == Convert.ToBase64String(loader);
            if (!same) File.WriteAllBytes(target, loader);
            if (!SetDllDirectory(native)) throw new InvalidOperationException("Native loader could not initialize.");
            AppDomain.CurrentDomain.AssemblyResolve += delegate(object sender, ResolveEventArgs e)
            {
                string name = new AssemblyName(e.Name).Name;
                if (name == "Microsoft.Web.WebView2.Core" || name == "Microsoft.Web.WebView2.WinForms")
                    return Assembly.Load(Resource("Noel." + name + ".dll"));
                return null;
            };
            RunWindow();
        }
        catch (Exception error)
        {
            Environment.ExitCode = 1;
            if (TestDirectory != null)
                File.WriteAllText(Path.Combine(TestDirectory, "result.json"), "{\"ok\":false,\"errorType\":\"" + error.GetType().Name + "\"}");
            else
                MessageBox.Show("The artwork could not start. Please install or repair Microsoft Edge WebView2 Runtime, then try again. See the project README for the official download link.", "Noel Particle Christmas", MessageBoxButtons.OK, MessageBoxIcon.Information);
        }
    }

    [MethodImpl(MethodImplOptions.NoInlining)]
    private static void RunWindow()
    {
        Application.EnableVisualStyles();
        Application.SetCompatibleTextRenderingDefault(false);
        Application.Run(new ArtworkWindow());
    }
}

internal sealed class ArtworkWindow : Form
{
    private readonly WebView2 view = new WebView2();
    private Rectangle normalBounds;
    private FormWindowState normalState;
    private bool testing;

    public ArtworkWindow()
    {
        Text = "Noël — Particle Christmas · DPI";
        ClientSize = new Size(1280, 800);
        MinimumSize = new Size(360, 420);
        BackColor = Color.FromArgb(3, 8, 17);
        StartPosition = FormStartPosition.CenterScreen;
        using (MemoryStream stream = new MemoryStream(Program.Resource("Noel.icon.ico"))) Icon = new Icon(stream);
        if (Program.TestDirectory != null)
        {
            StartPosition = FormStartPosition.Manual;
            Location = new Point(-20000, -20000);
            ShowInTaskbar = false;
        }
        view.Dock = DockStyle.Fill;
        view.DefaultBackgroundColor = BackColor;
        Controls.Add(view);
        Shown += async delegate { await Initialize(); };
        FormClosed += delegate { view.Dispose(); };
    }

    private async Task Initialize()
    {
        try
        {
            var environment = await CoreWebView2Environment.CreateAsync(null, Path.Combine(Program.DataDirectory, "WebViewProfile"));
            await view.EnsureCoreWebView2Async(environment);
            var core = view.CoreWebView2;
            core.Settings.AreDevToolsEnabled = false;
            core.Settings.AreDefaultContextMenusEnabled = false;
            core.Settings.IsStatusBarEnabled = false;
            core.Settings.IsZoomControlEnabled = false;
            core.Settings.IsGeneralAutofillEnabled = false;
            core.Settings.IsPasswordAutosaveEnabled = false;
            // HTTP(S) is blocked at the resource layer below. NavigateToString uses
            // an implementation-specific navigation URI, so it must not be URI-filtered.
            core.NewWindowRequested += delegate(object sender, CoreWebView2NewWindowRequestedEventArgs e) { e.Handled = true; };
            core.PermissionRequested += delegate(object sender, CoreWebView2PermissionRequestedEventArgs e) { e.State = CoreWebView2PermissionState.Deny; };
            core.AddWebResourceRequestedFilter("https://*", CoreWebView2WebResourceContext.All);
            core.AddWebResourceRequestedFilter("http://*", CoreWebView2WebResourceContext.All);
            core.WebResourceRequested += delegate(object sender, CoreWebView2WebResourceRequestedEventArgs e)
            {
                e.Response = environment.CreateWebResourceResponse(new MemoryStream(new byte[0]), 403, "Offline artwork", "Content-Type: text/plain");
            };
            core.ContainsFullScreenElementChanged += delegate
            {
                if (core.ContainsFullScreenElement)
                {
                    normalBounds = Bounds; normalState = WindowState;
                    WindowState = FormWindowState.Normal;
                    FormBorderStyle = FormBorderStyle.None;
                    Bounds = Screen.FromControl(this).Bounds;
                }
                else
                {
                    FormBorderStyle = FormBorderStyle.Sizable;
                    Bounds = normalBounds; WindowState = normalState;
                }
            };
            if (Program.TestDirectory != null)
            {
                await core.CallDevToolsProtocolMethodAsync("Emulation.setEmulatedMedia", "{\"features\":[{\"name\":\"prefers-reduced-motion\",\"value\":\"reduce\"}]}");
                await core.AddScriptToExecuteOnDocumentCreatedAsync("window.__desktopErrors=[];addEventListener('error',e=>__desktopErrors.push(e.message));");
                core.NavigationCompleted += async delegate
                {
                    string loaded = await core.ExecuteScriptAsync("!!document.querySelector('#tree')");
                    if (!testing && loaded == "true") { testing = true; await SelfTest(); }
                };
            }
            core.NavigateToString(System.Text.Encoding.UTF8.GetString(Program.Resource("Noel.artwork.html")));
            if (Program.TestDirectory != null)
            {
                await Task.Delay(5000);
                if (!testing) { testing = true; await SelfTest(); }
            }
        }
        catch (Exception error)
        {
            if (Program.TestDirectory != null)
                File.WriteAllText(Path.Combine(Program.TestDirectory, "result.json"), "{\"ok\":false,\"errorType\":\"" + error.GetType().Name + "\"}");
            else
                MessageBox.Show("Please install or repair Microsoft Edge WebView2 Runtime and reopen the artwork. See the README for details.", Text, MessageBoxButtons.OK, MessageBoxIcon.Information);
            Environment.ExitCode = 1; Close();
        }
    }

    private async Task SelfTest()
    {
        try
        {
            await Task.Delay(2500);
            string report = await view.CoreWebView2.ExecuteScriptAsync(@"(()=>{
                const canvas=document.querySelector('#tree'),gl=canvas&&canvas.getContext('webgl');
                if(!gl)return {ok:false,error:'WebGL unavailable',canvasFound:!!canvas,ready:document.readyState,bodyLength:document.body.innerHTML.length,scriptErrors:window.__desktopErrors};
                const pixels=new Uint8Array(canvas.width*canvas.height*4);
                gl.readPixels(0,0,canvas.width,canvas.height,gl.RGBA,gl.UNSIGNED_BYTE,pixels);
                let lit=0;for(let i=0;i<pixels.length;i+=4)if(pixels[i]>30||pixels[i+1]>30||pixels[i+2]>30)lit++;
                const sourceCount=document.querySelectorAll('.source-copy:first-child .source-block').length;
                const error=gl.getError();const errors=window.__desktopErrors;
                return {ok:lit>1000&&sourceCount===4&&error===0&&errors.length===0,litPixels:lit,sourceFunctions:sourceCount,webglError:error,scriptErrors:errors,width:canvas.width,height:canvas.height};
            })()");
            File.WriteAllText(Path.Combine(Program.TestDirectory, "result.json"), report);
            using (var image = File.Create(Path.Combine(Program.TestDirectory, "native-preview.png")))
                await view.CoreWebView2.CapturePreviewAsync(CoreWebView2CapturePreviewImageFormat.Png, image);
            Environment.ExitCode = report.Contains("\"ok\":true") ? 0 : 1;
        }
        catch (Exception error)
        {
            File.WriteAllText(Path.Combine(Program.TestDirectory, "result.json"), "{\"ok\":false,\"errorType\":\"" + error.GetType().Name + "\"}");
            Environment.ExitCode = 1;
        }
        Close();
    }
}

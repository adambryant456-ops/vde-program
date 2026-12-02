using System.Diagnostics;
using System.Reflection;
using System.Text.Json;
using Microsoft.Web.WebView2.Core;
using Microsoft.Web.WebView2.WinForms;

namespace VDEProgram;

// The window. It shows the program page in Microsoft Edge WebView2 (built into
// Windows 10 and 11) and keeps the .exe itself up to date.
//
// Two kinds of updates:
//  1. Course material: the page checks GitHub on every start and downloads new
//     material by itself (same code as the phone app).
//  2. The program: this file checks web/version.json; when "exe" is higher than
//     this build's version, it downloads the new .exe from the Releases page and
//     swaps it in. The new version runs the next time the program is opened.
public class MainForm : Form
{
    const string VersionUrl = "https://raw.githubusercontent.com/adambryant456-ops/vde-program/main/web/version.json";
    const string DefaultExeUrl = "https://github.com/adambryant456-ops/vde-program/releases/download/latest/VDE-Program.exe";
    const string Host = "vde-program.local";

    static readonly int ExeVersion = Assembly.GetExecutingAssembly().GetName().Version?.Major ?? 1;

    readonly WebView2 web = new();
    readonly string dataDir = Path.Combine(
        Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "VDEProgram");

    public MainForm()
    {
        Text = "Vehicle Dynamics & Motorsport Engineering";
        StartPosition = FormStartPosition.CenterScreen;
        Size = new Size(1280, 860);
        MinimumSize = new Size(480, 400);
        try { Icon = Icon.ExtractAssociatedIcon(Environment.ProcessPath ?? Application.ExecutablePath); } catch { }
        web.Dock = DockStyle.Fill;
        Controls.Add(web);
        Load += async (_, _) => await StartAsync();
    }

    async Task StartAsync()
    {
        try
        {
            DeleteOldExe();

            // Put the page in the user's own app-data folder and serve it from a
            // private https address, so saved progress and downloaded updates persist.
            string site = Path.Combine(dataDir, "site");
            Directory.CreateDirectory(site);
            using (Stream res = Assembly.GetExecutingAssembly().GetManifestResourceStream("index.html")!)
            using (FileStream f = File.Create(Path.Combine(site, "index.html")))
                res.CopyTo(f);

            var env = await CoreWebView2Environment.CreateAsync(null, Path.Combine(dataDir, "WebView2"));
            await web.EnsureCoreWebView2Async(env);
            CoreWebView2 core = web.CoreWebView2;

            core.Settings.UserAgent += " VDEDesktop/" + ExeVersion;
            core.Settings.AreDevToolsEnabled = false;
            core.SetVirtualHostNameToFolderMapping(Host, site, CoreWebView2HostResourceAccessKind.Allow);

            // Links to other websites (sources, downloads) open in the normal browser.
            core.NewWindowRequested += (_, e) => { e.Handled = true; OpenInBrowser(e.Uri); };
            core.NavigationStarting += (_, e) =>
            {
                bool isWeb = e.Uri.StartsWith("http://") || e.Uri.StartsWith("https://");
                if (isWeb && !e.Uri.StartsWith("https://" + Host + "/"))
                {
                    e.Cancel = true;
                    OpenInBrowser(e.Uri);
                }
            };

            core.Navigate("https://" + Host + "/index.html");
            _ = UpdateExeAsync();
        }
        catch (WebView2RuntimeNotFoundException)
        {
            MessageBox.Show(this,
                "This program needs the Microsoft Edge WebView2 Runtime. It comes with Windows 10 and 11 " +
                "but is missing on this PC.\n\nClick OK to open the download page, install the " +
                "\"Evergreen Bootstrapper\", then open the program again.",
                "VDE Program", MessageBoxButtons.OK, MessageBoxIcon.Information);
            OpenInBrowser("https://developer.microsoft.com/microsoft-edge/webview2/");
            Close();
        }
        catch (Exception ex)
        {
            MessageBox.Show(this, "The program could not start:\n\n" + ex.Message, "VDE Program",
                MessageBoxButtons.OK, MessageBoxIcon.Error);
        }
    }

    async Task UpdateExeAsync()
    {
        string exe = Environment.ProcessPath ?? Application.ExecutablePath;
        string url = DefaultExeUrl;
        int latest;
        using var http = new HttpClient { Timeout = TimeSpan.FromMinutes(10) };
        http.DefaultRequestHeaders.UserAgent.ParseAdd("VDEProgram/" + ExeVersion);

        try
        {
            string json = await http.GetStringAsync(VersionUrl + "?t=" + DateTime.UtcNow.Ticks);
            using JsonDocument doc = JsonDocument.Parse(json);
            if (!doc.RootElement.TryGetProperty("exe", out JsonElement ev)) return;
            latest = ev.GetInt32();
            if (latest <= ExeVersion) return;
            if (doc.RootElement.TryGetProperty("exe_url", out JsonElement u) && u.GetString() is string s) url = s;
        }
        catch { return; }   // offline, or the repository is private: try again next start

        string tmp = exe + ".new";
        try
        {
            byte[] bytes = await http.GetByteArrayAsync(url);
            // Must be a Windows program (starts with "MZ") of a reasonable size.
            if (bytes.Length < 1_000_000 || bytes[0] != 'M' || bytes[1] != 'Z') return;
            await File.WriteAllBytesAsync(tmp, bytes);

            // Right after a release the Releases page can still hold the previous
            // build for a few minutes. Only install a file that really is newer.
            int got = FileVersionInfo.GetVersionInfo(tmp).FileMajorPart;
            if (got <= ExeVersion) { File.Delete(tmp); return; }

            // Windows lets a running .exe be renamed but not overwritten.
            string old = exe + ".old";
            if (File.Exists(old)) File.Delete(old);
            File.Move(exe, old);
            File.Move(tmp, exe);
            Notify($"<b>Program updated to version {got}.</b> Close the program and open it again to use it.");
        }
        catch
        {
            try { if (File.Exists(tmp)) File.Delete(tmp); } catch { }
            // Usually the folder is read-only (for example Program Files).
            Notify($"<b>A new version of the program is available</b> but could not be installed in this folder. " +
                   $"<a href=\"{url}\">Download it</a> and put it somewhere you can write to, such as Documents.");
        }
    }

    void Notify(string html)
    {
        try
        {
            web.CoreWebView2?.ExecuteScriptAsync(
                "window.VDE_notify && window.VDE_notify(" + JsonSerializer.Serialize(html) + ")");
        }
        catch { }
    }

    void DeleteOldExe()
    {
        try
        {
            string old = (Environment.ProcessPath ?? Application.ExecutablePath) + ".old";
            if (File.Exists(old)) File.Delete(old);
        }
        catch { }
    }

    static void OpenInBrowser(string url)
    {
        try { Process.Start(new ProcessStartInfo(url) { UseShellExecute = true }); } catch { }
    }
}

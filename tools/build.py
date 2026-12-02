"""Build the VDE Program.

python3 build.py <content dir> <output html> [web dir]

The HTML is a small loader plus an embedded content bundle. On every start it
uses the newest bundle it has (embedded, or a newer one saved from a previous
update check), then checks GitHub for a newer one. The web dir receives
bundle.json and version.json for the repo, which is where updates come from.
"""
import json, re, sys, time, pathlib, markdown

SHELL = 1          # bump only if the loader itself changes in a way old shells can't run
APK = 3            # Android app versionCode that ships with this build
EXE = 1            # Windows program version (major part of <Version> in desktop/VDEProgram.csproj)
REPO_RAW = "https://raw.githubusercontent.com/adambryant456-ops/vde-program/main/web"
APK_URL = "https://github.com/adambryant456-ops/vde-program/releases/download/latest/VDE-Program.apk"
EXE_URL = "https://github.com/adambryant456-ops/vde-program/releases/download/latest/VDE-Program.exe"
HTML_URL = "https://github.com/adambryant456-ops/vde-program/raw/main/web/VDE_Program.html"

src = pathlib.Path(sys.argv[1]); out = pathlib.Path(sys.argv[2])
web = pathlib.Path(sys.argv[3]) if len(sys.argv) > 3 else None

def sections(name):
    html = markdown.markdown((src / f"{name}.md").read_text(), extensions=["tables", "sane_lists"])
    html = re.sub(r"<p>\[\[w:(\w+)\]\]</p>", r'<div class="widget" data-w="\1"></div>', html)
    html = re.sub(r"<table>", r'<div class="tblwrap"><table>', html).replace("</table>", "</table></div>")
    parts = re.split(r"<h2>(.*?)</h2>", html)
    return [{"title": parts[i], "html": parts[i + 1].strip()} for i in range(1, len(parts), 2)]

pages = {n: sections(n) for n in ["home", "grad", "s1", "labs", "g101", "g102", "g103", "g104", "g105"]}
widgets_used = set(w for v in pages.values() for s in v for w in re.findall(r"data-w=\"(\w+)\"", s["html"]))
wjs = (src / "widgets.js").read_text() + "\n" + (src / "sims.js").read_text() + "\n" + (src / "labfigs.js").read_text()
missing = [w for w in widgets_used if f"W.{w} =" not in wjs]
if missing: sys.exit(f"missing widgets: {missing}")

version = int(time.strftime("%Y%m%d%H%M", time.gmtime()))
code = "\n".join([
    f"const PAGES = {json.dumps(pages)};",
    (src / "data.js").read_text(),
    (src / "quiz_extra.js").read_text(),
    wjs,
    (src / "app.js").read_text(),
])
bundle = {"version": version, "shell": SHELL, "css": (src / "style.css").read_text(), "js": code}
bundle_json = json.dumps(bundle)

LOADER = r"""
(function () {
  var SHELL = %(shell)d, RAW = '%(raw)s', APK_URL = '%(apk_url)s', EXE_URL = '%(exe_url)s', HTML_URL = '%(html_url)s', KEY = 'vde-bundle';
  var B = JSON.parse(document.getElementById('bundle').textContent);
  try {
    var c = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (c && c.version > B.version && (c.shell || 1) <= SHELL && c.js && c.css) B = c;
    else if (c && c.version <= B.version) localStorage.removeItem(KEY);
  } catch (e) {}
  window.VDE_VERSION = B.version;
  var m = navigator.userAgent.match(/VDEApp\/(\d+)/);
  window.VDE_APK = m ? +m[1] : (/VDEApp/.test(navigator.userAgent) ? 1 : 0);
  var md = navigator.userAgent.match(/VDEDesktop\/(\d+)/);
  window.VDE_EXE = md ? +md[1] : 0;
  var GET_URL = window.VDE_APK ? APK_URL : (window.VDE_EXE ? EXE_URL : HTML_URL);
  document.getElementById('appstyle').textContent = B.css;
  var s = document.createElement('script'); s.textContent = B.js; document.body.appendChild(s);

  function banner(html, cls) {
    var id = cls === 'apk' ? 'updbar-apk' : 'updbar', old = document.getElementById(id); if (old) old.remove();
    var d = document.createElement('div'); d.id = id; d.className = 'updbar ' + (cls || '');
    d.innerHTML = html + '<button class="x" title="Hide">✕</button>';
    document.body.appendChild(d);
    d.querySelector('.x').onclick = function () { d.remove(); };
    return d;
  }
  function msg(t) { var e = document.getElementById('updmsg'); if (e) e.textContent = t; }
  function get(url) { return fetch(url + '?t=' + Date.now(), {cache: 'no-store'}).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }); }

  // The Windows program calls this to show its own messages (program updates).
  window.VDE_notify = function (html) { banner(html, 'ok'); };

  window.VDE_checkUpdate = function (manual) {
    if (!window.fetch) return;
    get(RAW + '/version.json').then(function (v) {
      var news = false;
      if (window.VDE_APK && v.apk > window.VDE_APK) {
        news = true;
        banner('<b>New app version available.</b> Download and install it once to keep getting updates. <a href="' + APK_URL + '">Download the app</a>', 'apk');
        msg('A new app version is available. Tap Download the app in the bar near the top of the screen.');
      }
      if (v.version > window.VDE_VERSION && (v.shell || 1) <= SHELL) {
        news = true;
        msg('Downloading new material...');
        return get(RAW + '/bundle.json').then(function (nb) {
          if (!(nb.version > window.VDE_VERSION && nb.js && nb.css)) throw new Error('bad bundle');
          var saved = false;
          try { localStorage.setItem(KEY, JSON.stringify(nb)); saved = true; } catch (e) {}
          if (saved) {
            var d = banner('<b>Update downloaded.</b> New course material is ready. <button class="go">Reload now</button>', 'ok');
            d.querySelector('.go').onclick = function () { location.reload(); };
            msg('Update downloaded. Reload to use it.');
          } else {
            banner('<b>New material is available</b> but could not be saved here. <a href="' + GET_URL + '">Download the latest program</a>', 'apk');
            msg('Could not save the update.');
          }
        });
      } else if (v.shell > SHELL) {
        banner('<b>A new version of the program is available.</b> <a href="' + GET_URL + '">Download it</a>', 'apk');
        news = true;
      }
      if (!news) msg('You have the latest version (' + window.VDE_VERSION + ').');
    }).catch(function () { msg(manual ? 'Could not reach the update server. Check your internet connection.' : ''); });
  };
  window.addEventListener('load', function () { setTimeout(function () { window.VDE_checkUpdate(false); }, 1500); });
})();
""" % {"shell": SHELL, "raw": REPO_RAW, "apk_url": APK_URL, "html_url": HTML_URL, "exe_url": EXE_URL}

# JSON inside <script type="application/json">: only "</" needs escaping
embedded = bundle_json.replace("</", "<\\/")
page = f"""<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Vehicle Dynamics &amp; Motorsport Engineering: Full Program</title>
<style id="appstyle"></style></head>
<body><header><button id="menubtn">☰ Menu</button><span class="brand"><span class="long">Vehicle Dynamics &amp; Motorsport Engineering</span><span class="short">VDE Program</span></span><button id="printbtn">Print page</button><button id="themebtn">◐ Theme</button></header>
<div class="layout"><nav id="nav"></nav><main id="main"></main></div>
<script type="application/json" id="bundle">{embedded}</script>
<script>{LOADER}</script></body></html>"""
out.write_text(page)

if web:
    web.mkdir(parents=True, exist_ok=True)
    (web / "bundle.json").write_text(bundle_json)
    (web / "version.json").write_text(json.dumps({"version": version, "shell": SHELL, "apk": APK, "apk_url": APK_URL, "exe": EXE, "exe_url": EXE_URL}))
    (web / "VDE_Program.html").write_text(page)

nq = {}
print("ok", out, len(page), "bytes; version", version, ";", sum(len(v) for v in pages.values()), "sections; widgets:", sorted(widgets_used))

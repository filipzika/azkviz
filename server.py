"""
Hexkvíz – lokální server.

Obsluhuje hru na http://localhost:8765 a spravuje otázky ve složce otazky/:
každé téma je jeden soubor .json. Po každé změně otázek server změnu
commitne a pošle na GitHub (git push), pokud je složka git repozitář.

Spuštění: dvojklik na spustit.bat, nebo  python server.py
"""
import json
import os
import re
import subprocess
import sys
import threading
import time
import webbrowser
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import unquote, urlparse

PORT = 8765
ROOT = os.path.dirname(os.path.abspath(__file__))
QDIR = os.path.join(ROOT, "otazky")
NAME_RE = re.compile(r"^[a-z0-9][a-z0-9-]{0,80}\.json$")
SYNC_DELAY = 5  # s – změny během této doby se spojí do jednoho commitu
MANIFEST = "seznam.json"  # seznam souborů s otázkami pro GitHub Pages


# ---------------------------------------------------------- git
class GitSync:
    def __init__(self):
        self.lock = threading.Lock()
        self.changed = set()
        self.timer = None
        self.state = {"stav": "ok", "zprava": "Bez změn.", "cas": None}
        self.enabled = os.path.isdir(os.path.join(ROOT, ".git"))
        if not self.enabled:
            self.state = {"stav": "off", "zprava": "Složka není git repozitář – otázky se ukládají jen do souborů.", "cas": None}

    def touch(self, name):
        if not self.enabled:
            return
        with self.lock:
            self.changed.add(name)
            self.state = {"stav": "ceka", "zprava": "Čeká na odeslání na GitHub…", "cas": None}
            if self.timer:
                self.timer.cancel()
            self.timer = threading.Timer(SYNC_DELAY, self.run)
            self.timer.daemon = True
            self.timer.start()

    def git(self, *args):
        return subprocess.run(["git", *args], cwd=ROOT, capture_output=True, text=True, encoding="utf-8", errors="replace")

    def run(self):
        with self.lock:
            names, self.changed = sorted(self.changed), set()
        try:
            self.git("add", "-A", "--", "otazky")
            if self.git("diff", "--cached", "--quiet", "--", "otazky").returncode == 0:
                self.set("ok", "Na GitHubu je aktuální verze.")
                return
            names = [n for n in names if n != MANIFEST]
            msg = "Otázky: " + ", ".join(n[:-5] for n in names) if names else "Otázky: seznam souborů"
            r = self.git("commit", "-m", msg, "--", "otazky")
            if r.returncode != 0:
                self.set("chyba", "Commit selhal: " + (r.stderr or r.stdout).strip()[:300])
                return
            self.set("ceka", "Uloženo do gitu, odesílám na GitHub…")
            r = self.git("push")
            if r.returncode != 0:
                # na GitHubu mezitím přibyly změny (třeba nahrané přes web) → stáhnout a zkusit znovu
                self.git("pull", "--rebase", "--autostash")
                r = self.git("push")
            if r.returncode != 0:
                self.set("chyba", "Uloženo jen lokálně, push na GitHub selhal: " + r.stderr.strip()[:300])
            else:
                self.set("ok", "Uloženo na GitHub.")
        except FileNotFoundError:
            self.set("chyba", "Git není nainstalovaný – otázky jsou uložené jen v souborech.")

    def set(self, stav, zprava):
        self.state = {"stav": stav, "zprava": zprava, "cas": time.strftime("%H:%M:%S")}
        print(f"[git] {zprava}")


SYNC = GitSync()


def question_files():
    if not os.path.isdir(QDIR):
        return []
    return sorted(n for n in os.listdir(QDIR) if NAME_RE.match(n) and n != MANIFEST)


def write_manifest():
    """otazky/seznam.json – seznam souborů pro statický web (GitHub Pages). Vrací True, když se změnil."""
    os.makedirs(QDIR, exist_ok=True)
    path = os.path.join(QDIR, MANIFEST)
    text = json.dumps(question_files(), ensure_ascii=False, indent=2) + "\n"
    try:
        with open(path, encoding="utf-8") as f:
            if f.read() == text:
                return False
    except OSError:
        pass
    with open(path, "w", encoding="utf-8", newline="\n") as f:
        f.write(text)
    return True


# ---------------------------------------------------------- HTTP
class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *a, **kw):
        super().__init__(*a, directory=ROOT, **kw)

    def log_message(self, fmt, *args):  # jen API, ne každý soubor
        if "/api/" in self.path:
            sys.stderr.write("%s\n" % (fmt % args))

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def send_json(self, data, code=200):
        body = json.dumps(data, ensure_ascii=False).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def file_name(self):
        name = unquote(urlparse(self.path).path[len("/api/otazky/"):])
        return name if NAME_RE.match(name) and name != MANIFEST else None

    def do_GET(self):
        path = urlparse(self.path).path
        if path == "/api/otazky":
            out = []
            for name in question_files():
                try:
                    with open(os.path.join(QDIR, name), encoding="utf-8") as f:
                        out.append({"soubor": name, "data": json.load(f)})
                except (OSError, ValueError) as e:
                    out.append({"soubor": name, "chyba": str(e)})
            return self.send_json({"soubory": out, "git": SYNC.state})
        if path == "/api/stav":
            return self.send_json({"git": SYNC.state})
        return super().do_GET()

    def do_PUT(self):
        name = self.file_name()
        if not name:
            return self.send_json({"chyba": "Neplatný název souboru."}, 400)
        try:
            data = json.loads(self.rfile.read(int(self.headers.get("Content-Length", 0))).decode("utf-8"))
            if not isinstance(data, dict) or not isinstance(data.get("questions"), list):
                raise ValueError("Chybí seznam otázek.")
        except ValueError as e:
            return self.send_json({"chyba": str(e)}, 400)
        os.makedirs(QDIR, exist_ok=True)
        tmp = os.path.join(QDIR, name + ".tmp")
        with open(tmp, "w", encoding="utf-8", newline="\n") as f:
            json.dump(data, f, ensure_ascii=False, indent=2)
            f.write("\n")
        os.replace(tmp, os.path.join(QDIR, name))
        write_manifest()
        SYNC.touch(name)
        self.send_json({"ok": True, "git": SYNC.state})

    def do_DELETE(self):
        name = self.file_name()
        if not name:
            return self.send_json({"chyba": "Neplatný název souboru."}, 400)
        path = os.path.join(QDIR, name)
        if os.path.exists(path):
            os.remove(path)
            write_manifest()
            SYNC.touch(name)
        self.send_json({"ok": True, "git": SYNC.state})


def main():
    no_browser = "--bez-prohlizece" in sys.argv
    try:
        srv = ThreadingHTTPServer(("127.0.0.1", PORT), Handler)
    except OSError:
        print(f"Port {PORT} je obsazený – server už nejspíš běží. Otevírám hru…")
        if not no_browser:
            webbrowser.open(f"http://localhost:{PORT}/")
        return
    if SYNC.enabled:  # stáhnout otázky přidané jinde (jiný počítač, nahrání přes web)
        try:
            r = SYNC.git("pull", "--ff-only")
            print("[git] " + ("Otázky staženy z GitHubu." if r.returncode == 0 else "Stažení z GitHubu se nepovedlo, pokračuji s lokální verzí."))
        except FileNotFoundError:
            pass
    if write_manifest():
        SYNC.touch(MANIFEST)
    print(f"Hexkvíz běží na http://localhost:{PORT}/  (ukončení: Ctrl+C nebo zavřít okno)")
    if not no_browser:
        webbrowser.open(f"http://localhost:{PORT}/")
    try:
        srv.serve_forever()
    except KeyboardInterrupt:
        pass


if __name__ == "__main__":
    main()

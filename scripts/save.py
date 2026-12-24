"""Saves the work to GitHub. Run from anywhere:

    python scripts/save.py "what was done"   copy Claude's memory into notes/memory, commit everything, push
    python scripts/save.py --restore         on a new PC: copy notes/memory into Claude's memory folder (never overwrites)
"""
import re, shutil, subprocess, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
NOTES = ROOT / "notes" / "memory"
MEMORY = Path.home() / ".claude" / "projects" / re.sub(r"[^A-Za-z0-9]", "-", str(ROOT)) / "memory"  # Claude Code's folder for this project
SECRET = re.compile(rb"sk_[A-Za-z0-9]{24,}|sk-[A-Za-z0-9_-]{24,}|gh[pousr]_[A-Za-z0-9]{30,}|github_pat_\w{30,}|AIza[\w-]{35}|-----BEGIN [A-Z ]*PRIVATE KEY|[\w.+-]+@gmail\.com")
TEXT = {".md", ".txt", ".json", ".py", ".mjs", ".cjs", ".js", ".ts", ".tsx", ".html", ".csv", ".sh", ".bak", ".yml"}
sys.stdout.reconfigure(encoding="utf-8")

def git(*a, **k):
    return subprocess.run(["git", "-C", str(ROOT), "-c", "core.quotepath=off", *a], check=True, **k)

def restore():
    MEMORY.mkdir(parents=True, exist_ok=True)
    for f in NOTES.glob("*.md"):
        if (MEMORY / f.name).exists(): print("kept", f.name)
        else: shutil.copy2(f, MEMORY / f.name); print("restored", f.name)

def sync():
    if not MEMORY.exists(): return print("no Claude memory on this PC yet; run: python scripts/save.py --restore")
    NOTES.mkdir(parents=True, exist_ok=True)
    missing = [f.name for f in NOTES.glob("*.md") if not (MEMORY / f.name).exists()]
    if missing: sys.exit(f"Memory on this PC lacks {missing}. New PC: run --restore first. If a note was removed on purpose, delete it from notes/memory too.")
    for f in MEMORY.glob("*.md"): shutil.copy2(f, NOTES / f.name)

def check():
    names = git("diff", "--cached", "--name-only", "--diff-filter=d", "-z", capture_output=True).stdout.decode().split("\0")[:-1]
    bad = []
    for n in names:
        p = ROOT / n
        if p.suffix.lower() in TEXT and SECRET.search(p.read_bytes()): bad.append(f"secret or email: {n}")
        if p.suffix.lower() not in {".mp4", ".wav"} and p.stat().st_size > 95e6: bad.append(f"too big for GitHub: {n}")
    if bad: git("reset", "-q"); sys.exit("NOT SAVED\n" + "\n".join(bad))
    return names

if __name__ == "__main__":
    if sys.argv[1:] == ["--restore"]: restore(); sys.exit()
    if len(sys.argv) != 2: sys.exit(__doc__)
    sync(); git("add", "-A"); names = check()
    if names or subprocess.run(["git", "-C", str(ROOT), "diff", "--cached", "--quiet"]).returncode:
        git("commit", "-q", "-m", sys.argv[1] + "\n\nCo-Authored-By: Claude <noreply@anthropic.com>")
    git("push", "-u", "origin", "main")
    print("saved:", git("log", "-1", "--format=%h %s", capture_output=True).stdout.decode())

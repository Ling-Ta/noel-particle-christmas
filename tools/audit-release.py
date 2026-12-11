"""Audit tracked release files without printing matched private information."""
from pathlib import Path
import hashlib
import os
import re
import subprocess
import sys

root = Path(__file__).resolve().parents[1]
listed = subprocess.run(["git", "ls-files", "-z"], cwd=root, capture_output=True, check=True).stdout
files = [root / name.decode("utf-8") for name in listed.split(b"\0") if name]
if not files:
    raise SystemExit("Stage the intended release files before auditing.")

private_values = {str(Path.home()), str(Path.home()).replace("\\", "/")}
for value in (Path.home().name, os.environ.get("USERNAME", "")):
    if len(value) > 3 and value.lower() not in {"runner", "admin", "administrator", "user"}:
        private_values.add(value)
markers = [value.lower().encode(encoding) for value in private_values for encoding in ("utf-8", "utf-16le")]
secrets = re.compile(rb"github_pat_[A-Za-z0-9_]{25,}|gh[pousr]_[A-Za-z0-9]{25,}|AKIA[A-Z0-9]{16}|-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----")
local_paths = re.compile(rb"[A-Za-z]:[\\/]Users[\\/][^\x00\r\n ]+|/" rb"home/[^/\x00\r\n ]+/")
failures = []
for file in files:
    rel = file.relative_to(root).as_posix()
    data = file.read_bytes()
    if any(marker in data.lower() for marker in markers):
        failures.append((rel, "local identity/path marker"))
    if secrets.search(data):
        failures.append((rel, "credential-like value"))
    if local_paths.search(data):
        failures.append((rel, "absolute user-directory path"))
    if any(part in {".build", "__pycache__", "node_modules", ".vs"} for part in file.parts) or file.suffix in {".pdb", ".log"}:
        failures.append((rel, "development artifact"))

for name in ("README.md", "README.zh-CN.md"):
    text = (root / name).read_text(encoding="utf-8")
    for target in re.findall(r"\]\(([^)]+)\)", text):
        if "://" not in target and not target.startswith("#") and not (root / target.split("#")[0]).exists():
            failures.append((name, "missing relative link target"))

exe = root / "portable/Noel-Particle-Christmas.exe"
expected = (root / "portable/SHA256SUMS.txt").read_text().split()[0]
if hashlib.sha256(exe.read_bytes()).hexdigest() != expected:
    failures.append(("portable/Noel-Particle-Christmas.exe", "checksum mismatch"))

if failures:
    for name, reason in failures:
        print(f"FAIL {name}: {reason}")
    sys.exit(1)
print(f"PASS: {len(files)} tracked files; privacy markers, secrets, local paths, link targets and EXE checksum checked.")

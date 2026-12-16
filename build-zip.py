"""Build a local snapshot. Use the matching release tag for a published archive."""
from pathlib import Path
import hashlib
import sys
import zipfile

root = Path(__file__).resolve().parent
names = ["SKILL.md", "agents/openai.yaml", "LICENSE", "START.md", "CHAT.md", "AUDIT.md", "CONNECT.md", "preview.mjs"]
names.extend("scripts/" + filename for filename in (
    "audit.mjs", "catalog.json", "chat.mjs", "connect.mjs", "discovery.mjs",
    "manual-references.mjs", "online.mjs", "packages.mjs", "plan.mjs", "relay.mjs",
    "sources.lock.json", "verify.mjs",
))
args = sys.argv[1:]
installer = args[:1] == ["--installer"]
if installer:
    args = args[1:]
    names.extend(["check-install.mjs", "install-project.mjs", "INSTALL.md"])
if len(args) > 1 or any(a.startswith("-") for a in args):
    raise SystemExit("Usage: python build-zip.py [--installer] [output.zip]")
out = Path(args[0] if args else ("skill-relay-install.zip" if installer else "skill-relay-main.zip"))
with zipfile.ZipFile(out, "x") as archive:
    for name in sorted(names):
        source = root / name
        if source.is_symlink() or root not in source.resolve().parents:
            raise ValueError(name)
        info = zipfile.ZipInfo(name, (2026, 12, 16, 0, 0, 0))
        info.create_system = 3
        info.external_attr = 0o100644 << 16
        archive.writestr(info, source.read_bytes().replace(b"\r\n", b"\n"),
                         compress_type=zipfile.ZIP_DEFLATED, compresslevel=9)
with zipfile.ZipFile(out) as archive:
    assert not archive.testzip()
    assert sorted(archive.namelist()) == sorted(names)
print(out.name, out.stat().st_size, hashlib.sha256(out.read_bytes()).hexdigest())

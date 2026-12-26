"""Check the published skill inventory and frontmatter release consistency."""
import re
from pathlib import Path

root = Path(__file__).resolve().parents[1] / "skills"
expected = {"brik64", "brik64-code", "brik64-engineering", "brik64-finance", "brik64-science"}
paths = sorted(root.glob("*/SKILL.md"))
missing = expected - {p.parent.name for p in paths}
if missing:
    raise SystemExit(f"Missing skill files: {', '.join(sorted(missing))}")
versions = set()
for p in paths:
    front = re.match(r"\A---\n(.+?)\n---\n", p.read_text(encoding="utf-8"), re.S)
    if not front:
        raise SystemExit(f"{p.parent.name}: missing frontmatter")
    for field in ("name", "version", "description"):
        matches = re.findall(rf"^{field}:[ \t]*(\S[^\n]*)$", front[1], re.M)
        if len(matches) != 1:
            raise SystemExit(f"{p.parent.name}: expected one nonempty {field}")
        value = matches[0].strip()
        if field == "name" and value != p.parent.name:
            raise SystemExit(f"{p.parent.name}: name does not match directory")
        if field == "version":
            if not re.fullmatch(r"\d+\.\d+\.\d+(?:[-+][\w.-]+)?", value):
                raise SystemExit(f"{p.parent.name}: invalid version")
            versions.add(value)
if len(versions) != 1:
    raise SystemExit("Skill versions disagree")
print(f"{len(paths)} skill files share version {versions.pop()}")

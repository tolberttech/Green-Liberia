"""Fails if a page links to a file or an #anchor that does not exist."""
import re
import sys
from pathlib import Path
from urllib.parse import unquote, urlsplit

root = Path(sys.argv[1])
pages = {p.name: p.read_text(encoding="utf-8") for p in root.glob("*.html")}
ids = {n: set(re.findall(r'\bid="([^"]+)"', t)) for n, t in pages.items()}
bad = []

for name, text in pages.items():
    refs = re.findall(r'\b(?:href|src|data-full)="([^"]+)"', text)
    for group in re.findall(r'srcset="([^"]+)"', text):
        refs += [part.split()[0] for part in group.split(",")]
    for ref in refs:
        url = urlsplit(ref.replace("&amp;", "&"))
        if url.scheme or url.netloc:
            continue
        target = unquote(url.path).removeprefix("/Green-Liberia/") or name
        if not (root / target).is_file():
            bad.append(f"{name}: missing file {ref}")
        elif url.fragment and url.fragment not in ids.get(target, set()):
            bad.append(f"{name}: missing anchor {ref}")

for script in root.glob("*.js"):
    for ref in re.findall(r"'([\w-]+\.html[^']*)'", script.read_text(encoding="utf-8")):
        url = urlsplit(ref)
        if url.path not in pages or (url.fragment and url.fragment not in ids[url.path]):
            bad.append(f"{script.name}: broken target {ref}")

print("\n".join(bad) or f"{len(pages)} pages checked, no broken links")
sys.exit(bool(bad))

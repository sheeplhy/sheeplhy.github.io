"""Check built local links, images and fragment targets without network requests."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit, unquote
import sys

root = Path(sys.argv[1] if len(sys.argv) > 1 else "_site").resolve()
class Document(HTMLParser):
    def __init__(self):
        super().__init__()
        self.links = []
        self.ids = set()
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if "id" in attrs:
            self.ids.add(attrs["id"])
        for attr in ("href", "src"):
            if attrs.get(attr):
                self.links.append(attrs[attr])

docs = {}
for file in root.rglob("*.html"):
    parser = Document()
    parser.feed(file.read_text(encoding="utf-8"))
    docs[file] = parser
errors = []
checked = 0
for file, doc in docs.items():
    for value in doc.links:
        url = urlsplit(value)
        if url.scheme or url.netloc or not url.path and not url.fragment:
            continue
        target = (root / unquote(url.path).lstrip("/") if url.path.startswith("/")
                  else file.parent / unquote(url.path)).resolve()
        if not target.is_relative_to(root):
            errors.append(f"{file.relative_to(root)}: outside build root: {value}")
            continue
        if target.is_dir():
            target /= "index.html"
        if not target.exists():
            errors.append(f"{file.relative_to(root)}: missing {value}")
        elif url.fragment and target in docs and unquote(url.fragment) not in docs[target].ids:
            errors.append(f"{file.relative_to(root)}: missing fragment {value}")
        checked += 1
if errors:
    print("\n".join(errors))
    sys.exit(1)
print(f"Checked {len(docs)} HTML pages and {checked} local references.")

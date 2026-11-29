"""Local preview server for the Keystone website.

Serves the site like Hostinger does (folders, /404.html for missing pages) and
answers form posts to /api/contact.php with the same checks as the real PHP
script, WITHOUT sending email. Submissions are only printed in this console.

Run from the project folder:  python scripts/dev-server.py
"""
import json
from email import policy
from email.parser import BytesParser
from urllib.parse import parse_qs
import os
import re
import time
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PORT = 5500
EMAIL_RE = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")
PHONE_RE = re.compile(r"^[0-9+\s-]{10,15}$")


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)

    def send_json(self, status, body):
        data = json.dumps(body).encode()
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def do_POST(self):
        if self.path.split("?")[0] != "/api/contact.php":
            return self.send_json(404, {"ok": False, "error": "Not found"})
        form = self.read_form()
        get = lambda k: (form.get(k, [""])[0] or "").strip()
        if get("website"):
            return self.send_json(200, {"ok": True})
        try:
            shown = int(get("_ts") or 0)
        except ValueError:
            shown = 0
        if shown <= 0 or time.time() - shown < 3:
            return self.send_json(400, {"ok": False, "error": "Please try submitting the form again."})
        errors = []
        if len(get("name")) < 2:
            errors.append("name")
        if not PHONE_RE.match(get("phone")):
            errors.append("phone")
        if not EMAIL_RE.match(get("email")):
            errors.append("email")
        if errors:
            return self.send_json(422, {"ok": False, "error": "Please check your name, phone number and email.", "fields": errors})
        fields = {k: v if k == "mp[]" else v[0] for k, v in form.items()}
        print("\n[dev] form received (no email sent):", json.dumps(fields, ensure_ascii=False, indent=2), flush=True)
        return self.send_json(200, {"ok": True})

    def read_form(self):
        """Parse multipart/form-data or urlencoded body into {name: [values]}."""
        length = int(self.headers.get("Content-Length") or 0)
        body = self.rfile.read(length)
        ctype = self.headers.get("Content-Type", "")
        if ctype.startswith("multipart/form-data"):
            msg = BytesParser(policy=policy.default).parsebytes(
                f"Content-Type: {ctype}\r\n\r\n".encode() + body
            )
            out = {}
            for part in msg.iter_parts():
                name = part.get_param("name", header="content-disposition")
                if name:
                    out.setdefault(name, []).append(part.get_content().strip() if isinstance(part.get_content(), str) else "")
            return out
        return parse_qs(body.decode(), keep_blank_values=True)

    def send_error(self, code, message=None, explain=None):
        # Serve the site's 404 page like Hostinger's ErrorDocument does
        if code == 404 and os.path.exists(os.path.join(ROOT, "404.html")):
            with open(os.path.join(ROOT, "404.html"), "rb") as f:
                data = f.read()
            self.send_response(404)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.send_header("Content-Length", str(len(data)))
            self.end_headers()
            self.wfile.write(data)
            return
        super().send_error(code, message, explain)


if __name__ == "__main__":
    print(f"Keystone preview on http://localhost:{PORT}  (forms are simulated, no email is sent)")
    ThreadingHTTPServer(("", PORT), Handler).serve_forever()

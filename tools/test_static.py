"""Test the archive as a static site with a subpath. Never use the project dist server."""
import subprocess, tempfile, threading, socketserver, json, hashlib
from pathlib import Path
from zipfile import ZipFile
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from functools import partial

root=Path(__file__).resolve().parents[1]
archive=json.loads((root/'qa/archive-static.json').read_text())
file=root/'交付'/archive['filename']
with file.open('rb') as f:
    assert hashlib.file_digest(f,'sha256').hexdigest()==archive['sha256']
class Site(SimpleHTTPRequestHandler):
    def log_message(self,*args):
        pass
    def list_directory(self,path):
        self.send_error(404)
        return None
class Host(ThreadingHTTPServer):
    def server_bind(self):
        socketserver.TCPServer.server_bind(self)
        self.server_name,self.server_port=self.server_address[:2]
    request_queue_size=64

with tempfile.TemporaryDirectory(prefix='hs-site-check-') as staging:
    target=Path(staging)/'school'
    with ZipFile(file) as z:
        assert all(not k.startswith('/') and '..' not in Path(k).parts for k in z.namelist())
        z.extractall(target)
    assert (target/'index.html').is_file()
    with Host(('127.0.0.1',0),partial(Site,directory=staging)) as http:
        url='http://127.0.0.1:%s/school/'%http.server_port
        threading.Thread(target=http.serve_forever,daemon=True).start()
        try:
            subprocess.run(['node','tools/portable-check.mjs',url,archive['sha256']],cwd=root,timeout=110,check=True)
        finally:
            http.shutdown()

"""Local-only HTTP entry. The local voice directory is never part of dist/."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import socketserver, argparse, webbrowser, urllib.request, re, io, json
from urllib.parse import unquote,urlsplit
root=Path(__file__).resolve().parents[1]
web=root/'dist'
voice=root/'local-voice'
def start():
    parser=argparse.ArgumentParser()
    parser.add_argument('--open',action='store_true')
    parser.add_argument('--portable',action='store_true')
    opts=parser.parse_args()
    if not (web/'index.html').is_file():raise SystemExit('缺少 dist/index.html，请先构建。')
    host='127.0.0.1'
    port=5200 if opts.portable else 5199
    url=f'http://{host}:{port}/'
    include_voice=not opts.portable and (voice/'uk').is_dir()
    class Site(SimpleHTTPRequestHandler):
        def log_message(self,*args):pass
        def list_directory(self,path):self.send_error(404);return None
        def translate_path(self,path):
            name=unquote(urlsplit(path).path)
            if include_voice and re.fullmatch('/local-voice/(uk|us|ex)/hs[0-9]{4}[.]wav',name):
                return str(root/name[1:])
            return super().translate_path(path)
        def send_head(self):
            if self.headers.get('Host','').split(':')[0] not in (host,'localhost'):
                self.send_error(400);return None
            path=urlsplit(self.path).path
            if path in ('/','/index.html'):
                raw=(web/'index.html').read_bytes()
                if include_voice:raw=raw.replace(b'</head>',b'<meta name="local-voice" content="1"/></head>')
                self.send_response(200)
                self.send_header('Content-Type','text/html; charset=utf-8')
                self.send_header('Cache-Control','no-store')
                self.send_header('Content-Length',str(len(raw)))
                self.end_headers()
                return io.BytesIO(raw)
            return super().send_head()
        def __init__(self,*args,**kw):super().__init__(*args,directory=str(web),**kw)
    class Server(ThreadingHTTPServer):
        request_queue_size=96
        def server_bind(self):
            # Loopback needs no reverse DNS, even on networks with slow resolvers.
            socketserver.TCPServer.server_bind(self)
            self.server_name, self.server_port = self.server_address[:2]
    try:server=Server((host,port),Site)
    except OSError as exc:
        try:
            with urllib.request.build_opener(urllib.request.ProxyHandler({})).open(url+'atlas/index.json',timeout=2) as r:
                existing=json.load(r).get('id')=='haifeng-hs-2025'
        except Exception:existing=False
        if not existing:raise SystemExit(f'无法启动 {url}，请检查端口。{exc}')
        if opts.open:webbrowser.open(url)
        print('本应用已在运行',url);return
    print('海枫高中英语  '+url+'  请保留此窗口，按 Control+C 停止。',flush=True)
    if opts.open:webbrowser.open(url)
    try:server.serve_forever()
    except KeyboardInterrupt:pass
    finally:server.server_close()
if __name__=='__main__':start()

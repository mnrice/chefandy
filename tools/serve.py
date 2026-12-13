#!/usr/bin/env python3
"""Run the game locally for testing:  python3 tools/serve.py   then open http://localhost:8001

Serves the project folder (wherever you run this from) and tells the browser not to keep old
copies of the files, so a normal refresh always shows your latest changes. Ctrl+C stops it.
Pass a different port if 8001 is taken:  python3 tools/serve.py 8002
"""
import http.server, os, sys

PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8001
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


class NoCache(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)

    def end_headers(self):
        self.send_header('Cache-Control', 'no-store')
        super().end_headers()


print('Chef Grandpa Andy is running at http://localhost:%d  (Ctrl+C to stop)' % PORT)
http.server.ThreadingHTTPServer(('', PORT), NoCache).serve_forever()

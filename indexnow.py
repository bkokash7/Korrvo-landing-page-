#!/usr/bin/env python3
"""Tells Bing, Yandex and other IndexNow search engines that the site's pages changed.

Run it after a push, once Cloudflare has finished deploying:
  python3 indexnow.py
"""
import json, re, subprocess

SITE = "https://www.korrvox.com"
KEY = "5be365b17aeed7dc34b179b157fd5c3c"

urls = re.findall(r"<loc>(.*?)</loc>", open("sitemap.xml").read())
body = json.dumps({"host": "www.korrvox.com", "key": KEY, "keyLocation": f"{SITE}/{KEY}.txt",
                   "urlList": urls}).encode()
# curl, not urllib: the python.org Python on this Mac has no root certificates installed.
out = subprocess.run(["curl", "-s", "-w", "%{http_code}", "-H", "Content-Type: application/json; charset=utf-8",
                      "--data-binary", "@-", "https://api.indexnow.org/indexnow"],
                     input=body, capture_output=True, check=True).stdout.decode()
print(out[-3:], "sent", len(urls), "pages to IndexNow (200 or 202 means accepted)")

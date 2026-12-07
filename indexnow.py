#!/usr/bin/env python3
"""Tells Bing, Yandex and other IndexNow search engines that the site's pages changed.

Run it after a push, once Cloudflare has finished deploying:
  python3 indexnow.py
"""
import json, re, urllib.request

SITE = "https://www.korrvox.com"
KEY = "5be365b17aeed7dc34b179b157fd5c3c"

urls = re.findall(r"<loc>(.*?)</loc>", open("sitemap.xml").read())
body = json.dumps({"host": "www.korrvox.com", "key": KEY, "keyLocation": f"{SITE}/{KEY}.txt",
                   "urlList": urls}).encode()
req = urllib.request.Request("https://api.indexnow.org/indexnow", data=body,
                             headers={"Content-Type": "application/json; charset=utf-8"})
with urllib.request.urlopen(req, timeout=30) as r:
    print(r.status, "sent", len(urls), "pages to IndexNow")

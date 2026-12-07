#!/usr/bin/env python3
from pathlib import Path
from html.parser import HTMLParser
import json, re, hashlib, subprocess, sys
from PIL import Image
import xml.etree.ElementTree as ET
ROOT=Path(__file__).resolve().parents[1]
errors=[]; checks=[]
def check(ok,msg):
 checks.append((ok,msg))
 if not ok: errors.append(msg)
class Parser(HTMLParser):
 def __init__(self): super().__init__(); self.ids=[]; self.refs=[]
 def handle_starttag(self,tag,attrs):
  a=dict(attrs)
  if 'id' in a:self.ids.append(a['id'])
  if tag in ('script','link','img'):
   for k in ('src','href'):
    if k in a and not a[k].startswith(('http:','https:','data:','#')): self.refs.append(a[k])
html=(ROOT/'web/index.html').read_text(encoding='utf-8')
p=Parser();p.feed(html)
check(len(p.ids)==len(set(p.ids)), 'HTML IDs must be unique')
for ref in p.refs:
 check((ROOT/'web'/ref).exists(),f'Missing referenced web file: {ref}')
ids=set(p.ids)
js=(ROOT/'web/app.js').read_text(encoding='utf-8')
used=set(re.findall(r"\$\('([^']+)'\)",js))
check(not (used-ids), 'All JS getElementById references exist: '+', '.join(sorted(used-ids-ids)))
check(len(re.findall(r"\{id:'",js))==17, 'Exactly 17 sports are defined')
check('Hamid &amp; Hamed Yarali' in html and 'Hamid & Hamed Yarali' in js or 'Hamid Yarali' in html, 'Creator attribution is present')
manifest=json.loads((ROOT/'web/manifest.webmanifest').read_text())
check(manifest['display']=='standalone','PWA manifest is standalone')
check((ROOT/'web/service-worker.js').exists(),'PWA service worker exists')
# JS syntax
r=subprocess.run(['node','--check',str(ROOT/'web/app.js')],capture_output=True,text=True)
check(r.returncode==0,'JavaScript syntax check')
# Android source and bundled web sync
android_assets=ROOT/'android/app/src/main/assets'
for pth in (ROOT/'web').rglob('*'):
 if pth.is_file():
  q=android_assets/pth.relative_to(ROOT/'web')
  check(q.exists() and hashlib.sha256(pth.read_bytes()).digest()==hashlib.sha256(q.read_bytes()).digest(),f'Android asset sync: {pth.relative_to(ROOT)}')
# XML and Gradle
try: ET.parse(ROOT/'android/app/src/main/AndroidManifest.xml'); xml_ok=True
except Exception: xml_ok=False
check(xml_ok,'AndroidManifest.xml parses')
check((ROOT/'android/app/src/main/java/com/hamidyarali/multisportchampionship3d/MainActivity.java').exists(),'Android MainActivity exists')
check((ROOT/'.github/workflows/android-debug-apk.yml').exists(),'GitHub Actions Android APK workflow exists')
# image dimensions and png integrity
expected={'screenshots/store-home-1600x900.png':(1600,900),'screenshots/store-gameplay-1600x900.png':(1600,900),'screenshots/store-home-900x1600.png':(900,1600),'screenshots/store-career-900x1600.png':(900,1600),'store-assets/feature-graphic-1600x900.png':(1600,900),'store-assets/app-icon-512.png':(512,512),'store-assets/logo-1024.png':(1024,1024)}
for rel,dim in expected.items():
 try:
  im=Image.open(ROOT/rel); im.verify(); im=Image.open(ROOT/rel)
  check(im.size==dim,f'{rel} dimensions {im.size}, expected {dim}')
 except Exception as e: check(False,f'Image check failed for {rel}: {e}')
# project docs
for rel in ['README.md','LICENSE','docs/STORE_LISTING_FA.md','docs/STORE_LISTING_EN.md','docs/ANDROID_BUILD_FA.md','docs/ANDROID_BUILD_EN.md']:
 check((ROOT/rel).is_file() and (ROOT/rel).stat().st_size>100,f'Required documentation exists: {rel}')
for ok,msg in checks: print(('PASS' if ok else 'FAIL')+'  '+msg)
print(f'\n{sum(1 for ok,_ in checks if ok)}/{len(checks)} checks passed')
sys.exit(1 if errors else 0)

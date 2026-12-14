#!/usr/bin/env python3
"""Chép app web (index.html) vào 3 gói tivi rồi (nếu có công cụ) đóng gói.

  python3 tv/tools/build.py

- Android TV: tv/android-tv/app/src/main/assets/index.html (bản dự phòng khi mất mạng). Mở thư mục tv/android-tv bằng Android Studio để build.
- Samsung (Tizen): tv/tizen/index.html. Đóng gói .wgt bằng Tizen Studio (cần chứng chỉ Samsung).
- LG (webOS): tv/webos/index.html, rồi tự chạy `ares-package tv/webos -o tv/dist` nếu máy có @webos-tools/cli.
Trang trong gói tivi tự bật chế độ tivi (thêm dấu hiệu window.ykienTV trước khi app chạy).
"""
import os, shutil, subprocess, sys
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
TV = os.path.join(ROOT, 'tv')
src = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()
html = src.replace('<script>', '<script>window.ykienTV=1;</script>\n<script>', 1)
for d in ['android-tv/app/src/main/assets', 'tizen', 'webos']:
    p = os.path.join(TV, d, 'index.html')
    os.makedirs(os.path.dirname(p), exist_ok=True)
    open(p, 'w', encoding='utf-8').write(html)
    print('✓', os.path.relpath(p, ROOT))
ares = shutil.which('ares-package')
if ares:
    os.makedirs(os.path.join(TV, 'dist'), exist_ok=True)
    subprocess.run([ares, os.path.join(TV, 'webos'), '-o', os.path.join(TV, 'dist')], check=False)
else:
    print('(bỏ qua gói LG .ipk: chưa cài ares-package, npm i -g @webos-tools/cli)')

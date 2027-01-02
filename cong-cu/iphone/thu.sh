#!/usr/bin/env bash
# Mở app trên iPhone ảo, chụp màn hình, báo lỗi nếu app không mở hoặc tự tắt.  bash thu.sh <App.app>
set -euo pipefail
APP=com.zoyume.app; OUT=anh-iphone; mkdir -p $OUT
ID=$(xcrun simctl list devices available -j | python3 -c "
import json,sys
d=json.load(sys.stdin)['devices']
x=[(k,v['name'],v['udid']) for k in d if 'iOS' in k for v in d[k] if v['name'].startswith('iPhone')]
x.sort(key=lambda a:([int(n) for n in a[0].split('iOS-')[1].split('-')], 'Pro' in a[1] and 'Max' not in a[1])); print(x[-1][2]); print(x[-1],file=sys.stderr)")
xcrun simctl boot "$ID"; xcrun simctl bootstatus "$ID" -b > /dev/null
xcrun simctl install "$ID" "$1"
xcrun simctl launch --console-pty --terminate-running-process "$ID" $APP > $OUT/log.txt 2>&1 &
# Lấy hết danh sách rồi mới tìm: nối thẳng vào grep -q thì grep thoát sớm, simctl bị "Broken pipe" và pipefail báo nhầm là app đã tắt.
co() { local l; l=$(xcrun simctl spawn "$ID" launchctl list) || true; grep -q "$APP" <<< "$l"; }
chay() { co || { echo "App đã tắt"; tail -60 $OUT/log.txt; exit 1; }; }
# Máy ảo mới bật có khi mất vài phút mới mở được app: đợi app chạy rồi mới tính giờ. Chờ quá 4 phút thì là lỗi.
for i in $(seq 1 48); do co && break; sleep 5; done; echo "App chạy sau khoảng $((i * 5)) giây"
sleep 35; xcrun simctl io "$ID" screenshot $OUT/1-mo-app.png; chay
xcrun simctl openurl "$ID" "com.zoyume.app://dang-nhap#state=app.gia&id_token=gia"
sleep 6; xcrun simctl io "$ID" screenshot $OUT/2-sau-link.png; chay
echo "--- nhật ký app"; cut -c1-300 $OUT/log.txt | tail -60
grep -q "appUrlOpen" $OUT/log.txt && echo "Link đăng nhập tới được app"
! grep -qE "JS Eval error|Uncaught|WebContent process terminated" $OUT/log.txt

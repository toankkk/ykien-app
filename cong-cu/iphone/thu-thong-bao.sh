#!/usr/bin/env bash
# Chạy ThuThongBao.swift trên iPhone ảo đang mở (sau thu.sh), vừa chạy vừa gửi thông báo vào máy.  bash thu-thong-bao.sh <thư mục ios/App>
set -euo pipefail
APP=com.zoyume.app; OUT=$PWD/anh-iphone; TAM=/tmp/anh-thong-bao; rm -rf $TAM; mkdir -p $TAM "$OUT"
ID=$(xcrun simctl list devices booted -j | python3 -c "import json,sys;print([v['udid'] for l in json.load(sys.stdin)['devices'].values() for v in l][0])")
xcrun simctl uninstall "$ID" $APP   # cài mới để máy hỏi quyền từ đầu
# Cùng dạng với nội dung máy chủ gửi (sendApns trong apns.ts)
echo '{"aps":{"alert":{"title":"ThuZoyume","body":"Thông báo thử"},"sound":"default","thread-id":"thu"},"go":"notifs"}' > $TAM/tin.json
( while [ ! -f $TAM/san-sang ]; do sleep 1; done; for i in 1 2 3; do sleep 4; xcrun simctl push "$ID" $APP $TAM/tin.json || true; sleep 16; done ) &
GUI=$!
xcrun simctl spawn "$ID" log stream --style compact --predicate 'process == "App" AND eventMessage CONTAINS "⚡"' > $TAM/nhat-ky.txt 2>/dev/null &
NK=$!
KQ=0
( cd "$1"; xcodebuild -project App.xcodeproj -scheme Thu -configuration Debug -destination "id=$ID" -derivedDataPath dd ARCHS=arm64 CODE_SIGN_IDENTITY=- test-without-building ) > $TAM/xcode.txt 2>&1 || KQ=$?
kill $GUI $NK 2>/dev/null || true
cp $TAM/*.png "$OUT/" 2>/dev/null || true
grep -E "error:|Test Case|TEST " $TAM/xcode.txt | cut -c1-300 | tail -20
echo "--- nhật ký app"; cut -c1-300 $TAM/nhat-ky.txt | tail -40
exit $KQ

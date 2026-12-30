#!/usr/bin/env bash
# Mở APK trên máy ảo đang chạy, chụp màn hình, báo lỗi nếu app sập hoặc link đăng nhập không về app.
#   bash cong-cu/thu-may-ao.sh <file.apk>      (chạy trong .github/workflows/apk-android.yml)
set -euo pipefail
APP=com.zoyume.app; OUT=anh-may-ao; mkdir -p "$OUT"
shot() { adb exec-out screencap -p > "$OUT/$1.png"; echo "ảnh $1: $(stat -c %s "$OUT/$1.png") byte"; }
front() { adb shell dumpsys activity activities | grep -m1 -E "topResumedActivity|mResumedActivity" || true; }
adb logcat -c; adb logcat > "$OUT/logcat-song.txt" 2>/dev/null &
if [ "${CHE_DO:-app}" = doi-chung ]; then   # không cài Zoyume, chỉ mở một trang web bằng WebView có sẵn của máy ảo
  adb shell pm list packages | grep -iE "webview|chrome" || true
  adb shell am start -W -a android.intent.action.VIEW -d https://example.com
  for i in 1 2 3 4 5 6 7 8; do sleep 5; adb shell true || { echo "Máy ảo tắt ở giây $((i*5)) dù không có Zoyume"; exit 1; }; done
  shot 0-doi-chung; exit 0
fi
if [ "${CHE_DO:-app}" = ve-cpu ]; then
  adb shell "echo '_ --disable-gpu --disable-gpu-rasterization --disable-gpu-compositing' > /data/local/tmp/webview-command-line"
fi
adb install -r "$1"
adb shell am start -W -n "$APP/.MainActivity"
for i in 1 2 3 4 5 6 7; do sleep 5; adb shell cat /proc/meminfo | grep MemAvailable || { echo "Máy ảo tắt ở giây $((i*5))"; exit 1; }; done
shot 1-mo-app; front | grep -q "$APP" || { echo "App không ở trên cùng"; adb logcat -d | tail -80; exit 1; }
# Trang dang-nhap/ gọi app như thế này sau khi đăng nhập Google. Mã giả nên app phải bỏ qua, không sập.
adb shell am start -W -a android.intent.action.VIEW -c android.intent.category.BROWSABLE -d "'com.zoyume.app://dang-nhap#state=app.gia&id_token=gia'" | tee "$OUT/link.txt"
grep -q "$APP" "$OUT/link.txt"
sleep 6; shot 2-sau-link; front | grep -q "$APP"
adb logcat -d > "$OUT/logcat.txt"
echo "--- lỗi JS và lỗi app"; grep -E "Capacitor/Console: .*(Error|Uncaught)|E/Capacitor|FATAL EXCEPTION" "$OUT/logcat.txt" | head -30 || true
! grep -q "FATAL EXCEPTION" "$OUT/logcat.txt"

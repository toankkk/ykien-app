#!/usr/bin/env bash
# Mở APK trên máy ảo đang chạy, chụp màn hình, báo lỗi nếu app sập hoặc link đăng nhập không về app.
#   bash cong-cu/thu-may-ao.sh <file.apk>      (chạy trong .github/workflows/apk-android.yml)
set -euo pipefail
APP=com.zoyume.app; OUT=anh-may-ao; mkdir -p "$OUT"
shot() { adb exec-out screencap -p > "$OUT/$1.png"; echo "ảnh $1: $(stat -c %s "$OUT/$1.png") byte"; }
front() { adb shell dumpsys activity activities | grep -m1 -E "topResumedActivity|mResumedActivity" || true; }
vi_sao() { # app biến mất hoặc sập: in đúng các dòng nói lý do
  echo "--- vì sao app tắt"; adb logcat -d -b all | grep -E "FATAL|am_crash|am_proc_died|am_kill|am_anr|has died|ANR in|Force finishing|lowmemorykiller|RenderProcess|Renderer process|render process|F DEBUG|Fatal signal|chromium.*(ERROR|FATAL|crash)|$APP.*(crash|died|kill)" | cut -c1-300 | tail -60 || true
}
trap '[ $? -eq 0 ] || vi_sao' EXIT
adb logcat -c; adb logcat > "$OUT/logcat-song.txt" 2>/dev/null &
# Máy ảo vừa bật thì Dịch vụ Google Play tự cập nhật rồi khởi động lại, Android đóng theo mọi app đang mở WebView
# (nhật ký: "depends on provider com.google.android.gms/.fonts.provider.FontsProvider"). Tắt nó đi để chỉ còn lỗi của app.
adb shell pm disable-user --user 0 com.google.android.gms
adb install -r "$1"
adb shell am start -W -n "$APP/.MainActivity"
for i in 1 2 3 4 5 6 7; do sleep 5; adb shell cat /proc/meminfo | grep MemAvailable || { echo "Máy ảo tắt ở giây $((i*5))"; exit 1; }; done
shot 1-mo-app; front | grep -q "$APP" || { echo "App không ở trên cùng"; exit 1; }
# Trang dang-nhap/ gọi app như thế này sau khi đăng nhập Google. Mã giả nên app phải bỏ qua, không sập.
adb shell am start -W -a android.intent.action.VIEW -c android.intent.category.BROWSABLE -d "'com.zoyume.app://dang-nhap#state=app.gia&id_token=gia'" | tee "$OUT/link.txt"
grep -q "$APP" "$OUT/link.txt"
sleep 6; shot 2-sau-link; front | grep -q "$APP" || { echo "App không ở trên cùng sau link"; exit 1; }
adb logcat -d > "$OUT/logcat.txt"
echo "--- lỗi JS và lỗi app"; grep -E "Capacitor/Console: .*(Error|Uncaught)|E/Capacitor|FATAL EXCEPTION" "$OUT/logcat.txt" | head -30 || true
! grep -q "FATAL EXCEPTION" "$OUT/logcat.txt"

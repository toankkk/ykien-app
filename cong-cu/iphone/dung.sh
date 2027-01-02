#!/usr/bin/env bash
# Tạo dự án iPhone từ choi-thu/ bằng Capacitor. Chạy trên máy Mac: bash cong-cu/iphone/dung.sh <số bản>  (kết quả ở iphone/ios/App)
set -euo pipefail
GOC=$(cd "$(dirname "$0")/../.." && pwd); SO=${1:-1}; APP_ID=com.zoyume.app
mkdir "$GOC/iphone"; cd "$GOC/iphone"
npm init -y > /dev/null
npm install --no-audit --no-fund @capacitor/core@8 @capacitor/cli@8 @capacitor/ios@8 @capacitor/screen-orientation@8 @capacitor/app@8 @capacitor/browser@8 @capacitor/push-notifications@8
mkdir www; cp -r "$GOC/choi-thu/." www/; rm -rf www/sw.js www/app-icon/android
# presentationOptions: đang mở app cũng hiện thông báo
# contentInset: màn hình có tai thỏ, chữ không chui xuống dưới đồng hồ
cat > capacitor.config.json <<J
{ "appId": "$APP_ID", "appName": "Zoyume", "webDir": "www", "ios": { "contentInset": "always", "backgroundColor": "#ffffff" },
  "plugins": { "PushNotifications": { "presentationOptions": ["badge", "sound", "alert"] } } }
J
npx cap add ios
A=ios/App/App
sed -i.bak 's/= CAPBridgeViewController()/= ZoyumeViewController()/' $A/SceneDelegate.swift; rm $A/SceneDelegate.swift.bak
grep -q "ZoyumeViewController()" $A/SceneDelegate.swift
cat "$GOC/cong-cu/iphone/Them.swift" >> $A/AppDelegate.swift
P=$A/Info.plist; B=/usr/libexec/PlistBuddy
# Trang đăng nhập Google gọi app mở lại bằng com.zoyume.app://dang-nhap
$B -c "Add :CFBundleURLTypes array" -c "Add :CFBundleURLTypes:0:CFBundleURLName string $APP_ID" -c "Add :CFBundleURLTypes:0:CFBundleURLSchemes array" -c "Add :CFBundleURLTypes:0:CFBundleURLSchemes:0 string $APP_ID" $P
# Chỉ dùng HTTPS có sẵn của máy nên không phải khai mã hóa xuất khẩu
$B -c "Add :ITSAppUsesNonExemptEncryption bool false" -c "Set :UIRequiredDeviceCapabilities:0 arm64" $P
python3 - "$P" "$GOC/cong-cu/iphone/quyen.en.strings" <<'Y'
import plistlib, re, sys
p = plistlib.load(open(sys.argv[1], 'rb'))
p.update(re.findall(r'"(\w+)" = "(.*)";', open(sys.argv[2], encoding='utf8').read()))
plistlib.dump(p, open(sys.argv[1], 'wb'))
Y
cp "$GOC/cong-cu/iphone/icon-1024.png" "$A/Assets.xcassets/AppIcon.appiconset/AppIcon-512@2x.png"
for f in $A/Assets.xcassets/Splash.imageset/*.png; do cp "$GOC/cong-cu/iphone/cho-mo.png" "$f"; done
ruby "$GOC/cong-cu/iphone/du-an.rb" ios/App "$GOC/cong-cu/iphone" "$SO"
plutil -lint $P $A/PrivacyInfo.xcprivacy $A/App.entitlements

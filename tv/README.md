# Ýkiến · Tết trên tivi

App có **chế độ tivi** ngay trong bản web: chữ to, ô đang chọn có viền vàng, đi bằng phím ◀ ▲ ▼ ▶ của điều khiển, OK để mở, Back để quay lại.
Chế độ này tự bật khi mở trên tivi (Samsung, LG, Android TV, Google TV), hoặc khi địa chỉ có `?tv` hay `#tv`.
Thư mục này chứa 3 gói để đưa app lên kho ứng dụng của tivi.

| Tivi | Thư mục | Gói | Đăng ở đâu | Phí tài khoản |
|---|---|---|---|---|
| Android TV, Google TV (Sony, TCL, Xiaomi, Chromecast…) | `android-tv/` | `.aab` (Android Studio) | Google Play Console | 25 USD một lần |
| Samsung (Tizen) | `tizen/` | `.wgt` (Tizen Studio) | Samsung Apps TV Seller Office | Không mất phí đăng ký, cần duyệt tài khoản đối tác |
| LG (webOS) | `webos/` | `.ipk` (`ares-package`) | LG Seller Lounge | Không mất phí đăng ký |

Phí và chính sách có thể thay đổi, xem lại trên trang của từng hãng trước khi đăng.

## Bước chung

```
python3 tv/tools/build.py
```

Lệnh này chép `index.html` mới nhất vào cả 3 gói và đánh dấu để mở thẳng chế độ tivi.
Trước khi đăng, nên bật máy chủ (Firebase, xem `BACKEND.md`): khi đó điện thoại quét mã QR trên tivi để làm điều khiển, và cho tivi xem gia phả, album của nhà mình.
Không có máy chủ, tivi chỉ thấy dữ liệu nhập ngay trên tivi.

## 1. Android TV / Google TV

1. Cài Android Studio, mở thư mục `tv/android-tv`.
2. App là một khung WebView mở `https://toankkk.github.io/ykien-app/?tv`. Mất mạng thì mở bản trong `assets/index.html`.
   Sửa web là tivi có bản mới ngay, không phải gửi duyệt lại (trừ khi đổi phần Android).
3. Build › Generate Signed App Bundle › tạo khóa ký (giữ kỹ tệp khóa và mật khẩu, mất là không cập nhật được app).
4. Thử trên tivi thật: bật Chế độ nhà phát triển trên tivi, cài qua `adb install`, hoặc dùng trình giả lập Android TV trong Android Studio.
5. Google Play Console › Tạo ứng dụng › mục **Advanced settings › Form factors › Android TV**, tải ảnh chụp màn hình tivi (1920×1080) và banner 320×180 (đã có sẵn `res/drawable-xhdpi/banner.png`, nên làm lại cho đẹp).
6. Google duyệt riêng phần TV theo bộ tiêu chí chất lượng TV (đi được bằng điều khiển, không cần cảm ứng, có banner). App đã đáp ứng các điểm này trong mã nhưng chưa thử trên tivi thật.

## 2. Samsung (Tizen)

1. Đăng ký tài khoản ở Samsung Apps TV Seller Office và xin quyền đối tác (partner).
2. Cài Tizen Studio + TV Extension, tạo chứng chỉ Samsung (Certificate Manager), lấy mã gói thay vào `XXXXXXXXXX` trong `tizen/config.xml`.
3. Tạo project "Basic Web App" cho TV, chép `config.xml`, `icon.png`, `index.html` vào, rồi Build Signed Package ra `.wgt`.
4. Thử trên tivi Samsung: bật Developer Mode trên tivi (Apps › nhập 12345 bằng điều khiển), kết nối Tizen Studio qua Device Manager.
5. Lưu ý Samsung: họ gần như **không nhận app chỉ mở một trang web** (hosted app), nên gói Tizen chứa sẵn toàn bộ app. Samsung cũng kiểm tra Content Security Policy;
   app hiện viết chung một tệp HTML có mã JavaScript nằm trong trang. Nếu bị yêu cầu, tách phần `<script>` ra tệp `app.js` riêng (có thể nhờ mình làm khi đến bước này).
6. Phím Back trên điều khiển Samsung (mã 10009) và LG (461) app đã xử lý.

## 3. LG (webOS)

1. Đăng ký tài khoản ở LG Seller Lounge.
2. `npm i -g @webos-tools/cli`, rồi `python3 tv/tools/build.py` sẽ tự tạo `tv/dist/app.ykien.tv_1.0.0_all.ipk`.
3. Thử trên tivi LG: cài app "Developer Mode" từ LG Content Store trên tivi, bật lên, rồi `ares-setup-device` và `ares-install`.
4. Gửi `.ipk` kèm ảnh, mô tả cách dùng (UX scenario) và bảng tự kiểm tra (self-checklist) có kết quả thử thật. LG thử chức năng, nội dung rồi mới duyệt.

## Trên tivi app làm được gì

- **Gia phả trên tivi:** cả họ, ảnh từng nhà trong khung ngôi nhà, huy hiệu 🏠 đã đến / 💌 đã gửi lời chúc. Chọn một người để đánh dấu.
- **Ai đã đến chúc Tết:** danh sách từng nhà, nút to "Đã đến", "Đã gửi lời chúc", "Cả nhà đã đến".
- **Album trình chiếu:** tạo album bằng điều khiển (chọn từ ảnh đã có trong album gia đình và gia phả), nhạc Tết app tự soạn hoặc nhạc của mình. Thêm ảnh mới thì dùng điện thoại.
- **Bảng lời chúc:** lời chúc của cả nhà, cả họ chạy lần lượt trên màn hình lớn.
- **Điện thoại làm điều khiển:** quét mã QR trên tivi (cần máy chủ).

## Chưa thử được

Mình chưa có tivi thật và chưa build được gói Android (`.aab`) hay Samsung (`.wgt`) trong môi trường này vì cần Android Studio, Tizen Studio và chứng chỉ của bạn.
Gói LG `.ipk` đã đóng gói thử được. Phần điều khiển bằng điện thoại chỉ chạy khi app đã nối máy chủ, chưa thử với máy chủ thật.

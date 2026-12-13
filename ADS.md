# Quảng cáo trong Ýkiến

Hiện app đang hiện **quảng cáo mẫu** (có nhãn "Quảng cáo"), chưa nối mạng quảng cáo thật. Mọi cấu hình nằm trong hằng `ADS` ở mục "Quảng cáo" của `index.html`.

## Hiện ở đâu
- **Dải banner nhỏ** ngay trên thanh điều hướng, chỉ ở tiện ích miễn phí: khảo sát, Hỏi gấp / Hỏi nhanh, vòng quay, bạn bè, thuê đồ, chọn mua đồ, đổi quà, trang Tôi, và trang web của khách bình chọn. Nội dung đổi tối đa mỗi 60 giây.
- **Cột hai bên** (160–180px) khi mở bản web trên máy tính màn rộng (≥ 1100px).
- **Video ngắn khi chuyển tiện ích** (PU-40): tối đa 2 lần/ngày, cách nhau ít nhất 4 phút, không trong 2 phút đầu, bỏ qua được sau 5 giây. Không chen khi đang trả lời, đang soạn, hay khi là khách web.
- **Video có thưởng** (PU-39): người dùng tự bấm ở trang Tôi và Đổi quà, xem đủ 15 giây để nhận +20 điểm hoặc +1 lượt ảnh AI miễn phí (`S.ads.aiFree`), tối đa 5 lần/ngày.
- **Không bao giờ** ở Gói Gia đình (bình an, lịch giỗ, quỹ, chăm bố mẹ, album, người đã khuất), Họ hàng / gia phả, tiện ích giáo viên và trang học sinh.
- **Gói không quảng cáo** (PU-38, 29.000đ/tháng, đang mô phỏng): tắt hết.
- **Theo dịp**: gần Tết (45 ngày) hiện quà Tết, có ngày giỗ trong 10 ngày tới hiện mâm ngũ quả và hoa, có lịch chăm bố mẹ thì đôi khi hiện đồ chăm sóc sức khỏe, người dùng ngôn ngữ nước ngoài thì có chuyển tiền về Việt Nam. Chỉ dựa vào lịch, không đọc tin nhắn hay ảnh.

## Bật quảng cáo thật trên web (Google AdSense)
1. Đăng ký AdSense với tên miền riêng (AdSense không duyệt trang con `github.io`, nên cần mua tên miền, ví dụ `ykien.vn`, và trỏ GitHub Pages về đó).
2. Tạo 2 ô quảng cáo hiển thị: một ô ngang (thanh cuối), một ô dọc (cột bên).
3. Điền vào `ADS.web`: `client:'ca-pub-…'`, `bottom:'<mã ô ngang>'`, `side:'<mã ô dọc>'`.
4. Thêm file `ads.txt` ở gốc trang với dòng AdSense cấp.

## Bật quảng cáo thật trên app (Google AdMob)
1. Đóng gói app bằng Capacitor, cài plugin `@capacitor-community/admob`.
2. Tạo ứng dụng trên AdMob, lấy 3 mã: banner, interstitial (video ngắn), rewarded (video có thưởng).
3. Điền vào `ADS.app`. Code đã gọi sẵn `AdMob.showBanner`, `prepareInterstitial/showInterstitial`, `prepareRewardVideoAd/showRewardVideoAd`, chỉ chạy khi đúng là app đóng gói.
4. Khi thử nghiệm, dùng mã thử của Google để tránh bị khóa tài khoản.

## Lưu ý chính sách
- Không đặt quảng cáo gần nút bấm dễ bấm nhầm. Dải banner có nhãn "Quảng cáo" rõ ràng.
- Trang học sinh làm bài không có quảng cáo (tránh vi phạm quy định nội dung cho trẻ em).
- Người dùng ở EU / Anh cần bảng đồng ý cookie (Google CMP) trước khi hiện AdSense cá nhân hóa.

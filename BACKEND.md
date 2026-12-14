# Dữ liệu dùng chung (Firebase) / Shared data backend

App vẫn là **một file `index.html`**. Phần máy chủ nằm ở cuối script, mục *"Máy chủ dữ liệu dùng chung"*.

## Bật / tắt
- `const FIREBASE_CONFIG = null;` → app chạy như cũ, mọi thứ lưu trên máy (localStorage).
- Dán cấu hình web của Firebase vào đó → bật đồng bộ. Màn **MH-19 (Tôi)** hiện trạng thái ☁️ / 📱.
- Không tải được Firebase sau 8 giây → tự quay về chế độ lưu trên máy.

## Lớp trung gian (để sau này thay bằng máy chủ riêng, ví dụ Node + Socket.IO)
Mọi thao tác đi qua `CLOUD.be`, một đối tượng có 7 hàm:

| Hàm | Ý nghĩa |
|---|---|
| `init(cfg) → uid` | kết nối + đăng nhập (hiện: ẩn danh, mỗi trình duyệt một uid) |
| `get(path)` | đọc 1 tài liệu |
| `set(path, data, merge)` | ghi 1 tài liệu |
| `add(collectionPath, data) → id` | thêm tài liệu mới |
| `del(path)` | xóa |
| `watchDoc(path, cb)` | nghe 1 tài liệu theo thời gian thực |
| `watch(collectionPath, cb, {where, order, limit})` | nghe danh sách theo thời gian thực |

Viết một đối tượng khác có cùng 7 hàm (gọi REST + Socket.IO) rồi dùng thay `FB_BACKEND` là xong; phần giao diện không phải sửa.

## Cấu trúc dữ liệu (Firestore)
Dữ liệu của mục chính nằm trong trường `j` (chuỗi JSON) vì Firestore không nhận mảng lồng nhau.

| Đường dẫn | Nội dung |
|---|---|
| `tasks/{id}` | bài giáo viên giao (đề, đáp án, hạn) `owner, ty, j` |
| `tasks/{id}/subs/{uid}` | bài nộp, mỗi máy 1 bài `n, c, a(JSON), m(lời nhắn), t` |
| `asks/{id}` | câu hỏi nhanh `owner, mode(public/friends), end, j` |
| `asks/{id}/votes/{uid}` | phiếu `j(chỉ số), web` |
| `asks/{id}/cmts/{auto}` | bình luận `n, x, web, by` |
| `polls/{id}` | bình chọn trang phục, ảnh nén nằm trong `j` (gói Spark không có Storage) |
| `polls/{id}/votes/{uid}`, `polls/{id}/cmts/{auto}` | phiếu, bình luận |
| `surveys/{id}`, `surveys/{id}/resp/{uid}` | khảo sát, câu trả lời |
| `groups/{id}`, `groups/{id}/mem/{uid}`, `groups/{id}/msgs/{auto}` | nhóm chat, thành viên, tin nhắn |
| `families/{id}` | Nhà mình bình an: cài đặt chung trong `j` (tên nhà, giờ hẹn, múi giờ nhà bố mẹ, thuốc, lịch gọi) |
| `families/{id}/mem/{uid}` | người trong nhà `n, role(parent/child), ph` |
| `families/{id}/log/{auto}` | nhật ký chỉ thêm: `k` = ok/tired/help (bố mẹ báo), med (đã uống), call (con đã gọi); `d` = ngày theo giờ nhà bố mẹ |
| `families/{id}/items/{id}` | lịch giỗ / ngày lễ (`k=ev`, ngày âm hoặc dương, việc + chi phí theo từng năm), việc chăm bố mẹ (`k=care`), danh sách quỹ (`k=fundc`); dữ liệu trong `j` |
| `families/{id}/fund/{auto}` | sổ quỹ chỉ thêm: `f` quỹ, `k` = in/out/void, `amt`, `who`, `x`, `img` (ảnh hóa đơn nén, < 400 KB), `ref` (dòng bị hủy) |
| `families/{id}/items/{id}` (`k=albp`) | album gia đình: người thân ở xa / đã khuất (`kind` far/mem, tên, quan hệ, nơi ở, năm, `evId` = ngày giỗ, trang phục hay mặc, `cover` = ảnh dùng để ghép) |
| `families/{id}/pics/{id}` | ảnh album: `pid` (người thân hoặc `fam` = ảnh chung), `ty` img/link, `img` (ảnh nén ≤1024px, < 900 KB), `url` (link video), `comp` (ảnh ghép AI: những ai, AI thật hay thử). Video tải lên chỉ lưu trên máy (IndexedDB) vì gói Spark không có Storage |
| `families/{id}/rtc/{uid}`, `clans/{id}/rtc/{uid}` | gọi video: ai đang trong phòng `n, pid, tz, role, cam, mic, j(lúc vào), at` (cập nhật mỗi 25 giây, rời phòng thì xóa) |
| `…/rtcsig/{auto}` | báo hiệu WebRTC gửi riêng từng máy `to, by, ty(offer/answer/ice), d`; người nhận đọc xong thì xóa |
| `…/rtcx/room`, `…/rtcx/plan`, `…/rtcx/tz` | trạng thái phòng (`show` đang cùng xem, `snap` chụp ảnh, `rec` đang ghi, `ring` lời gọi), lịch hẹn gọi (`j`), múi giờ từng người (`z_{uid}` = "tên|múi giờ") |

Luật bảo mật: `firestore.rules` (dán vào Firebase Console → Firestore → Rules).

## Chạy thử trên máy (giả lập)
```
npx firebase-tools emulators:start --only firestore,auth --project demo-ykien
```
rồi trong trình duyệt: `localStorage.setItem('ykien-fb', JSON.stringify({projectId:'demo-ykien', apiKey:'x', emu:'localhost'}))` và tải lại trang.

## Việc nên làm tiếp
- Gọi video: thêm máy chủ TURN (VD Cloudflare TURN, 0,05 USD/GB, 1.000 GB đầu mỗi tháng miễn phí) cho ~15-20% cuộc gọi bị mạng chặn nối thẳng; cần một hàm nhỏ trên máy chủ cấp mật khẩu TURN tạm thời rồi điền vào `VC_ICE`. Họp họ trên 6 người cần SFU (LiveKit Cloud hoặc LiveKit tự chạy). Đổ chuông khi app đang đóng cần FCM (như phần báo bố mẹ).
- Nhà mình bình an: báo cho các con khi app đang đóng (quá giờ chưa báo khỏe, bố mẹ bấm "Muốn các con gọi") cần Firebase Cloud Messaging + Cloud Functions chạy theo lịch (gói Blaze) hoặc máy chủ riêng. Hiện chỉ báo khi app đang mở.
- Đăng nhập Google/số điện thoại để một người dùng nhiều máy (hiện mỗi trình duyệt là một tài khoản ẩn danh).
- Giấu đáp án khỏi học sinh và chấm điểm ở máy chủ (cần Cloud Functions, gói Blaze) hoặc máy chủ riêng.
- Đếm phiếu ở máy chủ thay vì mỗi máy tự đếm (đỡ tốn lượt đọc khi đông người).
- Thuê đồ, điểm thưởng, ví vẫn là dữ liệu mẫu trên máy.

## Nhật ký yêu thương, Bạn thân thiết, Đồng nghiệp, Hồ sơ (PR nhật ký)

- `families/{fid}/jr/{id}`, `clans/{cid}/jr/{id}`: bài nhật ký `{by, at, cat, x, to, anon, n, pics[]}` (ảnh nén ≤800px nằm trong tài liệu, tối đa 3). Bài ẩn danh có `n` rỗng nhưng vẫn có `by` (tài khoản người viết) để xử lý khi bị báo cáo.
- `.../jrrep/{bài_máy}` báo cáo, `.../jrlv/{bài_máy}` thả tim. Đủ `JR_HIDE` (mặc định 2) báo cáo thì bài tự ẩn với cả nhóm (trừ người viết).
- Kiểm duyệt: lọc từ khóa trên máy (`MOD_HARD`, `MOD_FOLD`, `MOD_SOFT`), thêm AI nếu đặt `JR_AI_URL` (máy chủ của mình nhận `{text, lang}`, trả `{ok, why, suggest}`, giữ khóa API ở máy chủ). Muốn chặn chắc chắn (kể cả người sửa app) cần Cloud Function kiểm tra khi ghi.
- Hồ sơ: mỗi người tự chọn ai xem từng mục. Hồ sơ được ghi vào `families/{fid}/mem/{máy}.pf` (mục người thân & bạn thân), `teams/{tid}/mem/{máy}.pf` (chỉ mục "Mọi nhóm"), trường `fav` của ô mình trong sơ đồ họ, và `bfacc`.
- `pfc/{id}` `{to, by, n, k, x, ok}`: lời bạn bè góp vào hồ sơ; chủ hồ sơ duyệt rồi mới chép vào hồ sơ công bố.
- `bfacc/{a_b}` `{a, b, an, bn, f, apf, bpf}`: lời mời bạn thân đã được b đồng ý. Danh sách bạn và vòng thân thiết chỉ lưu trên máy, không gửi lên máy chủ.
- `teams/{tid}` `{owner, j:{n}}`, `teams/{tid}/mem/{máy}` `{n, bd, pf}`, `teams/{tid}/items/{id}` `{k, j}` với k = lunch, lv (phiếu), fund, fp (đã góp), swap, kudo, card, cm (lời trong thiệp).


## Gia phả chung: người giữ gia phả, chờ duyệt, truyền vai, bầu chọn

| Đường dẫn | Nội dung |
|---|---|
| `clans/{c}.keep` | danh sách uid người giữ gia phả (luật dùng để cho ghi `items`) |
| `clans/{c}.gov` | JSON: người giữ `{u,n,pid,br,st,how,since,last}`, kế nhiệm `succ`, số tháng vắng `idle` (3/6/12), lịch sử các đời `hist`, xác nhận `vf`, truyền vai `ho` |
| `clans/{c}/pend/{id}` | thay đổi chờ duyệt `{j:{n,u,pid,at,br,ops:[{op,p,old}]}}` |
| `clans/{c}/log/{id}` | lịch sử sửa, chỉ thêm |
| `clans/{c}/rep/{uid}` | báo tin người giữ đã mất `{pid,n}` |
| `clans/{c}/el/{e}`, `el/{e}/b/{uid}` | cuộc bầu (ứng viên, hạn) và phiếu `{pid người bầu, c ứng viên}` |

Cloud Function chạy mỗi ngày (`clanSuccession`, chưa viết):
1. Người giữ chính không vào app quá `idle` tháng (theo `mem/{uid}.at`) và có người kế nhiệm đã nhận lời: ghi `gov.ho`, sau 14 ngày chuyển vai (ghi `keep`, `gov.hist`).
2. Đủ 3 tin báo mất (hoặc 1 người giữ khác báo): chuyển ngay cho người kế nhiệm; không có thì để cả họ bầu.
3. Cuộc bầu hết hạn: đếm phiếu (chỉ phiếu của người đã nhận ô, còn sống, từ 16 tuổi), cần ≥ 1/3 số người, thiếu thì kéo dài 7 ngày một lần; bằng phiếu thì người vai trên; thêm người thắng vào `gov.keep` ở trạng thái chờ nhận vai.
4. Gộp hai gia phả trùng khi người giữ của cả hai bên đồng ý (`clanMerge`).

## Nhà mình có việc (lời mời trong họ) và Lịch gia đình
- `clans/{c}/mv/{id}`: lời mời `{j, by, at}`; `j` gồm loại việc, của ai, địa điểm, các ngày + bữa (giờ), danh sách mời `inv: [{pid, m: 'h' (cả nhà) | 'p' (riêng)}]`, nhắc trước `rem {w, d, h}`.
- `clans/{c}/mvr/{lờimời_pid}`: trả lời `{v, k, s: yes|no|maybe, n (số người), nm, msg (lời chúc), by, at}`. Một nhà một phiếu.
- `families/{f}/items` với `k = 'cal'`: lịch làm việc (lặp theo thứ), việc riêng, cỗ / sinh nhật, xin phép đi chơi (`st: wait|ok|talk|home`, `ap` = người được hỏi, `rp` = ai trả lời, về trước mấy giờ).
- Thông báo khi app đang mở: app tự nhắc (lời mời mới, nhắc trước 1 tuần / 1 ngày / 5 tiếng, xin phép mới, đã đồng ý, đã về nhà).
- Việc cần làm khi có máy chủ: Cloud Function `mvNotify` (onCreate `mv`: gửi FCM tới thành viên thuộc các nhà / người được mời), `mvRemind` (chạy mỗi 15 phút, gửi nhắc theo `rem`, bỏ qua nhà đã trả lời "bận"), `calNotify` (onWrite `items` k='cal': báo người được hỏi xin phép, báo lại người xin khi đã trả lời). Cần lưu FCM token theo `families/{f}/mem/{u}` và `clans/{c}/mem/{u}`.

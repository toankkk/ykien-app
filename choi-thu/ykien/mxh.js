/* Mạng xã hội trong Zoyume (đề xuất 20/12/2026, lần 2):
   tài khoản (quên mật khẩu, mã khôi phục, xóa tài khoản), đăng bài theo vòng, bảng tin có giới hạn,
   cảm xúc tích cực + bình luận, sửa/báo cáo bài, chặn người, hồ sơ + kết nối người thân,
   "Hôm nay" từ người thân thật (sinh nhật, lâu chưa hỏi thăm), người thân thật trong từng vòng,
   thông báo + tin nhắn (ảnh, nhóm cả nhà), cập nhật tức thì qua Socket.IO, thách đố game, tiếng Anh.
   Nguyên tắc: xem hết là dừng, không đếm lượt thích công khai, không xếp hạng, không chuỗi. */
(function () {
  var Y = window.YK, A = window.MXHAPI;
  if (!Y || !A) return;
  var HERE = (document.currentScript && document.currentScript.src) || location.href;
  var esc = Y.esc, toast = Y.toast;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var CIR = A.CIRCLES, CM = {};
  CIR.forEach(function (c) { CM[c.k] = c; });
  var RING2C = { s: 'self', f: 'family', c: 'clan', b: 'friends', w: 'colleagues', g: 'world' };
  var C2RING = { self: 's', family: 'f', clan: 'c', friends: 'b', colleagues: 'w', world: 'g' };

  /* ------------------------------------------------------------ tiếng Anh cho phần mạng xã hội */
  var EN = {
    'Bật Wi-Fi hoặc 4G, đứng gần cửa sổ hơn một chút.': 'Turn on Wi-Fi or mobile data and move closer to a window.', 'Bấm Thử lại.': 'Tap Try again.', 'Bạn đang mở Zoyume bên trong Facebook hoặc Zalo, nơi này thường không cho dùng vị trí.': 'You opened Zoyume inside another app, which usually blocks location.', 'Bấm dấu ba chấm ở góc, chọn mở bằng Safari hoặc Chrome.': 'Tap the three dots in the corner and open it in Safari or Chrome.', 'Mở Cài đặt của máy, chọn Ứng dụng, chọn Zoyume.': 'Open Settings, Apps, Zoyume.', 'Chọn Quyền, chọn Vị trí, bấm Cho phép khi dùng ứng dụng.': 'Choose Permissions, Location, Allow only while using the app.', 'Quay lại đây, bấm Thử lại.': 'Come back here and tap Try again.', 'Mở Cài đặt, chọn Quyền riêng tư & Bảo mật, chọn Dịch vụ định vị. Gạt cho bật.': 'Open Settings, Privacy & Security, Location Services, and turn it on.', 'Kéo xuống trong danh sách ngay đó, chọn Trang web Safari, bấm Khi dùng ứng dụng.': 'Scroll down the list, choose Safari Websites, then While Using the App.', 'Quay lại đây, tải lại trang, bấm nút vị trí rồi chọn Cho phép.': 'Come back, reload the page, tap the location button and choose Allow.', 'Vẫn chưa được: Cài đặt, Ứng dụng, Safari, Vị trí, chọn Hỏi.': 'Still blocked: Settings, Apps, Safari, Location, choose Ask.', 'Bấm biểu tượng bên trái địa chỉ trang web, mở phần Quyền.': 'Tap the icon to the left of the web address and open Permissions.', 'Bật Vị trí cho trang này. Trên điện thoại, nhớ bật cả Vị trí của máy.': 'Turn on Location for this site. On a phone, turn on the device location too.', 'Chưa tìm thấy vị trí của bạn': 'We could not find your location', 'Trình duyệt này không có định vị': 'This browser has no location', 'Máy đang chặn vị trí': 'Location is blocked', 'Máy đã cho phép, nhưng chưa bắt được vị trí.': 'Location is allowed, but your device has not found it yet.', 'Zoyume chưa được phép xem vị trí. Bật lại như sau:': 'Zoyume is not allowed to use your location. To turn it on:', 'Không bật cũng được: bạn chọn tỉnh, thành trong danh sách.': 'You can skip this and choose your place from the list.', 'Tôi tự chọn': 'I will choose myself',
    'Chỉ mình tôi': 'Only me', 'Gia đình': 'Family', 'Họ hàng': 'Relatives', 'Bạn thân': 'Close friends', 'Đồng nghiệp': 'Colleagues', 'Thế giới': 'World',
    'Nhật ký riêng, không ai thấy': 'Private diary, nobody else sees it', 'Người trong gia đình': 'People at home', 'Cả họ, gia đình cũng thấy': 'Whole clan, family sees it too',
    'Những người bạn thân': 'Your close friends', 'Người cùng chỗ làm': 'People at work', 'Ai dùng Zoyume cũng thấy': 'Everyone on Zoyume sees it',
    'Cảm ơn': 'Thanks', 'Thương': 'Love', 'Vỗ tay': 'Applause',
    'Khoảnh khắc đẹp': 'Nice moment', 'Hôm nay có điều gì làm bạn vui?': 'What made you happy today?', 'Lời cảm ơn': 'Thank-you', 'Bạn muốn cảm ơn ai, vì điều gì?': 'Who do you want to thank, and for what?',
    'Ảnh': 'Photo', 'Viết vài dòng cho bức ảnh…': 'Write a few words about the photo…', 'Kết quả game': 'Game result',
    'vừa xong': 'just now', '{x} phút trước': '{x} min ago', '{x} giờ trước': '{x} h ago', 'hôm qua': 'yesterday',
    'Có lỗi, bạn thử lại nhé': 'Something went wrong, please try again', 'Quay lại': 'Back', 'Đóng': 'Close', 'Đang tải…': 'Loading…',
    '💌 <b>{x}</b> mời bạn vào vòng {c} trên Zoyume. Đăng nhập hoặc tạo tài khoản để nhận lời mời.': '💌 <b>{x}</b> invites you to their {c} circle on Zoyume. Log in or sign up to accept.',
    'Một tài khoản dùng cho cả game Nhanh và Đúng lẫn Zoyume. Người thân thấy bài của bạn, bạn thấy bài của người thân.': 'One account for both the Nhanh và Đúng game and Zoyume. Your family sees your posts, you see theirs.',
    'Đã nối với {x}. Lần sau bạn bấm nút {x} là vào.': 'Linked to {x}. Next time, just tap the {x} button.', 'Đây là lần đầu bạn vào Zoyume bằng {x}.': 'This is your first time on Zoyume with {x}.',
    'An toàn cho trẻ em': 'Child safety',
    'Bấm “{x}” là bạn đồng ý với Điều khoản sử dụng và Quyền riêng tư của Zoyume (link ở cuối bảng này). Zoyume không chấp nhận nội dung khiêu dâm, quấy rối, lừa đảo.': 'By tapping “{x}” you agree to the Zoyume Terms of use and Privacy policy (links at the bottom). Zoyume does not allow sexual content, harassment or scams.',
    'Tạo tài khoản mới': 'Create a new account', 'Bạn đã có tài khoản Zoyume?': 'Already have a Zoyume account?', 'Tôi đã có tài khoản': 'I already have an account', 'Vào bằng {x}': 'Continue with {x}',
    'Đăng nhập bằng mật khẩu một lần để nối với {x}. Bài đăng, người thân và Hạt của bạn giữ nguyên.': 'Log in with your password once to link {x}. Your posts, family and Seeds stay as they are.',
    'Đã nối với {x}': 'Linked to {x}', 'Nối với {x} để đăng nhập một chạm': 'Link {x} for one-tap login',
    'Mã mời (nếu có)': 'Invite code (if you have one)', 'Người mời bạn sẽ được Hạt': 'Your friend gets Seeds', 'Mã mời chưa đúng. Bạn xem lại, hoặc để trống ô này.': 'That invite code is not right. Check it, or leave this box empty.',
    'Bạn được mời vào Zoyume, nơi mọi người cho nhau điều mình có và chơi vui cùng nhau. Tạo tài khoản miễn phí nhé.': 'You are invited to Zoyume, where people give what they have and have fun together. Signing up is free.',
    'Đăng nhập để mời bạn mới và nhận Hạt.': 'Log in to invite new friends and get Seeds.', 'Mời bạn mới, nhận Hạt': 'Invite new friends, get Seeds',
    'Vào Zoyume với mình nhé! Cho nhau những thứ mình có, chơi đố vui cùng cả gia đình. Mã mời của mình: {x}': 'Join me on Zoyume! Give what you have, play quizzes with the family. My invite code: {x}',
    'Bạn mới tạo tài khoản: bạn được <b>{a} Hạt</b>. Hôm khác bạn ấy vào lại: thêm <b>{b} Hạt</b>.': 'When a new friend signs up, you get <b>{a} Seeds</b>. When they come back another day, you get <b>{b} more</b>.',
    'Gửi qua Zalo, Facebook, Messenger hay tin nhắn đều được. Link đã có sẵn mã của bạn.': 'Send it by WhatsApp, Facebook, Messenger or text. The link already carries your code.',
    'Gửi Zalo, tin nhắn': 'Send by message', 'Chia sẻ Facebook': 'Share on Facebook', 'Chép link mời': 'Copy invite link', 'Mã mời của bạn, để bạn mới gõ khi tạo tài khoản': 'Your invite code, for friends to type when signing up',
    'Bạn đã mời {n} người, nhận {h} Hạt': 'Friends invited: {n}. Seeds earned: {h}', '+{n} Hạt': '+{n} Seeds', 'Chưa tính Hạt': 'No Seeds', 'thêm {n} khi bạn ấy vào lại hôm khác': '{n} more when they come back another day',
    'Chưa có ai. Gửi link cho một người bạn quý nhé.': 'Nobody yet. Send the link to a friend you care about.', 'Bạn đã tới giới hạn, tạm thời mời thêm chưa có Hạt.': 'You have reached the limit, so new invites earn no Seeds for now.',
    'Tính Hạt cho tối đa {d} bạn mỗi ngày, {m} bạn mỗi 30 ngày. Máy đã từng có tài khoản Zoyume thì không tính là bạn mới.': 'Seeds count for up to {d} friends a day and {m} every 30 days. A device that already had a Zoyume account does not count as new.',
    'Đã chép link mời. Bạn dán vào Zalo, Facebook hay tin nhắn đều được.': 'Invite link copied. Paste it anywhere you like.', 'Đã báo cho {x} biết bạn vào Zoyume': 'We told {x} that you joined Zoyume',
    'Tạo tài khoản': 'Sign up', 'Đăng nhập': 'Log in', 'Tên hiển thị': 'Display name', 'Ví dụ: Mẹ Lan, Toàn': 'e.g. Mom, Alex',
    'Số điện thoại hoặc tên đăng nhập': 'Phone number or username', 'Mật khẩu': 'Password', 'Ít nhất 6 ký tự': 'At least 6 characters',
    'Số điện thoại chỉ dùng làm tên đăng nhập để người thân tìm thấy bạn. Zoyume không gửi tin nhắn quảng cáo.': 'Your phone number is only a username so family can find you. Zoyume never sends ads.',
    'Tham gia Zoyume': 'Join Zoyume', 'Chào mừng {x} tới Zoyume!': 'Welcome to Zoyume, {x}!', 'Chào {x}!': 'Hi {x}!', 'Quên mật khẩu?': 'Forgot password?',
    'Lấy lại mật khẩu': 'Reset password', 'Cách 1: nhờ người thân. Zoyume gửi mã 6 số tới người trong vòng Gia đình, Họ hàng của bạn. Bạn gọi điện hỏi mã.': 'Option 1: ask family. Zoyume sends a 6-digit code to people in your Family and Relatives circles. Call them for the code.',
    'Gửi mã cho người thân': 'Send code to family', 'Cách 2: nhập mã khôi phục 12 ký tự bạn đã lưu khi tạo tài khoản.': 'Option 2: enter the 12-character recovery code you saved when signing up.',
    'Mã 6 số hoặc mã khôi phục': '6-digit code or recovery code', 'Mật khẩu mới': 'New password', 'Đặt mật khẩu mới': 'Set new password',
    'Bạn nhập tên đăng nhập trước nhé': 'Enter your username first', 'Đã đặt mật khẩu mới': 'New password set',
    'Mã khôi phục của bạn': 'Your recovery code', 'Chụp màn hình hoặc chép mã này cất đi. Khi quên mật khẩu mà không nhờ được người thân, mã này giúp bạn vào lại tài khoản. Mỗi mã dùng được một lần.': 'Take a screenshot or copy this code somewhere safe. If you forget your password and can\'t reach family, this code gets you back in. Each code works once.',
    'Chép mã': 'Copy code', 'Tôi đã lưu mã': 'I saved it', 'Đã chép': 'Copied',
    '{x} mời bạn vào vòng {c} của họ.': '{x} invites you to their {c} circle.', 'Bạn xếp {x} vào vòng nào của mình?': 'Which of your circles should {x} be in?',
    'Đồng ý kết nối': 'Connect', 'Để sau': 'Later', 'Lời mời': 'Invitation', 'Đã kết nối với {x}': 'Connected with {x}',
    '{x} mời bạn vào vòng {c} trên Zoyume, nơi cả gia đình chia sẻ điều tốt và chơi đố vui cùng nhau: ': '{x} invites you to their {c} circle on Zoyume, where families share good things and play quizzes together: ',
    '{x} mời bạn vào vòng Gia đình trên Zoyume, để cả gia đình báo bình an, giữ ảnh và nhớ ngày của nhau: ': '{x} invites you to their Family circle on Zoyume, to say you are well, keep photos and remember each other’s days: ',
    '{x} mời bạn vào vòng Họ hàng trên Zoyume, để cả họ có chung gia phả, nhớ ngày giỗ và gọi nhau cho đúng: ': '{x} invites you to their Relatives circle on Zoyume, to share one family tree and the days that matter: ',
    '{x} mời bạn vào vòng Bạn thân trên Zoyume, để rủ nhau ăn gì, chơi game và chia tiền cho gọn: ': '{x} invites you to their Close friends circle on Zoyume, to pick where to eat, play games and split bills: ',
    '{x} mời bạn vào vòng Đồng nghiệp trên Zoyume, để chọn chỗ ăn trưa, chia tiền và giải lao vài phút: ': '{x} invites you to their Colleagues circle on Zoyume, to pick a lunch spot, split bills and take a short break: ',
    'Đã chép link mời. Bạn dán vào Zalo gửi đi nhé.': 'Invite link copied. Paste it in a chat.',
    'Bạn có {n} Hạt': 'You have {n} Seeds', 'Xem nhận từ đâu, tiêu vào đâu': 'See where they came from and where they went', 'Hạt của tôi': 'My Seeds', 'Nhận từ đâu': 'Where they came from', 'Tiêu vào đâu': 'Where they went', 'Gần đây': 'Recently', 'Bạn chưa tiêu Hạt nào.': 'You have not spent any Seeds.',
    'Quà chào mừng': 'Welcome gift', 'Cho đồ': 'Giving things', 'Viết ước mơ': 'Writing a dream', 'Nhiệm vụ': 'Tasks', 'Điểm danh': 'Check-in', 'Chơi Nhanh và Đúng': 'Playing Fast and Correct', 'Phòng Thách Hạt': 'Seed challenge room', 'Game nhóm': 'Group games', 'Chơi với người thật': 'Playing with real people', 'Khảo sát, câu hỏi nhanh': 'Surveys and quick questions', 'Câu đố, câu hỏi, sự kiện': 'Quizzes, questions, events', 'Xem quảng cáo': 'Watching ads', 'Mua Hạt': 'Buying Seeds', 'Hạt dùng thử': 'Trial Seeds', 'Hạt Bạc': 'Silver Seeds', 'Hạt Vàng': 'Gold Seeds', 'Hạt Xanh': 'Green Seeds', 'Đăng nhập để nhận Hạt nhé.': 'Log in to get your Seeds.', 'Bạn đã nhận Hạt dùng thử.': 'You got your trial Seeds.', 'Hạt Bạc là Hạt thường. Hạt Vàng dùng để tạo khảo sát. Hạt Xanh chưa dùng được.': 'Silver Seeds are your usual Seeds. Gold Seeds are for creating surveys. Green Seeds cannot be used yet.', 'Mã này không dùng được': 'This code does not work', 'Bạn đã nhận Hạt của mã này rồi': 'You already used this code', 'Mã này đã hết lượt nhận': 'This code has been fully used', 'Trợ giúp trong game': 'Game lifelines', 'Đồ trong game': 'Game items', 'Gói Sứ giả': 'Ambassador pack', 'Trang trí vườn': 'Garden decorations', 'Khoản khác': 'Other',
    'Có thêm Hạt khi bạn cho đồ, viết ước mơ, mời bạn mới, chơi game. Hạt dùng để trang trí vườn, mua đồ và trợ giúp trong game. Cây chỉ lớn nhờ việc bạn làm, không mua được bằng Hạt.': 'You get Seeds by giving things, writing dreams, inviting friends and playing. Use them for garden decorations, game items and lifelines. Your tree only grows from what you do; Seeds cannot buy that.',
    'Lời mời Zoyume': 'Zoyume invitation', 'Đã chép link mời. Bạn dán vào Zalo gửi người thân nhé.': 'Invite link copied. Paste it in a chat to your family.', 'Chép link này gửi qua Zalo:': 'Copy this link and send it:',
    'Đăng nhập để thấy bạn bè, đồng nghiệp của bạn ở đây.': 'Log in to see your friends and co-workers here.', 'Chưa có ai ở đây. Mời một người để bắt đầu nhé.': 'Nobody here yet. Invite someone to get started.', 'Mời bạn bè': 'Invite friends', 'Mời đồng nghiệp': 'Invite co-workers',
    'Người thân': 'Family & friends', 'Thông báo': 'Notifications', 'Tin nhắn': 'Messages', 'Hồ sơ của tôi': 'My profile', 'Đăng bài': 'Post', 'Đăng': 'Post',
    '📰 Bảng tin người thân': '📰 Family feed', '👥 Người thân': '👥 People', 'Chia sẻ một điều tốt hôm nay…': 'Share something good today…', '✨ Tất cả': '✨ All', 'Của tôi': 'Mine',
    'Đang tải bảng tin…': 'Loading feed…', '↑ Có bài mới': '↑ New posts', 'Thử lại': 'Retry', '⏳ Máy chủ đang thức dậy (bản miễn phí), chờ khoảng 1 phút nhé…': '⏳ The free server is waking up, give it about 1 minute…',
    '👨‍👩‍👧 Bạn chưa kết nối với ai. Mời người thân vào vòng để thấy bài của nhau.': '👨‍👩‍👧 You are not connected with anyone yet. Invite family to see each other\'s posts.', 'Mời người thân': 'Invite family',
    '🌿 Chưa có bài mới trong {x} ngày qua. Bạn mở lời trước nhé!': '🌿 No new posts in the last {x} days. Why not go first!', 'Chia sẻ điều tốt': 'Share something good',
    '🌿 Bạn đã xem hết bài mới {x} ngày qua. Nghỉ tay, gọi điện hỏi thăm ai đó nhé.': '🌿 You\'re all caught up for the last {x} days. Take a break and call someone you love.',
    'cảm ơn': 'thanks', ' và vài người nữa': ' and a few others', '💌 {x} đã gửi cảm xúc cho bạn': '💌 {x} reacted to your post', 'đã sửa': 'edited', 'Bình luận': 'Comments', 'Thêm': 'More',
    'Ảnh của {x}': 'Photo by {x}', '👋 Đây là bài mẫu. <b>Tạo tài khoản miễn phí</b> để thấy bài thật của người thân và đăng điều tốt của bạn.': '👋 These are sample posts. <b>Create a free account</b> to see real posts from your family and share your own.',
    'Tạo tài khoản / Đăng nhập': 'Sign up / Log in', 'Mẹ (bài mẫu)': 'Mom (sample)', 'Lan (bài mẫu)': 'Lan (sample)',
    'Hôm nay mẹ nấu canh chua, nhớ mấy đứa nhỏ quá. Cuối tuần về ăn cơm nhé! 🍲': 'Made sour soup today and missed you kids. Come home for dinner this weekend! 🍲',
    'Cảm ơn Mai đã chở mình đi khám hôm qua. Có bạn thân thật tốt 💛': 'Thanks Mai for driving me to the doctor yesterday. So lucky to have you 💛',
    'Đăng nhập để chia sẻ điều tốt với người thân.': 'Log in to share good things with your family.', 'Gửi lời cảm ơn tới': 'Say thanks to', '(Không chọn ai cụ thể)': '(Nobody in particular)',
    'Đổi ảnh': 'Change photo', 'Thêm ảnh': 'Add photo', 'Bỏ ảnh': 'Remove photo', 'Ai được xem?': 'Who can see it?',
    'Ở Zoyume không ai đếm lượt thích công khai. Người thân chỉ gửi lời cảm ơn, thương, vỗ tay.': 'Zoyume shows no public like counts. Family can only send thanks, love or applause.',
    'Bạn viết vài dòng hoặc thêm ảnh nhé': 'Write something or add a photo', 'Đã đăng cho vòng {x}': 'Posted to {x}',
    'Sửa bài': 'Edit post', 'Lưu': 'Save', 'Đã lưu': 'Saved', 'Xóa bài': 'Delete post', 'Báo cáo bài': 'Report post', 'Chặn người này': 'Block this person',
    'Xóa bài này? Bình luận và cảm xúc của bài cũng mất.': 'Delete this post? Its comments and reactions will be gone too.', 'Đã xóa bài': 'Post deleted',
    'Bài này có vấn đề gì?': 'What is wrong with this post?', 'Nói tục, xúc phạm': 'Rude or insulting', 'Lừa đảo, quảng cáo': 'Scam or advertising', 'Nội dung không phù hợp': 'Inappropriate content', 'Lý do khác': 'Other reason',
    'Báo cáo': 'Report', 'Báo cáo bình luận': 'Report comment', 'Báo cáo tin nhắn': 'Report message', 'Báo cáo người này': 'Report this person',
    'Bình luận này có vấn đề gì?': 'What is wrong with this comment?', 'Tin nhắn này có vấn đề gì?': 'What is wrong with this message?', 'Trang cá nhân này có vấn đề gì?': 'What is wrong with this profile?',
    'Giả mạo người khác': 'Pretending to be someone else', 'Có thể gây hại cho trẻ em': 'May harm a child',
    'Người quản trị Zoyume sẽ đọc được tin này để xem lại. Người gửi không biết ai đã báo cáo.': 'A Zoyume moderator will be able to read this message. The sender will not know who reported it.',
    'Người bị báo cáo không biết ai đã báo cáo.': 'The person you report will not know it was you.',
    'Đã báo cáo. Bạn sẽ không thấy bình luận này nữa, người quản trị sẽ xem lại.': 'Reported. You won\'t see this comment again; a moderator will review it.',
    'Đã báo cáo. Tin này đã được che với bạn, người quản trị sẽ xem lại.': 'Reported. This message is now hidden for you; a moderator will review it.',
    'Đã báo cáo. Người quản trị sẽ xem lại. Nếu không muốn gặp người này nữa, bạn có thể chặn.': 'Reported. A moderator will review it. You can also block this person.',
    'Gửi báo cáo': 'Send report', 'Đã báo cáo. Bạn sẽ không thấy bài này nữa, người quản trị sẽ xem lại.': 'Reported. You won\'t see this post again; a moderator will review it.',
    'Chặn {x}? Hai bạn sẽ bỏ kết nối, không thấy bài và không nhắn tin cho nhau được nữa.': 'Block {x}? You will be disconnected and can no longer see each other\'s posts or message each other.', 'Đã chặn {x}': '{x} blocked',
    'Chưa có bình luận. Bạn nói vài lời ấm áp nhé.': 'No comments yet. Say something kind.', 'Viết bình luận…': 'Write a comment…', 'Gửi': 'Send', 'Xóa': 'Delete', '📷 Ảnh': '📷 Photo',
    'Hồ sơ': 'Profile', '💬 Nhắn tin': '💬 Message', '🙏 Gửi lời cảm ơn': '🙏 Say thanks', '🎮 Thách đố 5 câu': '🎮 5-question challenge', 'Trong vòng của bạn': 'In your circle', 'Bỏ kết nối': 'Disconnect',
    '{x} muốn kết nối với bạn. Xếp vào vòng nào?': '{x} wants to connect. Which circle?', 'Đồng ý': 'Accept', '⏳ Đã gửi lời mời, chờ {x} đồng ý.': '⏳ Invitation sent, waiting for {x}.',
    'Kết nối và xếp vào vòng': 'Connect and choose a circle', 'Gửi lời mời kết nối': 'Send connection request', 'Bài bạn được xem': 'Posts you can see', 'Chưa có bài nào bạn được xem.': 'No posts you can see yet.',
    'Link này đã có người dùng hoặc đã cũ, nên app gửi lời mời kết nối. Chờ {x} đồng ý nhé.': 'This link was already used or is old, so we sent a connection request. Waiting for {x} to accept.',
    '{x} cũng ra khỏi nhóm gia đình của bạn.': '{x} will also leave your family group.', '{x} vẫn ở trong nhóm gia đình, nhưng hai bạn không đọc được nhật ký, khoản chi của nhau.': '{x} stays in the family group, but you will not see each other\'s journal or spending.', '{x} vẫn ở trong nhóm gia đình.': '{x} stays in the family group.',
    'Đã chuyển sang vòng {x}': 'Moved to {x}', 'Bỏ kết nối với {x}? Hai bạn sẽ không thấy bài trong vòng của nhau nữa.': 'Disconnect from {x}? You will no longer see each other\'s circle posts.',
    'Tên đăng nhập: {x}': 'Username: {x}', 'Đôi dòng về bạn': 'About you', 'Ví dụ: Thích nấu ăn, mê đố vui': 'e.g. Loves cooking and quizzes',
    'Sinh nhật (người thân sẽ được nhắc)': 'Birthday (your family gets a reminder)', 'Ngày': 'Day', 'Tháng': 'Month',
    '👥 Người thân của tôi': '👥 My people', '🔔 Thông báo': '🔔 Notifications', 'Bài của tôi (gần nhất)': 'My recent posts', 'Bạn chưa đăng bài nào.': 'You have not posted yet.',
    'Tôi muốn cho': 'I want to give', 'Tôi cần': 'I need', '📋 Xem tin này': '📋 See the post',
    'Trang trí theo ý tôi': 'Decorate it my way', 'Tài khoản': 'Account', '🔑 Tạo mã khôi phục mới': '🔑 New recovery code', '🚫 Người đã chặn': '🚫 Blocked people', 'Đăng xuất': 'Log out', 'Xóa tài khoản': 'Delete account', 'Quyền riêng tư': 'Privacy policy', 'Điều khoản sử dụng': 'Terms of use',
    'Đăng xuất khỏi Zoyume trên máy này?': 'Log out of Zoyume on this device?', 'Đã đổi ảnh đại diện': 'Profile photo updated',
    'Chưa chặn ai.': 'You have not blocked anyone.', 'Bỏ chặn': 'Unblock', 'Đã bỏ chặn': 'Unblocked',
    'Xóa vĩnh viễn tài khoản cùng mọi bài đăng, bình luận, tin nhắn, kết nối và ảnh của bạn. Không lấy lại được.': 'Permanently delete your account with all your posts, comments, messages, connections and photos. This cannot be undone.',
    'Nhập mật khẩu để xác nhận': 'Enter your password to confirm', 'Xóa vĩnh viễn': 'Delete forever', 'Đã xóa tài khoản. Cảm ơn bạn đã dùng Zoyume.': 'Account deleted. Thank you for using Zoyume.',
    'Đăng nhập để kết nối với người thân.': 'Log in to connect with your family.', 'Người thân của tôi': 'My people', '💌 Lời mời kết nối': '💌 Connection requests',
    'muốn kết nối · {x}': 'wants to connect · {x}', 'Xếp vào vòng': 'Put in circle', 'Đã kết nối': 'Connected', '🔗 Mời qua Zalo': '🔗 Invite by link',
    'Gửi link cho người thân. Họ mở link, tạo tài khoản là hai người nối với nhau luôn.': 'Send a link to family. When they open it and sign up, you are connected right away.', 'Mời vào {x}': 'Invite to {x}',
    '🔎 Tìm theo số điện thoại hoặc tên': '🔎 Find by phone or name', '0901234567 hoặc tên': 'Phone number or name', 'Tìm': 'Search', '⏳ chờ đồng ý': '⏳ pending',
    'Chưa có ai trong vòng của bạn.': 'Nobody in your circles yet.', 'Bạn nhập ít nhất 2 ký tự': 'Type at least 2 characters', 'Đang tìm…': 'Searching…', 'Đang chờ': 'Pending', 'Bấm để kết nối': 'Tap to connect',
    'Không thấy ai. Bạn gửi link mời qua Zalo ở trên nhé.': 'Nobody found. Send an invite link above.',
    '🔔 Bật thông báo để biết ngay khi người thân cảm ơn, nhắn tin cho bạn.': '🔔 Turn on notifications to know right away when family thanks or messages you.', 'Bật thông báo': 'Turn on notifications',
    'Trên iPhone: thêm app vào Màn hình chính (Safari > Chia sẻ > Thêm vào MH chính) rồi mở từ đó để bật thông báo.': 'On iPhone: add the app to your Home Screen (Safari > Share > Add to Home Screen) and open it from there to enable notifications.',
    '🔔 Máy này đang bật thông báo.': '🔔 Notifications are on for this device.', 'Gửi thử': 'Send a test', 'Tắt': 'Turn off', 'Xem cách bật': 'See how', 'Gia đình mình có hóa đơn sắp đến hạn': 'A family bill is due soon',
    'Đã gửi. Thông báo sẽ hiện trong vài giây.': 'Sent. It should appear in a few seconds.', 'Chưa gửi được tới máy nào. Bạn bấm Tắt rồi bật lại nhé.': 'Could not reach any device. Turn it off, then on again.',
    'Chưa có thông báo nào.': 'No notifications yet.', 'Bạn chưa cho phép thông báo. Có thể bật lại trong Cài đặt của máy.': 'Notifications are not allowed. You can enable them in your device settings.', 'Đã bật thông báo': 'Notifications on',
    '{x} gửi cảm xúc cho bài của bạn': '{x} reacted to your post', '{x} bình luận bài của bạn': '{x} commented on your post', '{x} muốn kết nối với bạn': '{x} wants to connect with you',
    '{x} nhờ bạn xác nhận nghề nghiệp mới': '{x} asked you to confirm their new job', 'Nghề nghiệp mới của bạn đã được xác nhận': 'Your new job has been confirmed',
    '{x} đã kết nối với bạn': '{x} is now connected with you', '{x} vừa gửi lời cảm ơn tới bạn': '{x} sent you a thank-you', '{x} thêm bạn vào một nhóm chat': '{x} added you to a group chat',
    '{x} đang lấy lại mật khẩu. Mã: {c}. Chỉ đọc mã khi chính {x} gọi nhờ bạn.': '{x} is resetting their password. Code: {c}. Only read it out if {x} personally calls you.',
    'Nhắn cho': 'Message', 'Chọn người thân…': 'Choose someone…', 'Kết nối với người thân trước, rồi hai người nhắn tin cho nhau ở đây.': 'Connect with family first, then you can message each other here.',
    'Chưa có cuộc trò chuyện nào.': 'No conversations yet.', '＋ Tạo nhóm cả gia đình': '＋ New family group', 'Nhóm chat': 'Group chats', 'Trò chuyện riêng': 'Direct messages', '{x} người': '{x} people',
    'Tên nhóm': 'Group name', 'Cả gia đình': 'Whole family', 'Chọn người vào nhóm': 'Choose members', 'Tạo nhóm': 'Create group', 'Bạn chọn ít nhất 1 người nhé': 'Choose at least one person',
    'Gửi lời hỏi thăm đầu tiên nhé 👋': 'Send the first hello 👋', 'Nhắn tin…': 'Message…', 'Gửi ảnh': 'Send photo', '＋ Thêm người': '＋ Add people', '🔗 Gửi link mời vào nhóm': '🔗 Send group invite link', 'Rời nhóm': 'Leave group',
    'Rời nhóm này?': 'Leave this group?', 'Thêm vào nhóm': 'Add to group', 'Mọi người thân đã ở trong nhóm.': 'Everyone is already in the group.',
    '🎮 Chơi thử thách': '🎮 Play the challenge', '🎮 Vào phòng chơi': '🎮 Join the game room', '💬 Mở câu này để trả lời': '💬 Open this question to answer', 'Mình thách {x} làm 5 câu đố vui Nhanh và Đúng! Bấm để chơi:': 'I challenge you, {x}, to 5 Nhanh và Đúng quiz questions! Tap to play:', 'Đã gửi thử thách cho {x}': 'Challenge sent to {x}',
    'Hôm nay': 'Today', 'Sinh nhật {x} hôm nay 🎂': '{x}\'s birthday is today 🎂', 'Sinh nhật {x} ngày mai': '{x}\'s birthday is tomorrow', 'Sinh nhật {x} còn {d} ngày': '{x}\'s birthday in {d} days',
    'Gửi lời chúc': 'Send wishes', 'Đã {d} ngày chưa nhắn với {x}': '{d} days since you messaged {x}', 'Hỏi thăm một câu nhé': 'Say hello', '{x} lời mời kết nối đang chờ': '{x} connection requests waiting',
    'Chúc mừng sinh nhật {x}! 🎂 Chúc {x} luôn mạnh khỏe và vui vẻ.': 'Happy birthday {x}! 🎂 Wishing you health and happiness.', 'Lâu rồi không hỏi thăm, {x} dạo này khỏe không?': 'It\'s been a while! How are you doing, {x}?',
    'Người trong vòng {x}': 'People in your {x} circle', 'Chưa có ai trong vòng này. Mời người thân để thấy nhau ở đây.': 'Nobody in this circle yet. Invite family to see each other here.',
    'Đăng nhập để thấy người thân của bạn ở đây.': 'Log in to see your real family here instead of the sample.', '📰 Bảng tin vòng này': '📰 This circle\'s feed', '🔗 Mời vào vòng': '🔗 Invite to this circle', '💬 Nhóm chat vòng này': '💬 This circle\'s group chat',
    'Phiên đăng nhập đã hết, bạn đăng nhập lại nhé.': 'Your session expired, please log in again.'
  };
  function lang() { return (Y.S && Y.S.lang) || 'vi'; }
  function L(s, p) {
    var r = lang() === 'vi' ? s : NGU.x(EN[s] || s);
    if (p) for (var k in p) r = r.split('{' + k + '}').join(p[k]);
    return r;
  }
  function cn(k) { return L((CM[k] || CM.family).n); }
  var RX = [['thanks', '🙏', 'Cảm ơn'], ['love', '❤️', 'Thương'], ['clap', '👏', 'Vỗ tay']];
  var KIND = { moment: ['✨', 'Khoảnh khắc đẹp', 'Hôm nay có điều gì làm bạn vui?'], thanks: ['🙏', 'Lời cảm ơn', 'Bạn muốn cảm ơn ai, vì điều gì?'], photo: ['📷', 'Ảnh', 'Viết vài dòng cho bức ảnh…'], game: ['🎮', 'Kết quả game', ''] };

  var me = null, counts = { n: 0, m: 0, i: 0, w: 0 }, feedF = 'all', cache = {}, cacheAt = {}, links = null, pollT = 0, todayD = null, todayAt = 0;
  var inGame = (function () { try { return window.parent !== window && !!window.parent.document; } catch (e) { return false; } })();

  /* ------------------------------------------------------------ tiện ích */
  function ago(d) {
    var s = (Date.now() - new Date(d).getTime()) / 1000;
    if (s < 60) return L('vừa xong');
    if (s < 3600) return L('{x} phút trước', { x: Math.floor(s / 60) });
    if (s < 86400) return L('{x} giờ trước', { x: Math.floor(s / 3600) });
    if (s < 172800) return L('hôm qua');
    var x = new Date(d); return x.getDate() + '/' + (x.getMonth() + 1);
  }
  /* Ảnh nay lưu riêng trên máy chủ: đường dẫn /v1/social/img/<id> */
  function src(u) { return u && u.indexOf('/v1/') === 0 ? A.base + u : u; }
  var PAL = ['#ff7a59', '#2f7a4a', '#b23a2c', '#8a5a12', '#2563a6', '#7b4bd1', '#0f7b8a', '#c2410c'];
  function col(u) { var s = (u && u.id) || 'x', h = 0; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return PAL[Math.abs(h) % PAL.length]; }
  /* Khung ảnh đại diện do từng người chọn (phong-cach.js) */
  function av(u, size) {
    var f = u && u.frame && window.PHONGCACH && window.PHONGCACH.frame(u.frame);
    return f ? '<span class="mx-fr">' + avIn(u, size) + '<i style="background-image:' + esc(f) + '"></i></span>' : avIn(u, size);
  }
  function avIn(u, size) {
    size = size || 40;
    var st = 'width:' + size + 'px;height:' + size + 'px;font-size:' + Math.round(size * 0.42) + 'px';
    if (u && u.avatar) return '<img class="mx-av" src="' + esc(src(u.avatar)) + '" style="' + st + '" alt="">';
    return '<span class="mx-av" style="' + st + ';background:' + col(u) + '">' + esc(((u && u.name) || '?').trim().slice(0, 1).toUpperCase()) + '</span>';
  }
  function ctag(k) { var c = CM[k] || CM.family; return '<span class="mx-ctag" style="--cc:' + c.c + '">' + c.ic + ' ' + esc(cn(k)) + '</span>'; }
  function circleChips(name, sel, opts) {
    opts = opts || {};
    return '<div class="mx-cps" role="radiogroup">' + CIR.filter(function (c) { return !(opts.noSelf && c.k === 'self') && !(opts.noWorld && c.k === 'world'); }).map(function (c) {
      return '<label class="mx-cp" style="--cc:' + c.c + '"><input type="radio" name="' + name + '" value="' + c.k + '"' + (c.k === sel ? ' checked' : '') + '><span>' + c.ic + ' ' + esc(cn(c.k)) + (opts.sub ? '<small>' + esc(L(c.s)) + '</small>' : '') + '</span></label>';
    }).join('') + '</div>';
  }
  function picked(root, name) { var x = $('input[name="' + name + '"]:checked', root); return x ? x.value : null; }
  function busy(btn, on) { if (!btn) return; btn.disabled = on; btn.classList.toggle('mx-busy', on); }
  function err(e) { toast((e && e.message) || L('Có lỗi, bạn thử lại nhé')); }
  function curCircle() { var r = document.documentElement.dataset.ring; return RING2C[r] && r !== 's' ? RING2C[r] : 'family'; }
  function topWin() { try { return window.top.location.href ? window.top : window; } catch (e) { return window; } }
  function accepted() { return ((links && links.members) || []).filter(function (m) { return m.status === 'accepted'; }); }
  /* Người mình xếp vào vòng Đồng nghiệp: tin nhắn riêng với họ nằm trong mục Công việc (cong-viec.js) */
  function isMate(uid) { return accepted().some(function (m) { return m.circle === 'colleagues' && m.user.id === uid; }); }
  async function ensureLinks() { if (!links) links = await A.get('/links'); return links; }
  function linkify(s) {
    return esc(s).replace(/https?:\/\/[^\s<]+/g, function (u) {
      var lbl = u.indexOf('thach=') > 0 ? L('🎮 Chơi thử thách') : u.indexOf('nhom=') > 0 ? L('🎮 Vào phòng chơi') : /cau=|\/ask\/share\//.test(u) ? L('💬 Mở câu này để trả lời') : u;
      return '<a href="' + u + '" target="_top" rel="noopener">' + lbl + '</a>';
    });
  }
  /* Link vào game (trang choi-thu/index.html), dùng cho thách đố */
  function gameUrl(params) {
    var u = new URL('../', HERE);
    for (var k in params) u.searchParams.set(k, params[k]);
    return u.href;
  }

  /* ------------------------------------------------------------ khung trượt (sheet) */
  var stack = [], curChat = null, pane = null; /* pane: cuộc trò chuyện đang mở ở khung bên phải của mục Công việc */
  function sheet(html, opt) {
    opt = opt || {};
    var o = $('#mxSheet');
    if (!o) {
      o = document.createElement('div'); o.id = 'mxSheet'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-modal', 'true');
      o.innerHTML = '<div class="mx-in"><div class="mx-sh"><button class="mx-x" data-mxback>‹</button><span class="mx-tt"><b class="mx-ttl"></b><span class="mx-so"></span></span><button class="mx-x" data-mxclose>✕</button></div><div class="mx-body"></div></div>';
      document.body.appendChild(o);
      o.addEventListener('click', function (e) { if (e.target === o) quit(); });
    }
    $('[data-mxback]', o).setAttribute('aria-label', L('Quay lại'));
    $('[data-mxclose]', o).setAttribute('aria-label', L('Đóng'));
    if (opt.keep && stack.length) stack[stack.length - 1] = opt.id || ''; else stack.push(opt.id || '');
    $('.mx-ttl', o).textContent = opt.title || ''; $('.mx-so', o).innerHTML = Y.shTag(opt.id);
    /* Đang làm việc chăm cây (nhiem-vu.js): góc trái luôn có nút về cây, dưới tiêu đề nói cây được gì */
    var task = window.VIEC && VIEC.on(), bk = $('[data-mxback]', o), toTree = task && stack.length < 2, old = $('.vc-n', o);
    bk.style.visibility = stack.length > 1 || toTree ? 'visible' : 'hidden'; bk.className = toTree ? 'vc-ve' : 'mx-x'; bk.innerHTML = toTree ? VIEC.back() : '‹';
    if (toTree) bk.setAttribute('aria-label', VIEC.L('Quay lại chăm cây'));
    if (old) old.remove(); if (task) $('.mx-sh', o).insertAdjacentHTML('afterend', VIEC.strip());
    var b = $('.mx-body', o); b.innerHTML = html; o.classList.add('on'); o.dataset.id = opt.id || '';
    curChat = null;
    if (!opt.keepScroll) b.scrollTop = 0;
    if (opt.focus) setTimeout(function () { var f = $(opt.focus, o); f && f.focus(); }, 60);
    return b;
  }
  function sheetId() { var o = $('#mxSheet'); return o && o.classList.contains('on') ? o.dataset.id : ''; }
  function close() { var o = $('#mxSheet'); if (o) o.classList.remove('on'); stack = []; pendingOauth = null; clearInterval(threadT); curChat = null; if (pane) pane.wake(); }
  /* Người dùng tự đóng (✕, bấm ra ngoài, Escape): việc chăm cây đang làm cũng thôi */
  function quit() { close(); if (window.VIEC) VIEC.end(); }
  var backTo = {};
  function back() {
    if (stack.length < 2 && window.VIEC && VIEC.on()) return VIEC.tree();
    clearInterval(threadT); stack.pop();
    var prev = stack[stack.length - 1], p = (prev || '').split(':');
    if (prev !== undefined && backTo[p[0]]) backTo[p[0]](p[1]); else close();
  }
  document.addEventListener('click', function (e) {
    if (e.target.closest('[data-mxclose]')) quit();
    else if (e.target.closest('[data-mxback]')) back();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && sheetId() !== '') { e.stopPropagation(); quit(); } }, true);

  /* ------------------------------------------------------------ đăng nhập, quên mật khẩu */
  function needLogin(why) { if (A.token()) return false; openLogin(why); return true; }
  /* Ô mã mời khi tạo tài khoản (bằng mật khẩu, Google hay Apple), chỉ hiện trên máy chưa từng có tài khoản */
  function codeField() {
    return localStorage.getItem('mxh-had') || pendingInvite ? '' : '<label>' + L('Mã mời (nếu có)') + '<input name="ma" maxlength="12" autocomplete="off" autocapitalize="characters" value="' + esc((A.invited() || {}).code || '') + '" placeholder="' + esc(L('Người mời bạn sẽ được Hạt')) + '"></label>';
  }
  async function codeSave(f) {
    if (!f.ma) return;
    var ma = f.ma.value.trim().toUpperCase(), old = A.invited();
    if (ma === ((old && old.code) || '')) return;
    if (ma && !(/^[A-Z0-9]{4,12}$/.test(ma) && (await A.get('/refer/check/' + ma)).ok)) throw new Error(L('Mã mời chưa đúng. Bạn xem lại, hoặc để trống ô này.'));
    A.setInvited(ma);
  }
  /* Hai trang công khai ở gốc repo; Google bắt buộc có và phải mở được khi chưa đăng nhập. */
  function legal() {
    var one = function (dir, t) { return '<a href="https://toankkk.github.io/ykien-app/' + dir + '/?lang=' + lang() + '" target="_blank" rel="noopener">' + L(t) + '</a>'; };
    return '<p class="mx-mut mx-small" style="text-align:center">' + one('quyen-rieng-tu', 'Quyền riêng tư') + ' · ' + one('dieu-khoan', 'Điều khoản sử dụng') + ' · ' + one('an-toan-tre-em', 'An toàn cho trẻ em') + '</p>';
  }
  /* Hai store bắt buộc: người dùng đồng ý điều khoản trước khi đăng bài đầu tiên */
  function agree(bt) { return '<p class="mx-mut mx-small">' + L('Bấm “{x}” là bạn đồng ý với Điều khoản sử dụng và Quyền riêng tư của Zoyume (link ở cuối bảng này). Zoyume không chấp nhận nội dung khiêu dâm, quấy rối, lừa đảo.', { x: L(bt) }) + '</p>'; }
  function openLogin(why, tab) {
    tab = tab || (localStorage.getItem('mxh-had') ? 'in' : 'up');
    var inv = pendingInvite;
    var b = sheet(
      (inv ? '<div class="mx-note">' + L('💌 <b>{x}</b> mời bạn vào vòng {c} trên Zoyume. Đăng nhập hoặc tạo tài khoản để nhận lời mời.', { x: esc(inv.user.name), c: ctag(inv.circle) }) + '</div>' : '') +
      '<p class="mx-mut">' + esc(why || L('Một tài khoản dùng cho cả game Nhanh và Đúng lẫn Zoyume. Người thân thấy bài của bạn, bạn thấy bài của người thân.')) + '</p>' +
      (pendingOauth ? '' : A.oauthBtns(A.oauthList(), 'in')) +
      '<div class="mx-tabs"><button data-mxtab="up" class="' + (tab === 'up' ? 'on' : '') + '">' + L('Tạo tài khoản') + '</button><button data-mxtab="in" class="' + (tab === 'in' ? 'on' : '') + '">' + L('Đăng nhập') + '</button></div>' +
      '<form class="mx-form" id="mxLogin">' +
      (tab === 'up' ? '<label>' + L('Tên hiển thị') + '<input name="name" maxlength="40" autocomplete="name" placeholder="' + esc(L('Ví dụ: Mẹ Lan, Toàn')) + '" required></label>' : '') +
      '<label>' + L('Số điện thoại hoặc tên đăng nhập') + '<input name="username" maxlength="30" autocomplete="username" inputmode="text" placeholder="0901234567" required></label>' +
      '<label>' + L('Mật khẩu') + '<input name="password" type="password" minlength="6" autocomplete="' + (tab === 'up' ? 'new-password' : 'current-password') + '" placeholder="' + esc(L('Ít nhất 6 ký tự')) + '" required></label>' +
      (tab === 'up' ? codeField() + agree('Tạo tài khoản') : '') +
      '<button class="mx-btn" type="submit">' + L(tab === 'up' ? 'Tạo tài khoản' : 'Đăng nhập') + '</button></form>' +
      (tab === 'in' ? '<button class="mx-lnk" id="mxForgot" style="display:block;margin:6px auto 0">' + L('Quên mật khẩu?') + '</button>' : '') +
      '<p class="mx-mut mx-small">' + L('Số điện thoại chỉ dùng làm tên đăng nhập để người thân tìm thấy bạn. Zoyume không gửi tin nhắn quảng cáo.') + '</p>' + legal(),
      { title: L(tab === 'up' ? 'Tham gia Zoyume' : 'Đăng nhập'), id: 'login', keep: sheetId() === 'login', focus: A.oauthList().length && !pendingOauth ? '' : 'input' });
    $('#mxLogin', b).onsubmit = async function (e) {
      e.preventDefault();
      var f = e.target, bt = $('button', f), po = pendingOauth; busy(bt, true);
      try {
        var body = { username: f.username.value.trim(), password: f.password.value };
        if (tab === 'up') body.name = f.name.value.trim();
        await codeSave(f);
        var r = await A.post(tab === 'up' ? '/register' : '/login', body);
        A.setAuth(r); localStorage.setItem('mxh-had', '1');
        toast(tab === 'up' ? L('Chào mừng {x} tới Zoyume!', { x: r.user.name }) : L('Chào {x}!', { x: r.user.name }));
        close(); if (po) await linkOauth(po); await afterLogin();
        if (r.recoveryCode) showRecovery(r.recoveryCode);
      } catch (x) { err(x); busy(bt, false); }
    };
    b.querySelectorAll('[data-mxtab]').forEach(function (x) { x.onclick = function () { openLogin(why, x.dataset.mxtab); }; });
    var fg = $('#mxForgot', b); if (fg) fg.onclick = function () { openRecover($('#mxLogin', b).username.value.trim()); };
  }
  /* ------------------------------------------------------------ Google, Apple (nút và đường đi ở mxh-api.js) */
  var pendingOauth = null, oauthBusy = false; /* người đã có tài khoản: đăng nhập bằng mật khẩu xong thì nối luôn */
  async function linkOauth(id) {
    try { var r = await A.post('/me/oauth', id); if (me) me.signin = r.signin; toast(L('Đã nối với {x}. Lần sau bạn bấm nút {x} là vào.', { x: A.oauthName(id.provider) })); } catch (x) { err(x); }
  }
  async function oauthBack() {
    var o = A.oauthTake(); if (!o) return;
    if (o.error) { if (!/cancel|denied/.test(o.error)) toast(L('Có lỗi, bạn thử lại nhé')); return o.act === 'in' ? openLogin() : openMe(); }
    if (o.act === 'link') { await linkOauth(o.id); return openMe(); }
    if (o.act === 'del') return openDelete(o.id);
    oauthBusy = true;
    sheet('<p class="mx-mut">' + L('Đang tải…') + '</p>', { title: L('Đăng nhập'), id: 'oauth' });
    try {
      var r = await A.post('/oauth', o.id);
      if (r.fresh) openFresh(o, r.name || o.name); else await oauthIn(r, o.next);
    } catch (x) { err(x); openLogin(); }
    oauthBusy = false;
  }
  async function oauthIn(r, next) {
    A.setAuth(r); localStorage.setItem('mxh-had', '1');
    if (next) { topWin().location.href = next; return; }
    toast(L(r.created ? 'Chào mừng {x} tới Zoyume!' : 'Chào {x}!', { x: r.user.name }));
    close(); await afterLogin();
  }
  function openFresh(o, name) {
    var p = A.oauthName(o.id.provider);
    var b = sheet('<p>' + L('Đây là lần đầu bạn vào Zoyume bằng {x}.', { x: p }) + '</p>' +
      '<form class="mx-form" id="mxFresh"><label>' + L('Tên hiển thị') + '<input name="name" maxlength="40" autocomplete="name" placeholder="' + esc(L('Ví dụ: Mẹ Lan, Toàn')) + '" value="' + esc(name || '') + '" required></label>' +
      codeField() + agree('Tạo tài khoản mới') + '<button class="mx-btn" type="submit">' + L('Tạo tài khoản mới') + '</button></form>' +
      '<h4 class="mx-h4">' + L('Bạn đã có tài khoản Zoyume?') + '</h4><p class="mx-mut">' + L('Đăng nhập bằng mật khẩu một lần để nối với {x}. Bài đăng, người thân và Hạt của bạn giữ nguyên.', { x: p }) + '</p>' +
      '<button class="mx-btn ghost" id="mxHave" style="width:100%">' + L('Tôi đã có tài khoản') + '</button>' + legal(), { title: L('Vào bằng {x}', { x: p }), id: 'fresh', keep: true });
    $('#mxFresh', b).onsubmit = async function (e) {
      e.preventDefault(); var bt = $('button', this); busy(bt, true);
      try { await codeSave(this); await oauthIn(await A.post('/oauth', Object.assign({ create: true, name: this.name.value.trim() }, o.id)), o.next); } catch (x) { err(x); busy(bt, false); }
    };
    $('#mxHave', b).onclick = function () { pendingOauth = o.id; openLogin(L('Đăng nhập bằng mật khẩu một lần để nối với {x}. Bài đăng, người thân và Hạt của bạn giữ nguyên.', { x: p }), 'in'); };
  }
  function openRecover(user) {
    backTo.login = function () { openLogin(null, 'in'); };
    var b = sheet(
      '<form class="mx-form" id="mxRec"><label>' + L('Số điện thoại hoặc tên đăng nhập') + '<input name="username" maxlength="30" autocomplete="username" value="' + esc(user || '') + '" required></label>' +
      '<p class="mx-mut mx-small">' + L('Cách 1: nhờ người thân. Zoyume gửi mã 6 số tới người trong vòng Gia đình, Họ hàng của bạn. Bạn gọi điện hỏi mã.') + '</p>' +
      '<button class="mx-btn ghost" type="button" id="mxAsk">' + L('Gửi mã cho người thân') + '</button>' +
      '<p class="mx-mut mx-small">' + L('Cách 2: nhập mã khôi phục 12 ký tự bạn đã lưu khi tạo tài khoản.') + '</p>' +
      '<label>' + L('Mã 6 số hoặc mã khôi phục') + '<input name="code" maxlength="20" autocomplete="one-time-code" required></label>' +
      '<label>' + L('Mật khẩu mới') + '<input name="password" type="password" minlength="6" autocomplete="new-password" placeholder="' + esc(L('Ít nhất 6 ký tự')) + '" required></label>' +
      '<button class="mx-btn" type="submit">' + L('Đặt mật khẩu mới') + '</button></form>',
      { title: L('Lấy lại mật khẩu'), id: 'recover', focus: user ? 'input[name=code]' : 'input' });
    var f = $('#mxRec', b);
    $('#mxAsk', b).onclick = async function () {
      var u = f.username.value.trim(); if (!u) return toast(L('Bạn nhập tên đăng nhập trước nhé'));
      busy(this, true);
      try { var r = await A.post('/recover/ask', { username: u }); toast(r.message); f.code.focus(); } catch (x) { err(x); }
      busy(this, false);
    };
    f.onsubmit = async function (e) {
      e.preventDefault(); var bt = $('button[type=submit]', f); busy(bt, true);
      try {
        var r = await A.post('/recover', { username: f.username.value.trim(), code: f.code.value.trim(), password: f.password.value });
        A.setAuth(r); localStorage.setItem('mxh-had', '1'); toast(L('Đã đặt mật khẩu mới'));
        close(); await afterLogin();
        if (r.recoveryCode) showRecovery(r.recoveryCode);
      } catch (x) { err(x); busy(bt, false); }
    };
  }
  function showRecovery(code) {
    var b = sheet('<p>' + L('Chụp màn hình hoặc chép mã này cất đi. Khi quên mật khẩu mà không nhờ được người thân, mã này giúp bạn vào lại tài khoản. Mỗi mã dùng được một lần.') + '</p>' +
      '<div class="mx-code">' + esc(code) + '</div><div class="mx-row"><button class="mx-btn ghost" id="mxCopy">' + L('Chép mã') + '</button><button class="mx-btn" data-mxclose>' + L('Tôi đã lưu mã') + '</button></div>',
      { title: L('Mã khôi phục của bạn'), id: 'rcode' });
    $('#mxCopy', b).onclick = async function () { try { await navigator.clipboard.writeText(code); toast(L('Đã chép')); } catch (e) { prompt(L('Chép mã'), code); } };
  }
  async function afterLogin() {
    await refreshMe();
    connectLive();
    if (pendingInvite) openJoin();
    else if (localStorage.getItem('mxh-ma-hat')) nhanHat();
    rerenderFeed(true);
  }

  /* ------------------------------------------------------------ link mời */
  var pendingInvite = null;
  async function readInvite() {
    var code = null, w = topWin();
    try { code = new URL(w.location.href).searchParams.get('moi'); } catch (e) {}
    if (!code) code = localStorage.getItem('mxh-moi');
    if (!code) {
      /* Link mời chung (?gt=): mời người mới tạo tài khoản một lần, đóng lại thì vẫn xem app bình thường */
      var fe = window.frameElement; if (fe && !fe.closest('#yk-full')) return; /* khung nhỏ nằm khuất trong màn game */
      var g = !A.token() && !localStorage.getItem('mxh-had') && !sheetId() && A.invitedOnce();
      if (g && /^(fb|link|moi)$/.test(g.via)) openLogin(L('Bạn được mời vào Zoyume, nơi mọi người cho nhau điều mình có và chơi vui cùng nhau. Tạo tài khoản miễn phí nhé.'));
      return;
    }
    localStorage.setItem('mxh-moi', code);
    try { var u = new URL(w.location.href); if (u.searchParams.has('moi')) { u.searchParams.delete('moi'); w.history.replaceState(w.history.state, '', u.href); } } catch (e) {}
    try { pendingInvite = await A.get('/invite/' + encodeURIComponent(code)); pendingInvite.code = code; }
    catch (x) { localStorage.removeItem('mxh-moi'); toast(x.message); return; }
    if (A.token()) { if (me && pendingInvite.user.id === me.user.id) { localStorage.removeItem('mxh-moi'); pendingInvite = null; return; } openJoin(); }
    else if (!oauthBusy && !/^(oauth|fresh|login)$/.test(sheetId())) openLogin();
  }
  function openJoin() {
    var inv = pendingInvite; if (!inv) return;
    var b = sheet('<div class="mx-center">' + av(inv.user, 72) + '<h3>' + esc(inv.user.name) + '</h3><p>' + L('{x} mời bạn vào vòng {c} của họ.', { x: '', c: ctag(inv.circle) }).trim() + '</p></div>' +
      '<p class="mx-lbl">' + L('Bạn xếp {x} vào vòng nào của mình?', { x: esc(inv.user.name) }) + '</p>' + circleChips('jc', inv.circle, { noSelf: true, noWorld: true }) +
      '<div class="mx-row"><button class="mx-btn" id="mxJoinOk">' + L('Đồng ý kết nối') + '</button><button class="mx-btn ghost" id="mxJoinNo">' + L('Để sau') + '</button></div>', { title: L('Lời mời'), id: 'join' });
    $('#mxJoinOk', b).onclick = async function () {
      busy(this, true);
      try { var jn = await A.post('/links/join', { code: inv.code, circle: picked(b, 'jc') }); toast(L(jn.status === 'pending' ? 'Link này đã có người dùng hoặc đã cũ, nên app gửi lời mời kết nối. Chờ {x} đồng ý nhé.' : 'Đã kết nối với {x}', { x: inv.user.name })); localStorage.removeItem('mxh-moi'); pendingInvite = null; links = null; todayAt = 0; close(); rerenderFeed(true); }
      catch (x) { err(x); busy(this, false); }
    };
    $('#mxJoinNo', b).onclick = function () { localStorage.removeItem('mxh-moi'); pendingInvite = null; close(); };
  }
  /* App cài từ APK chạy ở địa chỉ nội bộ (localhost), link gửi người khác phải là địa chỉ web công khai */
  var PUBLIC_URL = 'https://toankkk.github.io/ykien-app/choi-thu/';
  function publicUrl() {
    var w = topWin(), u;
    try { u = new URL(w.location.href); } catch (e) { u = new URL(location.href); }
    if (isNative() || /^(localhost|127\.)/.test(u.hostname) && !localStorage.getItem('mxh-srv')) u = new URL(PUBLIC_URL);
    u.search = ''; u.hash = ''; return outUrl(u);
  }
  /* App đang dùng tiếng Anh: link đi qua moi/en/zoyume.html để Facebook, Zalo hiện ảnh và chữ tiếng Anh, rồi chuyển vào app */
  function outUrl(u) { if (lang() === 'en') u.pathname = u.pathname.replace(/[^/]*$/, 'moi/en/zoyume.html'); return u; }
  function inviteUrl(code) { var u = publicUrl(); u.searchParams.set('moi', code); return u.href; }
  /* Mỗi vòng một lời mời riêng, nói đúng việc hai người sẽ làm cùng nhau ở vòng đó */
  var MOI = {
    family: '{x} mời bạn vào vòng Gia đình trên Zoyume, để cả gia đình báo bình an, giữ ảnh và nhớ ngày của nhau: ',
    clan: '{x} mời bạn vào vòng Họ hàng trên Zoyume, để cả họ có chung gia phả, nhớ ngày giỗ và gọi nhau cho đúng: ',
    friends: '{x} mời bạn vào vòng Bạn thân trên Zoyume, để rủ nhau ăn gì, chơi game và chia tiền cho gọn: ',
    colleagues: '{x} mời bạn vào vòng Đồng nghiệp trên Zoyume, để chọn chỗ ăn trưa, chia tiền và giải lao vài phút: '
  };
  async function shareInvite(circle, btn) {
    busy(btn, true);
    try {
      var r = await A.get('/links/code?circle=' + circle), url = A.gt(inviteUrl(r.code), 'vong');
      var text = L(MOI[circle] || '{x} mời bạn vào vòng {c} trên Zoyume, nơi cả gia đình chia sẻ điều tốt và chơi đố vui cùng nhau: ', { x: r.user.name, c: cn(circle) });
      if (navigator.share) { try { await navigator.share({ title: L('Lời mời Zoyume'), text: text, url: url }); busy(btn, false); return; } catch (e) { if (e && e.name === 'AbortError') { busy(btn, false); return; } } }
      try { await navigator.clipboard.writeText(text + url); toast(L(circle === 'friends' || circle === 'colleagues' ? 'Đã chép link mời. Bạn dán vào Zalo gửi đi nhé.' : 'Đã chép link mời. Bạn dán vào Zalo gửi người thân nhé.')); }
      catch (e) { prompt(L('Chép link này gửi qua Zalo:'), url); }
    } catch (x) { err(x); }
    busy(btn, false);
  }

  /* ------------------------------------------------------------ mời bạn mới, nhận Hạt */
  async function openRefer(keep) {
    if (needLogin(L('Đăng nhập để mời bạn mới và nhận Hạt.'))) return;
    backTo.refer = function () { openRefer(true); };
    var b = sheet('<p class="mx-mut">' + L('Đang tải…') + '</p>', { title: L('Mời bạn mới, nhận Hạt'), id: 'refer', keep: keep });
    try {
      var r = await A.get('/refer'), n = r.rule; A.setCode(r.code);
      if (sheetId() !== 'refer') return;
      var url = function (via) { return A.gt(publicUrl().href, via); };
      var text = L('Vào Zoyume với mình nhé! Cho nhau những thứ mình có, chơi đố vui cùng cả gia đình. Mã mời của mình: {x}', { x: r.code });
      b.innerHTML = '<div class="mx-note">' + L('Bạn mới tạo tài khoản: bạn được <b>{a} Hạt</b>. Hôm khác bạn ấy vào lại: thêm <b>{b} Hạt</b>.', { a: n.join, b: n.back }) + '<br><small>' + L('Gửi qua Zalo, Facebook, Messenger hay tin nhắn đều được. Link đã có sẵn mã của bạn.') + '</small></div>' +
        '<div class="mx-row"><button class="mx-btn" data-rf="moi" style="background:#0068ff">' + L('Gửi Zalo, tin nhắn') + '</button><button class="mx-btn" data-rf="fb" style="background:#1877f2">' + L('Chia sẻ Facebook') + '</button></div>' +
        '<button class="mx-btn ghost" data-rf="link" style="width:100%">🔗 ' + L('Chép link mời') + '</button>' +
        '<p class="mx-lbl">' + L('Mã mời của bạn, để bạn mới gõ khi tạo tài khoản') + '</p><div class="mx-code">' + esc(r.code) + '</div>' +
        '<h4 class="mx-h4">' + L('Bạn đã mời {n} người, nhận {h} Hạt', { n: r.count, h: r.hat }) + '</h4>' +
        (r.people.length ? '<div class="mx-plist" style="grid-template-columns:1fr">' + r.people.map(function (p) {
          return '<button class="mx-pl" data-mxu="' + p.user.id + '">' + av(p.user, 40) + '<div><b>' + esc(p.user.name) + '</b><div class="mx-mut mx-small">' + (p.hat ? L('+{n} Hạt', { n: p.hat }) : L('Chưa tính Hạt')) + (p.wait ? ' · ' + L('thêm {n} khi bạn ấy vào lại hôm khác', { n: n.back }) : '') + ' · ' + ago(p.at) + '</div></div></button>';
        }).join('') + '</div>' : '<p class="mx-mut">' + L('Chưa có ai. Gửi link cho một người bạn quý nhé.') + '</p>') +
        '<p class="mx-mut mx-small">' + (r.left ? '' : L('Bạn đã tới giới hạn, tạm thời mời thêm chưa có Hạt.') + ' ') + L('Tính Hạt cho tối đa {d} bạn mỗi ngày, {m} bạn mỗi 30 ngày. Máy đã từng có tài khoản Zoyume thì không tính là bạn mới.', { d: n.perDay, m: n.perMonth }) + '</p>';
      b.querySelectorAll('[data-rf]').forEach(function (x) {
        x.onclick = async function () {
          var via = x.dataset.rf, u = url(via);
          if (via === 'fb') return void window.open('https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(u), '_blank', 'noopener');
          if (via === 'moi' && navigator.share) { try { return await navigator.share({ title: L('Lời mời Zoyume'), text: text, url: u }); } catch (e) { if (e && e.name === 'AbortError') return; } }
          try { await navigator.clipboard.writeText(text + ' ' + u); toast(L('Đã chép link mời. Bạn dán vào Zalo, Facebook hay tin nhắn đều được.')); } catch (e) { prompt(L('Chép link này:'), u); }
        };
      });
    } catch (x) { b.innerHTML = '<p class="mx-mut">' + esc(x.message) + '</p>'; }
  }
  addEventListener('mxh-refer', function (e) { toast(L('Đã báo cho {x} biết bạn vào Zoyume', { x: e.detail.by })); });

  /* ------------------------------------------------------------ tài khoản của tôi */
  async function refreshMe() {
    if (!A.token()) { document.documentElement.classList.remove('mx-elder'); me = null; todayD = null; counts = { n: 0, m: 0, i: 0, w: 0 }; paintBadges(); paintToday(); return; }
    try {
      var fam0 = famN(); me = await A.get('/me'); meAt = Date.now(); A.setUser(me.user); window.MXH.me = me; if (window.PHONGCACH) window.PHONGCACH.fromServer(me); document.documentElement.classList.toggle('mx-elder', !!me.elder); if ((fam0 > 0) !== (famN() > 0) && Y.view === 'home') Y.render();
      counts = { n: me.unreadNotifs, m: me.unreadMessages + (me.unreadGroups || 0), i: me.pendingInvites, w: me.unreadWork || 0 };
      /* Lời chào ở trang chủ dùng tên thật thay cho tên mẫu */
      var su = Y.S && Y.S.user;
      if (su && (!su.name || su.name === 'Alex') && su.name !== me.user.name) { su.name = me.user.name; if (Y.view === 'home') Y.render(); }
      if (Date.now() - todayAt > 600000) { todayAt = Date.now(); todayD = await A.get('/today'); }
    } catch (e) { /* mất mạng: giữ nguyên */ }
    paintBadges(); paintToday(); paintHC(); loadPeace();
  }
  /* Quay lại app: đang nối trực tiếp thì mọi thay đổi đã tự tới, khỏi hỏi lại trong vòng 1 phút */
  var meAt = 0, dropped = false;
  function softMe() { if (Date.now() - meAt > (liveOn() ? 60000 : 5000)) refreshMe(); }
  function liveOn() { return !!(sock && sock.connected); }
  function poll() {
    clearTimeout(pollT);
    pollT = setTimeout(async function () { if (document.visibilityState === 'visible' && A.token()) await refreshMe(); poll(); }, liveOn() ? 300000 : 45000);
  }

  /* ------------------------------------------------------------ cập nhật tức thì (Socket.IO) */
  var sock = null, ioLoading = null, liveT = 0;
  function loadIo() {
    if (window.io) return Promise.resolve();
    if (!ioLoading) ioLoading = new Promise(function (ok, no) { var s = document.createElement('script'); s.src = new URL('../socket.io.min.js', HERE).href; s.onload = ok; s.onerror = no; document.head.appendChild(s); });
    return ioLoading;
  }
  async function connectLive() {
    if (!A.token()) { if (sock) { sock.disconnect(); sock = null; } return; }
    if (sock) return;
    try { await loadIo(); } catch (e) { return; }
    if (!A.token() || sock) return;
    sock = window.io(A.base, { transports: ['websocket'], query: { token: A.token(), mxh: '1' }, reconnectionDelayMax: 30000 });
    sock.on('mxh', onLive);
    sock.on('mxh-rtc', onRtc);
    sock.on('disconnect', function () { dropped = true; });
    /* Nối lại sau khi rớt mạng: hỏi một lượt những gì có thể đã lỡ */
    sock.on('connect', function () { poll(); if (!dropped) return; dropped = false; freshFeed(); refreshMe(); if (curChat) curChat.load(); window.dispatchEvent(new CustomEvent('mxh-online')); });
  }
  /* Nhiều tin tới dồn dập thì tải gộp, mỗi giây nhiều nhất một lần */
  var chatT = 0, chatAt = 0;
  function loadChatSoon() {
    if (chatT) return;
    chatT = setTimeout(function () { chatT = 0; chatAt = Date.now(); if (curChat) curChat.load(); }, Math.max(0, chatAt + 1000 - Date.now()));
  }
  function onLive(d) {
    d = d || {};
    if (d.type === 'fam') { window.dispatchEvent(new CustomEvent('ykfam', { detail: d })); return; }
    if (d.type === 'ho') { window.dispatchEvent(new CustomEvent('ykho', { detail: d })); return; }
    if (d.type === 'post') return freshFeed();
    window.dispatchEvent(new CustomEvent('mxlive', { detail: d }));
    var here = curChat && ((d.type === 'message' && curChat.id === 'th:' + d.from) || (d.type === 'group' && curChat.id === 'gr:' + d.groupId));
    /* Tin nhắn, thông báo mới: tự cộng số trên chuông, không hỏi lại máy chủ mỗi lần */
    if (d.type === 'message' || d.type === 'group') { if (!here && !d.quiet) { counts.m++; if (d.work || d.type === 'message' && isMate(d.from)) counts.w++; paintBadges(); } }
    else if (d.type === 'notif' && d.kind !== 'accepted' && d.kind !== 'invite') { counts.n++; paintBadges(); }
    else if (d.type !== 'peace') { clearTimeout(liveT); liveT = setTimeout(refreshMe, 300); }
    if (d.kind === 'refer' || d.kind === 'hat') try { topWin().nvdWallet(); } catch (e) {} /* Hạt vừa được cộng ở máy chủ */
    if (d.kind === 'call' && d.room) showRing(d);
    if (d.type === 'peace') loadPeace(true);
    if (here) loadChatSoon();
    var sid = sheetId();
    if (d.type === 'notif') {
      cacheAt = {};
      if (sid === 'notifs') openNotifs(true);
      if (d.postId && sid === 'cm:' + d.postId) openComments(d.postId, true);
      if (d.kind === 'accepted' || d.kind === 'invite') { links = null; todayAt = 0; }
    }
    if (sid === 'msgs' && (d.type === 'message' || d.type === 'group')) openMsgs(true);
  }

  /* ------------------------------------------------------------ đầu trang: avatar, chuông, tin nhắn */
  function num9(n) { return n ? (n > 9 ? '9+' : String(n)) : ''; }
  function badge(n) { return n ? '<i class="mx-bd">' + (n > 9 ? '9+' : n) + '</i>' : ''; }
  function hdrHtml() {
    var u = A.user();
    return '<button class="mx-hb" data-mx="people" aria-label="' + esc(L('Người thân')) + '">👥' + badge(counts.i) + '</button>' +
      '<button class="mx-hb" data-mx="notifs" aria-label="' + esc(L('Thông báo')) + '">🔔' + badge(counts.n) + '</button>' +
      '<button class="mx-hb" data-mx="msgs" aria-label="' + esc(L('Tin nhắn')) + '">💬' + badge(counts.m) + '</button>' +
      '<button class="mx-hb mx-me" data-mx="me" aria-label="' + esc(L(u ? 'Hồ sơ của tôi' : 'Đăng nhập')) + '">' + (u ? av(u, 30) : L('Đăng nhập')) + '</button>';
  }
  function paintBadges() {
    var h = $('#hdr');
    if (h) { var g = $('.mx-hd', h); if (!g) { g = document.createElement('span'); g.className = 'mx-hd'; h.prepend(g); } g.innerHTML = hdrHtml(); }
    var fab = $('#mxFab'); if (!fab) { fab = document.createElement('div'); fab.id = 'mxFab'; document.body.appendChild(fab); }
    fab.innerHTML = '<button data-cn="give">🎁 ' + L('Tôi muốn cho') + '</button><button data-cn="need">🙋 ' + L('Tôi cần') + '</button>';
    var c = { n: counts.n, m: counts.m, i: counts.i, w: counts.w, user: A.user() };
    window.MXH.counts = c;
    document.querySelectorAll('[data-cvn]').forEach(function (x) { x.textContent = num9(c.w); }); /* số tin Công việc chưa đọc: cột trái, màn Thêm */
    try { window.parent !== window && window.parent.dispatchEvent(new CustomEvent('mxh-counts', { detail: c })); } catch (e) {}
  }
  new MutationObserver(function () {
    var h = $('#hdr'); if (h && !$('.mx-hd', h)) paintBadges();
    var t = $('.rgtoday'); if (t && !$('.mx-today', t)) { var h2 = $('h2', t); var d = document.createElement('div'); d.className = 'mx-today'; h2 ? h2.after(d) : t.prepend(d); paintToday(); }
    ringPanel();
  }).observe(document.body, { childList: true, subtree: true });

  /* ------------------------------------------------------------ "Hôm nay" từ người thân thật */
  function todayHtml() {
    if (!A.token()) return '';
    var RG = Y.RG || {}, out = [];
    function item(ic, ring, text, sub, attr) {
      var rc = (RG[ring] && RG[ring].c) || '#2f7a4a';
      out.push('<button class="rgt" ' + attr + ' style="--rc:' + rc + '"><span class="ic">' + ic + '</span><span class="tx">' + esc(text) + (sub ? '<small>' + esc(sub) + '</small>' : '') + '</span></button>');
    }
    if (counts.i) item('💌', 'f', L('{x} lời mời kết nối đang chờ', { x: counts.i }), '', 'data-mx="people"');
    var d = todayD || { birthdays: [], quiet: [] };
    d.birthdays.forEach(function (b) {
      var t = b.days === 0 ? L('Sinh nhật {x} hôm nay 🎂', { x: b.user.name }) : b.days === 1 ? L('Sinh nhật {x} ngày mai', { x: b.user.name }) : L('Sinh nhật {x} còn {d} ngày', { x: b.user.name, d: b.days });
      item('🎂', C2RING[b.circle] || 'f', t, L('Gửi lời chúc'), 'data-mxbday="' + b.user.id + '"');
    });
    d.quiet.forEach(function (q) { item('💬', C2RING[q.circle] || 'f', L('Đã {d} ngày chưa nhắn với {x}', { d: q.days, x: q.user.name }), L('Hỏi thăm một câu nhé'), 'data-mxquiet="' + q.user.id + '"'); });
    return out.join('');
  }
  function paintToday() { var el = $('.mx-today'); if (el) { var h = todayHtml(); if (el.innerHTML !== h) el.innerHTML = h; } }
  function nameOf(uid) {
    var d = todayD || { birthdays: [], quiet: [] }, all = d.birthdays.concat(d.quiet).map(function (x) { return x.user; }).concat(accepted().map(function (m) { return m.user; }));
    var u = all.filter(function (x) { return x.id === uid; })[0]; return u ? u.name : '';
  }

  /* ------------------------------------------------------------ người thân thật trong từng vòng */
  var RINGV = { famstart: 'family', famp: 'family', famc: 'family', clanstart: 'clan', clan: 'clan', bf: 'friends', co: 'colleagues', banbe: 'both' };
  var ringBusy = false;
  function ringPanel() {
    var c = RINGV[Y.view], m = $('#main');
    if (!c || !m || $('#mxRing', m)) return;
    var d = document.createElement('section'); d.id = 'mxRing'; d.className = 'mx-ring'; d.dataset.c = c;
    var band = $('.rtstrip.grid', m) || $('.rband', m); band ? band.after(d) : m.prepend(d); /* Gia đình: người trong vòng đứng sau lưới tiện ích */
    fillRing(d, c);
  }
  /* Màn chung Bạn bè & Đồng nghiệp: mặt mọi người ở cả hai vòng; mời thì vẫn chọn vòng, vì ai xem được bài và hồ sơ theo từng vòng */
  async function fillBoth(d) {
    var mut = function (x) { return '<p class="mx-mut mx-small">' + x + '</p>'; };
    if (!A.token()) { d.innerHTML = mut(L('Đăng nhập để thấy bạn bè, đồng nghiệp của bạn ở đây.')) + '<button class="mx-btn sm" data-mx="login">' + L('Tạo tài khoản / Đăng nhập') + '</button>'; return; }
    if (!links) { d.innerHTML = mut(L('Đang tải…')); try { await ensureLinks(); } catch (e) { d.innerHTML = mut(esc(e.message)); return; } if (!d.isConnected) return; }
    var seen = {}, ms = accepted().filter(function (m) { return (m.circle === 'friends' || m.circle === 'colleagues') && !seen[m.user.id] && (seen[m.user.id] = 1); });
    d.innerHTML = (ms.length ? '<div class="mx-strip">' + ms.map(function (m) { return '<button data-mxu="' + m.user.id + '">' + av(m.user, 48) + '<span class="n">' + esc(m.user.name) + '</span></button>'; }).join('') + '</div>' : mut(L('Chưa có ai ở đây. Mời một người để bắt đầu nhé.'))) +
      '<div class="mx-row"><button class="mx-btn sm" data-mxmoi="friends">💛 ' + L('Mời bạn bè') + '</button><button class="mx-btn sm" data-mxmoi="colleagues">👔 ' + L('Mời đồng nghiệp') + '</button></div>';
  }
  async function fillRing(d, c) {
    /* Gia đình: nhật ký và ước mơ của nhà thay cho "Bảng tin vòng này" và "Gửi tương lai" (người dùng chốt 28/12/2026) */
    var K = window.YKC, home = '', nw = 0;
    if (c === 'family' && K && $('.rtstrip.grid')) home = ' '; /* Nhật ký, Ước mơ đã có ô trong lưới, không lặp lại */
    else if (c === 'family' && K) { nw = K.jrNew(); home = '<button class="mx-btn sm" data-jrgo="f">💌 ' + esc(Y.t('jrf')) + badge(nw) + '</button><button class="mx-btn sm ghost" data-go="uocmo">✨ ' + esc(Y.t('rt_uoc')) + '</button>'; }
    if (c === 'both') return fillBoth(d);
    var head = '<h3>' + CM[c].ic + ' ' + esc(L('Người trong vòng {x}', { x: cn(c) })) + '</h3>';
    if (!A.token()) { d.innerHTML = head + '<p class="mx-mut mx-small">' + L('Đăng nhập để thấy người thân của bạn ở đây.') + '</p><button class="mx-btn sm" data-mx="login">' + L('Tạo tài khoản / Đăng nhập') + '</button>' + (home ? '<div class="mx-row">' + home + '</div>' : ''); return; }
    if (!links) {
      d.innerHTML = head + '<p class="mx-mut mx-small">' + L('Đang tải…') + '</p>';
      if (ringBusy) return; ringBusy = true;
      try { await ensureLinks(); } catch (e) { ringBusy = false; d.innerHTML = head + '<p class="mx-mut mx-small">' + esc(e.message) + '</p>' + (home ? '<div class="mx-row">' + home + '</div>' : ''); return; }
      ringBusy = false;
      if (!d.isConnected) return;
    }
    var ms = accepted().filter(function (m) { return m.circle === c || (c === 'clan' && m.circle === 'family'); });
    d.innerHTML = head + (ms.length ? '<div class="mx-strip">' + ms.map(function (m) { return '<button data-mxu="' + m.user.id + '">' + av(m.user, 48) + '<span class="n">' + esc(m.user.name) + '</span></button>'; }).join('') + '</div>'
      : '<p class="mx-mut mx-small">' + L('Chưa có ai trong vòng này. Mời người thân để thấy nhau ở đây.') + '</p>') +
      '<div class="mx-row">' + home + (ms.length ? '<button class="mx-btn sm" data-mxringchat="' + c + '">' + L('💬 Nhóm chat vòng này') + '</button>' : '') + (home ? '' : '<button class="mx-btn sm ghost" data-mxringfeed="' + c + '">' + L('📰 Bảng tin vòng này') + '</button>') + '<button class="mx-btn sm" data-mxmoi="' + c + '">' + L('🔗 Mời vào vòng') + '</button>' + (home ? '' : '<button class="mx-btn sm ghost" data-ht="c:' + c + '">' + L('💌 Gửi tương lai') + '</button>') + '</div>';
  }

  /* ------------------------------------------------------------ bảng tin ở trang chủ */
  function feedShell() {
    var u = A.user();
    return '<section class="mx-feed" aria-label="' + esc(L('📰 Bảng tin người thân')) + '">' +
      '<div class="mx-fh"><h2>' + L('📰 Bảng tin người thân') + '</h2><button class="mx-lnk" data-mx="people">' + L('👥 Người thân') + badge(counts.i) + '</button></div>' +
      '<div id="mxHC">' + hcHtml() + '</div>' +
      '<button class="mx-comp" data-mx="compose">' + (u ? av(u, 38) : '<span class="mx-av" style="width:38px;height:38px;background:#ccc">🙂</span>') + '<span>' + L('Chia sẻ một điều tốt hôm nay…') + '</span><i>📷</i></button>' +
      '<div class="mx-filt">' + [['all', L('✨ Tất cả')]].concat(CIR.map(function (c) { return [c.k, c.ic + ' ' + (c.k === 'self' ? L('Của tôi') : cn(c.k))]; })).map(function (x) {
        return '<button data-mxf="' + x[0] + '" class="' + (feedF === x[0] ? 'on' : '') + '">' + esc(x[1]) + '</button>';
      }).join('') + '</div>' +
      '<div id="mxPosts">' + (cache[feedF] || '<p class="mx-mut">' + L('Đang tải bảng tin…') + '</p>') + '</div></section>';
  }
  var _home = Y.V.home, lastLang = null;
  Y.V.home = function () {
    if (lastLang !== lang()) { if (lastLang) { cache = {}; cacheAt = {}; setTimeout(paintBadges, 0); } lastLang = lang(); }
    var h = _home(), i = h.indexOf('</section>');
    return i < 0 ? feedShell() + h : h.slice(0, i + 10) + feedShell() + h.slice(i + 10);
  };
  var loadingF = {};
  async function loadFeed(force) {
    var f = feedF, el = $('#mxPosts');
    if (!el) return;
    if (!A.token()) { cache[f] = demoFeed(); el.innerHTML = cache[f]; return; }
    if (!force && cacheAt[f] && Date.now() - cacheAt[f] < (liveOn() ? 60000 : 5000)) { if (el.innerHTML !== cache[f]) el.innerHTML = cache[f]; return; }
    if (loadingF[f]) return; loadingF[f] = 1;
    var slow = setTimeout(function () { var e = $('#mxPosts'); if (e && loadingF[f] && !cache[f]) e.innerHTML = '<p class="mx-mut">' + L('⏳ Máy chủ đang thức dậy (bản miễn phí), chờ khoảng 1 phút nhé…') + '</p>'; }, 3500);
    try {
      var q = f === 'all' ? '' : '?circle=' + f;
      var r = await A.get('/feed' + q);
      if (f === 'self') r.posts = r.posts.filter(function (p) { return p.isAuthor; });
      if (!links) { try { await ensureLinks(); } catch (e) {} }
      cache[f] = postsHtml(r.posts, f, r.days); cacheAt[f] = Date.now();
    } catch (x) {
      cache[f] = '<div class="mx-empty">😕 ' + esc(x.message) + '<br><button class="mx-btn sm" data-mxreload>' + L('Thử lại') + '</button></div>'; cacheAt[f] = 0;
    }
    clearTimeout(slow); loadingF[f] = 0;
    var el2 = $('#mxPosts'); if (el2 && feedF === f) el2.innerHTML = cache[f];
    var moi = $('.mx-moi'); if (moi) moi.remove();
  }
  /* Máy chủ báo người thân vừa đăng, sửa, xóa bài: đang xem bảng tin thì tải lại ngay.
     Đang đọc dở ở dưới thì chỉ hiện nút, không làm nhảy trang. Nhiều bài tới dồn dập thì tải gộp. */
  var feedT = 0;
  function freshFeed() {
    cacheAt = {};
    if (feedT) return;
    feedT = setTimeout(function () {
      feedT = 0;
      var el = $('#mxPosts');
      if (!el || !A.token() || document.visibilityState !== 'visible') return;
      if (loadingF[feedF]) return freshFeed();
      if (!el.offsetParent || el.getBoundingClientRect().top > 0) return loadFeed(true);
      if ($('.mx-moi')) return;
      var b = document.createElement('button'); b.className = 'mx-btn sm mx-moi'; b.textContent = L('↑ Có bài mới');
      b.onclick = function () { b.remove(); loadFeed(true); var s = $('.mx-feed'); if (s) s.scrollIntoView({ behavior: 'smooth' }); };
      el.before(b);
    }, 300 + Math.random() * 700);
  }
  function rerenderFeed(force) { if (force) { cache = {}; cacheAt = {}; } var el = $('#mxPosts'); if (el) { if (force) el.innerHTML = '<p class="mx-mut">' + L('Đang tải bảng tin…') + '</p>'; loadFeed(force); } }
  new MutationObserver(function () { var el = $('#mxPosts'); if (el && !el.dataset.mx) { el.dataset.mx = '1'; loadFeed(false); } }).observe(document.body, { childList: true, subtree: true });

  function postsHtml(posts, f, days) {
    var noLinks = links && !links.members.some(function (m) { return m.status === 'accepted'; });
    var head = '';
    days = days || 14;
    if (noLinks && f !== 'world' && f !== 'self') head = '<div class="mx-empty">' + L('👨‍👩‍👧 Bạn chưa kết nối với ai. Mời người thân vào vòng để thấy bài của nhau.') + '<br><button class="mx-btn sm" data-mx="people">' + L('Mời người thân') + '</button></div>';
    if (!posts.length) return head + (noLinks ? '' : '<div class="mx-empty">' + L('🌿 Chưa có bài mới trong {x} ngày qua. Bạn mở lời trước nhé!', { x: days }) + '<br><button class="mx-btn sm" data-mx="compose">' + L('Chia sẻ điều tốt') + '</button></div>');
    return head + posts.map(postHtml).join('') + '<div class="mx-end">' + L('🌿 Bạn đã xem hết bài mới {x} ngày qua. Nghỉ tay, gọi điện hỏi thăm ai đó nhé.', { x: days }) + '</div>';
  }
  var POSTS = {};
  function postHtml(p) {
    POSTS[p.id] = p;
    var k = KIND[p.kind] || KIND.moment;
    var who = p.kind === 'thanks' && p.toUser ? ' <span class="mx-mut">' + L('cảm ơn') + '</span> <b data-mxu="' + p.toUser.id + '">' + esc(p.toUser.name) + '</b>' : '';
    var rx = RX.map(function (r) { return '<button class="mx-rx' + (p.myReaction === r[0] ? ' on' : '') + '" data-mxr="' + r[0] + '" data-id="' + p.id + '" aria-pressed="' + (p.myReaction === r[0]) + '">' + r[1] + ' ' + L(r[2]) + '</button>'; }).join('');
    var by = p.isAuthor && p.reactedBy && p.reactedBy.length ? '<div class="mx-by">' + L('💌 {x} đã gửi cảm xúc cho bạn', { x: esc(p.reactedBy.map(function (x) { return x.name; }).slice(0, 4).join(', ')) + (p.reactedBy.length > 4 ? L(' và vài người nữa') : '') }) + '</div>' : '';
    return '<article class="mx-post" data-post="' + p.id + '"><header><button class="mx-pu" data-mxu="' + p.author.id + '">' + av(p.author, 42) + '</button><div><b data-mxu="' + p.author.id + '">' + esc(p.author.name) + '</b>' + who +
      '<div class="mx-meta">' + k[0] + ' ' + ago(p.createdAt) + ' · ' + ctag(p.circle) + (p.edited ? ' · <span class="mx-edited">' + L('đã sửa') + '</span>' : '') + '</div></div>' +
      '<button class="mx-more" data-mxmenu="' + p.id + '" aria-label="' + esc(L('Thêm')) + '">⋯</button></header>' +
      (p.text ? '<p class="mx-txt' + (p.text.length < 90 && !p.image ? ' big' : '') + '">' + esc(p.text) + '</p>' : '') +
      (p.image ? '<img class="mx-img" src="' + esc(src(p.image)) + '" alt="' + esc(L('Ảnh của {x}', { x: p.author.name })) + '" loading="lazy">' : '') + by +
      '<footer>' + rx + '<button class="mx-rx" data-mxc="' + p.id + '">💬 ' + (p.comments ? p.comments + ' ' : '') + L('Bình luận') + '</button></footer></article>';
  }
  /* Chưa đăng nhập: không bày bài mẫu giả nữa (đánh giá lần 6), chỉ giải thích bảng tin là gì. */
  function demoFeed() {
    return '<div class="mx-note mx-intro"><b>' + L('📰 Bảng tin của người thân') + '</b><br>' +
      L('Ở đây bạn thấy ảnh, lời cảm ơn, điều tốt mà người trong gia đình, họ hàng, bạn thân đăng. Mỗi bài chỉ người trong vòng bạn chọn mới thấy, không quảng cáo, không đếm like.') +
      '<br><button class="mx-btn sm" data-mx="login">' + L('Tạo tài khoản / Đăng nhập') + '</button></div>';
  }

  /* ------------------------------------------------------------ đăng bài, sửa bài */
  var draft = { kind: 'moment', img: null };
  function openCompose(opt) {
    if (opt && opt.image) { draft.img = opt.image; draft.kind = 'photo'; }
    if (needLogin(L('Đăng nhập để chia sẻ điều tốt với người thân.'))) return;
    opt = opt || {};
    if (opt.kind) draft.kind = opt.kind;
    var circle = opt.circle || localStorage.getItem('mxh-lastc') || curCircle();
    var k = KIND[draft.kind];
    var acc = accepted();
    var b = sheet(
      '<div class="mx-kinds">' + ['moment', 'thanks', 'photo'].map(function (x) { return '<button data-mxk="' + x + '" class="' + (draft.kind === x ? 'on' : '') + '">' + KIND[x][0] + ' ' + L(KIND[x][1]) + '</button>'; }).join('') + '</div>' +
      (draft.kind === 'thanks' ? '<label class="mx-lbl">' + L('Gửi lời cảm ơn tới') + '<select id="mxTo"><option value="">' + L('(Không chọn ai cụ thể)') + '</option>' + acc.map(function (m) { return '<option value="' + m.user.id + '">' + esc(m.user.name) + '</option>'; }).join('') + '</select></label>' : '') +
      '<textarea id="mxText" maxlength="2000" rows="4" placeholder="' + esc(L(k[2])) + '">' + esc(opt.text || draft.text || '') + '</textarea>' +
      '<div id="mxPrev">' + (draft.img ? '<div class="mx-prev"><img src="' + draft.img + '" alt=""><button data-mximgx aria-label="' + esc(L('Bỏ ảnh')) + '">✕</button></div>' : '') + '</div>' +
      '<label class="mx-btn ghost mx-file">📷 ' + L(draft.img ? 'Đổi ảnh' : 'Thêm ảnh') + '<input type="file" accept="image/*" id="mxFile" hidden></label>' +
      '<p class="mx-lbl">' + L('Ai được xem?') + '</p>' + circleChips('pc', circle, { sub: true }) +
      '<button class="mx-btn" id="mxPost">' + L('Đăng') + '</button>' +
      '<p class="mx-mut mx-small">' + L('Ở Zoyume không ai đếm lượt thích công khai. Người thân chỉ gửi lời cảm ơn, thương, vỗ tay.') + '</p>',
      { title: L('Chia sẻ điều tốt'), id: 'compose', focus: '#mxText', keep: sheetId() === 'compose' });
    $('#mxText', b).oninput = function () { draft.text = this.value; };
    b.querySelectorAll('[data-mxk]').forEach(function (x) { x.onclick = function () { draft.kind = x.dataset.mxk; openCompose({ circle: picked(b, 'pc') }); }; });
    $('#mxFile', b).onchange = async function () {
      var f = this.files[0]; if (!f) return;
      try { draft.img = await A.shrink(f, 1280, 0.78); if (draft.kind === 'moment') draft.kind = 'photo'; openCompose({ circle: picked(b, 'pc') }); } catch (x) { err(x); }
    };
    var ix = $('[data-mximgx]', b); if (ix) ix.onclick = function () { draft.img = null; openCompose({ circle: picked(b, 'pc') }); };
    $('#mxPost', b).onclick = async function () {
      var text = $('#mxText', b).value.trim(), c = picked(b, 'pc');
      if (!text && !draft.img) return toast(L('Bạn viết vài dòng hoặc thêm ảnh nhé'));
      busy(this, true);
      try {
        await A.post('/posts', { circle: c, kind: draft.kind, text: text, image: draft.img, toUserId: ($('#mxTo', b) || {}).value || undefined });
        localStorage.setItem('mxh-lastc', c); draft = { kind: 'moment', img: null }; close();
        toast(L('Đã đăng cho vòng {x}', { x: cn(c) })); feedF = 'all';
        if (Y.view !== 'home') Y.go('home'); else Y.render();
        rerenderFeed(true);
      } catch (x) { err(x); busy(this, false); }
    };
  }
  function openEdit(id) {
    var p = POSTS[id]; if (!p) return;
    var b = sheet('<textarea id="mxEdT" maxlength="2000" rows="5">' + esc(p.text || '') + '</textarea>' +
      '<p class="mx-lbl">' + L('Ai được xem?') + '</p>' + circleChips('ec', p.circle, { sub: true }) +
      '<button class="mx-btn" id="mxEdOk" style="width:100%">' + L('Lưu') + '</button>', { title: L('Sửa bài'), id: 'edit:' + id, focus: '#mxEdT' });
    $('#mxEdOk', b).onclick = async function () {
      busy(this, true);
      try { await A.patch('/posts/' + id, { text: $('#mxEdT', b).value, circle: picked(b, 'ec') }); toast(L('Đã lưu')); close(); rerenderFeed(true); }
      catch (x) { err(x); busy(this, false); }
    };
  }
  function openMenu(id) {
    var p = POSTS[id]; if (!p) return;
    var b = sheet('<div class="mx-menu">' + (p.isAuthor
      ? '<button data-a="edit">✏️ ' + L('Sửa bài') + '</button><button data-a="del" class="danger">🗑 ' + L('Xóa bài') + '</button>'
      : '<button data-a="report">🚩 ' + L('Báo cáo bài') + '</button><button data-a="block" class="danger">🚫 ' + L('Chặn người này') + '</button>') + '</div>',
    { title: p.author.name, id: 'menu:' + id });
    b.querySelectorAll('[data-a]').forEach(function (x) {
      x.onclick = async function () {
        var a = x.dataset.a;
        if (a === 'edit') return openEdit(id);
        if (a === 'report') return openReport('post', id, function () { close(); rerenderFeed(true); });
        if (a === 'del') {
          if (!confirm(L('Xóa bài này? Bình luận và cảm xúc của bài cũng mất.'))) return;
          try { await A.del('/posts/' + id); toast(L('Đã xóa bài')); close(); rerenderFeed(true); } catch (y) { err(y); }
        }
        if (a === 'block') blockUser(p.author.id, p.author.name);
      };
    });
  }
  /* Báo cáo bài, bình luận, tin nhắn, trang cá nhân. Nội dung bị báo cáo vào trang Duyệt bài (duyet-bai/) của chủ app. */
  var REP = {
    post: { t: 'Báo cáo bài', q: 'Bài này có vấn đề gì?', u: '/posts/', ok: 'Đã báo cáo. Bạn sẽ không thấy bài này nữa, người quản trị sẽ xem lại.' },
    cm: { t: 'Báo cáo bình luận', q: 'Bình luận này có vấn đề gì?', u: '/comments/', ok: 'Đã báo cáo. Bạn sẽ không thấy bình luận này nữa, người quản trị sẽ xem lại.' },
    msg: { t: 'Báo cáo tin nhắn', q: 'Tin nhắn này có vấn đề gì?', u: '/msg/', n: 'Người quản trị Zoyume sẽ đọc được tin này để xem lại. Người gửi không biết ai đã báo cáo.', ok: 'Đã báo cáo. Tin này đã được che với bạn, người quản trị sẽ xem lại.' },
    user: { t: 'Báo cáo người này', q: 'Trang cá nhân này có vấn đề gì?', u: '/people/', n: 'Người bị báo cáo không biết ai đã báo cáo.', ok: 'Đã báo cáo. Người quản trị sẽ xem lại. Nếu không muốn gặp người này nữa, bạn có thể chặn.' }
  };
  /* done: chạy sau khi gửi xong; không có thì quay lại màn trước */
  function openReport(kind, id, done) {
    var K = REP[kind], R = ['Nói tục, xúc phạm', 'Lừa đảo, quảng cáo', 'Nội dung không phù hợp', 'Có thể gây hại cho trẻ em', 'Lý do khác'];
    if (kind === 'user') R.unshift('Giả mạo người khác');
    var b = sheet('<p class="mx-lbl">' + L(K.q) + '</p><div class="mx-menu">' + R.map(function (r, i) { return '<label class="mx-chk"><input type="radio" name="rr" value="' + esc(r) + '"' + (i ? '' : ' checked') + '>' + esc(L(r)) + '</label>'; }).join('') + '</div>' +
      (K.n ? '<p class="mx-mut mx-small">' + L(K.n) + '</p>' : '') + '<button class="mx-btn" id="mxRepOk" style="width:100%">' + L('Gửi báo cáo') + '</button>', { title: L(K.t), id: 'report:' + id });
    $('#mxRepOk', b).onclick = async function () {
      busy(this, true);
      try { await A.post(K.u + id + '/report', { reason: picked(b, 'rr') }); toast(L(K.ok)); if (done) done(); else back(); }
      catch (x) { err(x); busy(this, false); }
    };
  }
  /* Chặn, bỏ kết nối có ảnh hưởng gì tới nhóm gia đình chung của hai người */
  function famSay(uid, name, block) {
    var F = window.YKC && YKC.FM(); if (!F || F.cl !== 2 || !(F.members || []).some(function (m) { return m.id === uid; })) return '';
    return ' ' + L(F.own === (A.user() || {}).id ? '{x} cũng ra khỏi nhóm gia đình của bạn.' : block ? '{x} vẫn ở trong nhóm gia đình, nhưng hai bạn không đọc được nhật ký, khoản chi của nhau.' : '{x} vẫn ở trong nhóm gia đình.', { x: name });
  }
  async function blockUser(uid, name) {
    if (!confirm(L('Chặn {x}? Hai bạn sẽ bỏ kết nối, không thấy bài và không nhắn tin cho nhau được nữa.', { x: name }) + famSay(uid, name, true))) return;
    try { await A.post('/block', { userId: uid }); toast(L('Đã chặn {x}', { x: name })); links = null; todayAt = 0; close(); refreshMe(); rerenderFeed(true); } catch (x) { err(x); }
  }

  /* ------------------------------------------------------------ bấm trong bảng tin */
  document.addEventListener('click', async function (e) {
    var r = e.target.closest('[data-mxr]');
    if (r) {
      if (needLogin()) return;
      var id = r.dataset.id, p = POSTS[id], type = p && p.myReaction === r.dataset.mxr ? null : r.dataset.mxr;
      try {
        var res = await A.post('/posts/' + id + '/react', { type: type });
        if (p) p.myReaction = res.myReaction;
        var art = r.closest('.mx-post');
        art.querySelectorAll('[data-mxr]').forEach(function (x) { var on = x.dataset.mxr === res.myReaction; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); });
        if (res.myReaction) { r.classList.add('pop'); setTimeout(function () { r.classList.remove('pop'); }, 400); }
        cacheAt = {};
      } catch (x) { err(x); }
      return;
    }
    var c = e.target.closest('[data-mxc]'); if (c) { if (!needLogin()) openComments(c.dataset.mxc); return; }
    var mn = e.target.closest('[data-mxmenu]'); if (mn) { if (!needLogin()) openMenu(mn.dataset.mxmenu); return; }
    var u = e.target.closest('[data-mxu]'); if (u) { if (!needLogin()) openProfile(u.dataset.mxu); return; }
    var bd = e.target.closest('[data-mxbday]'); if (bd) { var nb = nameOf(bd.dataset.mxbday); openThread(bd.dataset.mxbday, false, L('Chúc mừng sinh nhật {x}! 🎂 Chúc {x} luôn mạnh khỏe và vui vẻ.', { x: nb })); return; }
    var qt = e.target.closest('[data-mxquiet]'); if (qt) { openThread(qt.dataset.mxquiet, false, L('Lâu rồi không hỏi thăm, {x} dạo này khỏe không?', { x: nameOf(qt.dataset.mxquiet) })); return; }
    var rc = e.target.closest('[data-mxringchat]');
    if (rc) { busy(rc, true); try { var g = await A.post('/groups/ring', { circle: rc.dataset.mxringchat, name: cn(rc.dataset.mxringchat) }); openGroup(g.id); } catch (x) { err(x); } busy(rc, false); return; }
    var rf = e.target.closest('[data-mxringfeed]');
    if (rf) { feedF = rf.dataset.mxringfeed; Y.go('home'); if (window.DONGTIN) window.DONGTIN.tab('nha'); setTimeout(function () { var f = $('.mx-filt') || $('.mx-feed'); if (f) f.scrollIntoView({ block: 'start' }); var on = $('.mx-filt .on'); if (on) on.parentNode.scrollLeft = on.offsetLeft - on.parentNode.offsetLeft - 20; }, 120); return; }
    var sh = e.target.closest('[data-mxmoi]'); if (sh) { shareInvite(sh.dataset.mxmoi, sh); return; }
    var f = e.target.closest('[data-mxf]');
    if (f) { feedF = f.dataset.mxf; document.querySelectorAll('[data-mxf]').forEach(function (x) { x.classList.toggle('on', x === f); }); var el = $('#mxPosts'); if (el) { el.innerHTML = cache[feedF] || '<p class="mx-mut">' + L('Đang tải…') + '</p>'; loadFeed(false); } return; }
    if (e.target.closest('[data-mxreload]')) { rerenderFeed(true); return; }
    var m = e.target.closest('[data-mx]'); if (m) { e.preventDefault(); open(m.dataset.mx); }
  });

  async function openComments(id, keep) {
    backTo.cm = function (x) { openComments(x, true); };
    var b = sheet('<p class="mx-mut">' + L('Đang tải…') + '</p>', { title: L('Bình luận'), id: 'cm:' + id, keep: keep });
    try {
      var list = await A.get('/posts/' + id + '/comments'), p = POSTS[id];
      b.innerHTML = (p ? '<div class="mx-qpost"><b>' + esc(p.author.name) + '</b>: ' + esc((p.text || L('📷 Ảnh')).slice(0, 140)) + '</div>' : '') +
        (list.length ? list.map(function (c) {
          return '<div class="mx-cm">' + av(c.user, 34) + '<div><b data-mxu="' + c.user.id + '">' + esc(c.user.name) + '</b> <span class="mx-mut mx-small">' + ago(c.createdAt) + '</span><p>' + esc(c.text) + '</p></div>' + (c.mine || (p && p.isAuthor) ? '<button class="mx-more" data-mxcdel="' + c.id + '" aria-label="' + esc(L('Xóa')) + '">✕</button>' : '') + (c.mine ? '' : '<button class="mx-more" data-mxcrep="' + c.id + '" title="' + esc(L('Báo cáo bình luận')) + '" aria-label="' + esc(L('Báo cáo bình luận')) + '">🚩</button>') + '</div>';
        }).join('') : '<p class="mx-mut">' + L('Chưa có bình luận. Bạn nói vài lời ấm áp nhé.') + '</p>') +
        '<form class="mx-send" id="mxCm"><input name="t" maxlength="1000" placeholder="' + esc(L('Viết bình luận…')) + '" autocomplete="off"><button class="mx-btn sm">' + L('Gửi') + '</button></form>';
      $('#mxCm', b).onsubmit = async function (e) {
        e.preventDefault(); var v = this.t.value.trim(); if (!v) return; var bt = $('button', this); busy(bt, true);
        try { await A.post('/posts/' + id + '/comments', { text: v }); if (p) p.comments++; cacheAt = {}; openComments(id, true); var cb = document.querySelector('[data-mxc="' + id + '"]'); if (cb && p) cb.textContent = '💬 ' + p.comments + ' ' + L('Bình luận'); }
        catch (x) { err(x); busy(bt, false); }
      };
      b.querySelectorAll('[data-mxcdel]').forEach(function (x) { x.onclick = async function () { try { await A.del('/comments/' + x.dataset.mxcdel); if (p) p.comments--; cacheAt = {}; openComments(id, true); } catch (y) { err(y); } }; });
      b.querySelectorAll('[data-mxcrep]').forEach(function (x) { x.onclick = function () { openReport('cm', x.dataset.mxcrep, function () { if (p) p.comments--; cacheAt = {}; back(); }); }; });
      var inp = $('#mxCm input', b); setTimeout(function () { inp && inp.focus(); }, 50);
      b.scrollTop = b.scrollHeight;
    } catch (x) { b.innerHTML = '<p class="mx-mut">' + esc(x.message) + '</p>'; }
  }

  /* ------------------------------------------------------------ hồ sơ */
  async function sendChallenge(uid, name, btn) {
    busy(btn, true);
    try {
      var seed = Math.floor(Math.random() * 1e9).toString(36);
      var url = gameUrl({ choi: '1', thach: seed, tu: me.user.id, ten: me.user.name });
      await A.post('/messages/' + uid, { text: L('Mình thách {x} làm 5 câu đố vui Nhanh và Đúng! Bấm để chơi:', { x: name }) + ' ' + url });
      toast(L('Đã gửi thử thách cho {x}', { x: name }));
      openThread(uid);
    } catch (x) { err(x); busy(btn, false); }
  }
  async function openProfile(uid, keep) {
    backTo.prof = function (x) { openProfile(x, true); };
    if (me && uid === me.user.id) return openMe(keep);
    var b = sheet('<p class="mx-mut">' + L('Đang tải…') + '</p>', { title: L('Hồ sơ'), id: 'prof:' + uid, keep: keep });
    try {
      var r = await A.get('/people/' + uid), rel = r.relation;
      var acts = '';
      if (rel && rel.status === 'accepted') {
        acts = '<div class="mx-row"><button class="mx-btn" data-mxmsg="' + uid + '">' + L('💬 Nhắn tin') + '</button><button class="mx-btn ghost" data-mxthank>' + L('🙏 Gửi lời cảm ơn') + '</button></div>' +
          '<button class="mx-btn ghost" data-mxchal style="width:100%">' + L('🎮 Thách đố 5 câu') + '</button>' +
          '<p class="mx-lbl">' + L('Trong vòng của bạn') + '</p>' + circleChips('mv', rel.circle, { noSelf: true, noWorld: true }) + '<button class="mx-lnk danger" data-mxunlink>' + L('Bỏ kết nối') + '</button>';
      } else if (rel && rel.direction === 'incoming') {
        acts = '<p class="mx-lbl">' + L('{x} muốn kết nối với bạn. Xếp vào vòng nào?', { x: esc(r.user.name) }) + '</p>' + circleChips('ac', 'family', { noSelf: true, noWorld: true }) + '<button class="mx-btn" data-mxacc>' + L('Đồng ý') + '</button>';
      } else if (rel && rel.direction === 'outgoing') {
        acts = '<div class="mx-note">' + L('⏳ Đã gửi lời mời, chờ {x} đồng ý.', { x: esc(r.user.name) }) + '</div>';
      } else {
        acts = '<p class="mx-lbl">' + L('Kết nối và xếp vào vòng') + '</p>' + circleChips('iv', 'family', { noSelf: true, noWorld: true }) + '<button class="mx-btn" data-mxinv>' + L('Gửi lời mời kết nối') + '</button>';
      }
      var st = r.style || {}, PC = window.PHONGCACH;
      b.innerHTML = '<div class="mx-center">' + (PC ? PC.band(r.user, st) : av(r.user, 84)) + '<h3>' + esc(r.user.name) + '</h3>' + (rel && rel.circle ? ctag(rel.circle) : '') + (r.bio ? '<p>' + esc(r.bio) + '</p>' : '') + '</div>' + acts +
        '<h4 class="mx-h4">' + L('Bài bạn được xem') + '</h4>' + (r.posts.length ? r.posts.map(postHtml).join('') : '<p class="mx-mut">' + L('Chưa có bài nào bạn được xem.') + '</p>') +
        '<button class="mx-lnk danger" data-mxrepu>🚩 ' + L('Báo cáo người này') + '</button><button class="mx-lnk danger" data-mxblock>🚫 ' + L('Chặn người này') + '</button>';
      $('[data-mxrepu]', b).onclick = function () { openReport('user', uid); };
      if (PC) PC.dress(b, st);
      var q = function (s) { return $(s, b); };
      if (q('[data-mxmsg]')) q('[data-mxmsg]').onclick = function () { openThread(uid); };
      if (q('[data-mxchal]')) q('[data-mxchal]').onclick = function () { sendChallenge(uid, r.user.name, this); };
      if (q('[data-mxthank]')) q('[data-mxthank]').onclick = function () { draft.kind = 'thanks'; openCompose({ circle: rel.circle }); setTimeout(function () { var s = $('#mxTo'); if (s) s.value = uid; }, 30); };
      b.querySelectorAll('input[name="mv"]').forEach(function (x) { x.onchange = async function () { try { await A.post('/links/move', { userId: uid, circle: x.value }); links = null; toast(L('Đã chuyển sang vòng {x}', { x: cn(x.value) })); } catch (y) { err(y); } }; });
      if (q('[data-mxunlink]')) q('[data-mxunlink]').onclick = async function () { if (!confirm(L('Bỏ kết nối với {x}? Hai bạn sẽ không thấy bài trong vòng của nhau nữa.', { x: r.user.name }) + famSay(uid, r.user.name))) return; try { await A.post('/links/remove', { userId: uid }); links = null; rerenderFeed(true); openProfile(uid, true); } catch (y) { err(y); } };
      if (q('[data-mxacc]')) q('[data-mxacc]').onclick = async function () { try { await A.post('/links/accept', { userId: uid, circle: picked(b, 'ac') }); links = null; refreshMe(); rerenderFeed(true); openProfile(uid, true); } catch (y) { err(y); } };
      if (q('[data-mxinv]')) q('[data-mxinv]').onclick = async function () { busy(this, true); try { await A.post('/links/invite', { userId: uid, circle: picked(b, 'iv') }); links = null; openProfile(uid, true); } catch (y) { err(y); busy(this, false); } };
      q('[data-mxblock]').onclick = function () { blockUser(uid, r.user.name); };
    } catch (x) { b.innerHTML = '<p class="mx-mut">' + esc(x.message) + '</p>'; }
  }
  async function openMe(keep) {
    if (needLogin()) return;
    backTo.me = function () { openMe(true); };
    var b = sheet('<p class="mx-mut">' + L('Đang tải…') + '</p>', { title: L('Hồ sơ của tôi'), id: 'me', keep: keep });
    try {
      await refreshMe();
      var r = await A.get('/people/' + me.user.id);
      var bd = (me.birthday || '').split('-'), bm = +bd[0] || 0, bdd = +bd[1] || 0, i, dOpt = '<option value="">' + L('Ngày') + '</option>', mOpt = '<option value="">' + L('Tháng') + '</option>';
      for (i = 1; i <= 31; i++) dOpt += '<option' + (i === bdd ? ' selected' : '') + '>' + i + '</option>';
      for (i = 1; i <= 12; i++) mOpt += '<option' + (i === bm ? ' selected' : '') + '>' + i + '</option>';
      b.innerHTML = '<div class="mx-center"><label class="mx-avedit">' + av(window.PHONGCACH ? Object.assign({}, me.user, { frame: window.PHONGCACH.mine().frame }) : me.user, 96) + '<span>📷 ' + L('Đổi ảnh') + '</span><input type="file" accept="image/*" id="mxAv" hidden></label>' +
        '<p class="mx-mut mx-small">' + L('Tên đăng nhập: {x}', { x: esc(me.user.username || '') }) + '</p>' + (window.PHONGCACH ? '<button class="mx-btn ghost sm" data-pc-open>🎨 ' + L('Trang trí theo ý tôi') + '</button>' : '') + '</div>' +
        '<button class="mx-hat" data-mx="hat"><i>🌱</i><span><b id="mxHat">' + L('Hạt của tôi') + '</b><small>' + L('Xem nhận từ đâu, tiêu vào đâu') + '</small></span><em>›</em></button>' +
        '<form class="mx-form" id="mxMe"><label>' + L('Tên hiển thị') + '<input name="name" maxlength="40" value="' + esc(me.user.name) + '"></label>' +
        '<label>' + L('Đôi dòng về bạn') + '<textarea name="bio" maxlength="300" rows="2" placeholder="' + esc(L('Ví dụ: Thích nấu ăn, mê đố vui')) + '">' + esc(me.bio) + '</textarea></label>' +
        '<label>' + L('Sinh nhật (người thân sẽ được nhắc)') + '<span class="mx-bday"><select name="bd" aria-label="' + esc(L('Ngày')) + '">' + dOpt + '</select><select name="bm" aria-label="' + esc(L('Tháng')) + '">' + mOpt + '</select></span></label>' +
        '<button class="mx-btn">' + L('Lưu') + '</button></form>' +
        '<div class="mx-row"><button class="mx-btn ghost" data-mx="people">' + L('👥 Người thân của tôi') + '</button><button class="mx-btn ghost" data-mx="notifs">' + L('🔔 Thông báo') + '</button></div><button class="mx-btn ghost" data-go="pf" id="mxPf" style="width:100%">🪪 ' + L('Sở thích, ước mơ, cách chăm sóc tôi') + '</button><button class="mx-btn ghost" data-mx="refer" style="width:100%">🌱 ' + L('Mời bạn mới, nhận Hạt') + '</button>' +
        '<h4 class="mx-h4">' + L('Bài của tôi (gần nhất)') + '</h4>' + (r.posts.length ? r.posts.map(postHtml).join('') : '<p class="mx-mut">' + L('Bạn chưa đăng bài nào.') + '</p>') +
        '<h4 class="mx-h4">' + L('Tài khoản') + '</h4><div class="mx-menu">' + A.oauthList().map(function (p) { var on = (me.signin || []).indexOf(p) >= 0; return '<button' + (on ? ' disabled' : ' data-oauth="' + p + '" data-oact="link"') + '>' + (on ? '✅ ' + L('Đã nối với {x}', { x: A.oauthName(p) }) : '🔗 ' + L('Nối với {x} để đăng nhập một chạm', { x: A.oauthName(p) })) + '</button>'; }).join('') + '<button data-a="rc">' + L('🔑 Tạo mã khôi phục mới') + '</button><button data-a="bl">' + L('🚫 Người đã chặn') + '</button>' +
        '<button data-a="out">↩️ ' + L('Đăng xuất') + '</button><button data-a="del" class="danger">⚠️ ' + L('Xóa tài khoản') + '</button></div>' + legal();
      A.get('/../wallet').then(function (w) { var h = $('#mxHat', b); if (h) h.textContent = L('Bạn có {n} Hạt', { n: soHat(w.gold) }); }).catch(function () {});
      $('#mxPf', b).onclick = close;
      $('#mxMe', b).onsubmit = async function (e) {
        e.preventDefault(); var bt = $('button', this); busy(bt, true);
        var d = this.bd.value, m = this.bm.value, bday = d && m ? ('0' + m).slice(-2) + '-' + ('0' + d).slice(-2) : '';
        try { me = Object.assign(me, await A.patch('/me', { name: this.name.value, bio: this.bio.value, birthday: bday })); A.setUser(me.user); toast(L('Đã lưu')); paintBadges(); cache = {}; } catch (x) { err(x); } busy(bt, false);
      };
      $('#mxAv', b).onchange = async function () { var f = this.files[0]; if (!f) return; try { var d = await A.shrink(f, 256, 0.8); me = Object.assign(me, await A.patch('/me', { avatar: d })); A.setUser(me.user); paintBadges(); cache = {}; openMe(true); toast(L('Đã đổi ảnh đại diện')); } catch (x) { err(x); } };
      b.querySelectorAll('.mx-menu [data-a]').forEach(function (x) {
        x.onclick = async function () {
          var a = x.dataset.a;
          if (a === 'rc') { busy(x, true); try { var rc = await A.post('/me/recovery'); showRecovery(rc.recoveryCode); } catch (y) { err(y); busy(x, false); } }
          if (a === 'bl') openBlocks();
          if (a === 'del') openDelete();
          if (a === 'out') { if (!confirm(L('Đăng xuất khỏi Zoyume trên máy này?'))) return; await Promise.race([disablePush().catch(function () { }), new Promise(function (ok) { setTimeout(ok, 3000); })]); logoutLocal(); }
        };
      });
    } catch (x) { b.innerHTML = '<p class="mx-mut">' + esc(x.message) + '</p>'; }
  }
  /* ------------------------------------------------------------ Hạt của tôi: nhận từ đâu, tiêu vào đâu (GET /v1/wallet/log) */
  function soHat(n) { return Number(n).toLocaleString(lang() === 'vi' ? 'vi-VN' : 'en-GB'); }
  var HATN = { give: 'Cho đồ', wish: 'Viết ước mơ', invite: 'Mời bạn mới', first: 'Nhiệm vụ', quest: 'Nhiệm vụ', ci: 'Điểm danh', match: 'Chơi Nhanh và Đúng', vang: 'Phòng Thách Hạt', bet: 'Phòng Thách Hạt', party: 'Game nhóm', online: 'Chơi với người thật', sv: 'Khảo sát, câu hỏi nhanh', qk: 'Khảo sát, câu hỏi nhanh', mj: 'Khảo sát, câu hỏi nhanh',
    ask: 'Câu đố, câu hỏi, sự kiện', bonus: 'Câu đố, câu hỏi, sự kiện', prize: 'Câu đố, câu hỏi, sự kiện', lock: 'Câu đố, câu hỏi, sự kiện', unlock: 'Câu đố, câu hỏi, sự kiện', fee: 'Câu đố, câu hỏi, sự kiện', like: 'Câu đố, câu hỏi, sự kiện', ad: 'Xem quảng cáo', topup: 'Mua Hạt', buy: 'Trợ giúp trong game', help: 'Trợ giúp trong game', gear: 'Đồ trong game', amb: 'Gói Sứ giả', cap: 'Hạt dùng thử', garden: 'Trang trí vườn' };
  function hatName(k) { return L(HATN[k] || 'Khoản khác'); }
  /* Link có mã nhận Hạt thử (?mxh=hat-<mã>): chưa đăng nhập thì giữ mã, đăng nhập xong nhận tiếp */
  async function nhanHat() {
    if (needLogin(L('Đăng nhập để nhận Hạt nhé.'))) return;
    var c = localStorage.getItem('mxh-ma-hat');
    try { await A.post('/../wallet/claim', { code: c }); localStorage.removeItem('mxh-ma-hat'); toast(L('Bạn đã nhận Hạt dùng thử.')); try { if (topWin().nvdWallet) topWin().nvdWallet(); } catch (e) {} }
    catch (x) { if (x.status && x.status < 500) localStorage.removeItem('mxh-ma-hat'); err(x); }
    openHat();
  }
  async function openHat(keep) {
    if (needLogin()) return;
    backTo.hatcuatoi = function () { openHat(true); };
    var b = sheet('<p class="mx-mut">' + L('Đang tải…') + '</p>', { title: L('Hạt của tôi'), id: 'hatcuatoi', keep: keep });
    try {
      var r = await A.get('/../wallet/log'); if (sheetId() !== 'hatcuatoi') return;
      var sum = function (f) { var o = {}, net = 0; r.sums.forEach(function (x) { net += x.plus - x.minus; if (x[f]) { var n = hatName(x.kind); o[n] = (o[n] || 0) + x[f]; } }); if (f === 'plus' && r.gold - net > 0) o[L('Quà chào mừng')] = r.gold - net; return Object.keys(o).map(function (n) { return [n, o[n]]; }).sort(function (x, y) { return y[1] - x[1]; }); };
      var row = function (n, v, s) { return '<div class="mx-hr"><span>' + esc(n) + (s ? '<small>' + s + '</small>' : '') + '</span><b class="' + (v < 0 ? 'tru' : '') + '">' + (v < 0 ? '−' : '+') + soHat(Math.abs(v)) + '</b></div>'; };
      var out = sum('minus');
      b.innerHTML = '<div class="mx-center mx-hatto"><i>🌱</i><b>' + L('Bạn có {n} Hạt', { n: soHat(r.gold) }) + '</b></div>' + (r.vang || r.xanh ? '<div class="mx-ba">' + [['bac', 'Hạt Bạc', r.gold], ['vang', 'Hạt Vàng', r.vang], ['xanh', 'Hạt Xanh', r.xanh]].map(function (x) { return '<div class="' + x[0] + '"><b>' + soHat(x[2] || 0) + '</b><span>' + L(x[1]) + '</span></div>'; }).join('') + '</div><p class="mx-mut">' + L('Hạt Bạc là Hạt thường. Hạt Vàng dùng để tạo khảo sát. Hạt Xanh chưa dùng được.') + '</p>' : '') + '<h4 class="mx-h4">' + L('Nhận từ đâu') + '</h4>' + sum('plus').map(function (x) { return row(x[0], x[1]); }).join('') +
        '<h4 class="mx-h4">' + L('Tiêu vào đâu') + '</h4>' + (out.length ? out.map(function (x) { return row(x[0], -x[1]); }).join('') : '<p class="mx-mut">' + L('Bạn chưa tiêu Hạt nào.') + '</p>') +
        (r.last.length ? '<h4 class="mx-h4">' + L('Gần đây') + '</h4>' + r.last.slice(0, 15).map(function (o) { return row(hatName(o.kind), o.gold, ago(o.at)); }).join('') : '') +
        '<p class="mx-mut">' + L('Có thêm Hạt khi bạn cho đồ, viết ước mơ, mời bạn mới, chơi game. Hạt dùng để trang trí vườn, mua đồ và trợ giúp trong game. Cây chỉ lớn nhờ việc bạn làm, không mua được bằng Hạt.') + '</p>' +
        '<button class="mx-btn ghost" data-mx="refer" style="width:100%">🌱 ' + L('Mời bạn mới, nhận Hạt') + '</button>';
    } catch (x) { if (sheetId() === 'hatcuatoi') b.innerHTML = '<p class="mx-mut">' + esc(x.message) + '</p>'; }
  }
  document.head.insertAdjacentHTML('beforeend', '<style>.mx-hat{display:flex;align-items:center;gap:12px;width:100%;margin:12px 0;padding:12px 14px;border:1px solid var(--line);border-radius:16px;background:var(--bg2);color:var(--ink);font:inherit;text-align:left;cursor:pointer}.mx-hat i,.mx-hat em{font-style:normal;font-size:26px}.mx-hat span{flex:1}.mx-hat b{font-size:17px}.mx-hat small{display:block;color:var(--mut);font-size:14px}.mx-hr{display:flex;justify-content:space-between;gap:12px;padding:10px 0;border-bottom:1px solid var(--line)}.mx-hr small{display:block;color:var(--mut);font-size:13px}.mx-hr b{white-space:nowrap}.mx-hr .tru{color:var(--mut)}.mx-hatto i{font-style:normal;font-size:44px;display:block}.mx-hatto b{font-size:24px}.mx-ba{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:14px 0 8px}.mx-ba div{border:1px solid var(--line);border-top:4px solid #9aa3b2;border-radius:14px;padding:10px 6px;text-align:center}.mx-ba .vang{border-top-color:#e0a100}.mx-ba .xanh{border-top-color:#2f9e44}.mx-ba b{display:block;font-size:19px}.mx-ba span{font-size:13px;color:var(--mut)}</style>');
  function logoutLocal() { A.logout(); me = null; links = null; todayD = null; if (sock) { sock.disconnect(); sock = null; } close(); refreshMe(); rerenderFeed(true); Y.render(); }
  async function openBlocks(keep) {
    backTo.blocks = function () { openBlocks(true); };
    var b = sheet('<p class="mx-mut">' + L('Đang tải…') + '</p>', { title: L('🚫 Người đã chặn'), id: 'blocks', keep: keep });
    try {
      var list = await A.get('/blocks');
      b.innerHTML = list.length ? list.map(function (u) { return '<div class="mx-nt">' + av(u, 40) + '<span style="flex:1"><b>' + esc(u.name) + '</b></span><button class="mx-btn sm ghost" data-ub="' + u.id + '">' + L('Bỏ chặn') + '</button></div>'; }).join('') : '<p class="mx-mut">' + L('Chưa chặn ai.') + '</p>';
      b.querySelectorAll('[data-ub]').forEach(function (x) { x.onclick = async function () { try { await A.post('/unblock', { userId: x.dataset.ub }); toast(L('Đã bỏ chặn')); openBlocks(true); rerenderFeed(true); } catch (y) { err(y); } }; });
    } catch (x) { b.innerHTML = '<p class="mx-mut">' + esc(x.message) + '</p>'; }
  }
  function openDelete(id) { /* id: đã xác nhận lại bằng Google, Apple nên không hỏi mật khẩu */
    var on = id ? [] : A.oauthList().filter(function (p) { return me && (me.signin || []).indexOf(p) >= 0; });
    var b = sheet('<div class="mx-note mx-warn">' + L('Xóa vĩnh viễn tài khoản cùng mọi bài đăng, bình luận, tin nhắn, kết nối và ảnh của bạn. Không lấy lại được.') + '</div>' +
      A.oauthBtns(on, 'del') + '<form class="mx-form" id="mxDel">' + (id ? '' : '<label>' + L('Nhập mật khẩu để xác nhận') + '<input name="password" type="password" autocomplete="current-password" required></label>') + '<button class="mx-btn" style="background:#d6336c">' + L('Xóa vĩnh viễn') + '</button></form>',
    { title: L('Xóa tài khoản'), id: 'delacc', focus: 'input' });
    $('#mxDel', b).onsubmit = async function (e) {
      e.preventDefault(); var bt = $('button', this); busy(bt, true);
      try { await A.post('/me/delete', id || { password: this.password.value }); localStorage.removeItem('mxh-had'); if (window.HOMNAY) HOMNAY.forget(); if (window.TIEN) TIEN.forget(); if (window.LUU) LUU.forget(); if (window.CAYTOI) CAYTOI.forget(); logoutLocal(); toast(L('Đã xóa tài khoản. Cảm ơn bạn đã dùng Zoyume.')); }
      catch (x) { err(x); busy(bt, false); }
    };
  }

  /* ------------------------------------------------------------ người thân: lời mời, tìm, danh sách theo vòng */
  async function openPeople(keep) {
    if (needLogin(L('Đăng nhập để kết nối với người thân.'))) return;
    backTo.people = function () { openPeople(true); };
    var b = sheet('<p class="mx-mut">' + L('Đang tải…') + '</p>', { title: L('Người thân của tôi'), id: 'people', keep: keep });
    try {
      links = await A.get('/links');
      var inc = links.incoming, mem = links.members;
      var html = '';
      if (inc.length) html += '<h4 class="mx-h4">' + L('💌 Lời mời kết nối') + '</h4>' + inc.map(function (x) {
        return '<div class="mx-inv" data-uid="' + x.user.id + '"><div class="mx-pl">' + av(x.user, 40) + '<div><b>' + esc(x.user.name) + '</b><div class="mx-mut mx-small">' + L('muốn kết nối · {x}', { x: ago(x.at) }) + '</div></div></div>' +
          '<p class="mx-lbl">' + L('Xếp vào vòng') + '</p>' + circleChips('ic' + x.user.id.slice(0, 8), x.theirCircle === 'world' ? 'friends' : x.theirCircle, { noSelf: true, noWorld: true }) +
          '<div class="mx-row"><button class="mx-btn sm" data-acc>' + L('Đồng ý') + '</button><button class="mx-btn sm ghost" data-dec>' + L('Để sau') + '</button></div></div>';
      }).join('');
      html += '<button class="mx-btn" data-mx="refer" style="width:100%">🌱 ' + L('Mời bạn mới, nhận Hạt') + '</button>';
      html += '<h4 class="mx-h4">' + L('🔗 Mời qua Zalo') + '</h4><p class="mx-mut">' + L('Gửi link cho người thân. Họ mở link, tạo tài khoản là hai người nối với nhau luôn.') + '</p>' +
        '<div class="mx-invbtns">' + CIR.filter(function (c) { return c.k !== 'self' && c.k !== 'world'; }).map(function (c) { return '<button class="mx-btn ghost sm" data-share="' + c.k + '" style="--cc:' + c.c + '">' + c.ic + ' ' + esc(L('Mời vào {x}', { x: cn(c.k) })) + '</button>'; }).join('') + '</div>' +
        '<h4 class="mx-h4">' + L('🔎 Tìm theo số điện thoại hoặc tên') + '</h4><form class="mx-send" id="mxFind"><input name="q" placeholder="' + esc(L('0901234567 hoặc tên')) + '" autocomplete="off"><button class="mx-btn sm">' + L('Tìm') + '</button></form><div id="mxFound"></div>';
      CIR.filter(function (c) { return c.k !== 'self'; }).forEach(function (c) {
        var ms = mem.filter(function (m) { return m.circle === c.k; });
        if (!ms.length) return;
        html += '<h4 class="mx-h4">' + c.ic + ' ' + esc(cn(c.k)) + ' <span class="mx-mut">(' + ms.length + ')</span></h4><div class="mx-plist">' + ms.map(function (m) {
          return '<button class="mx-pl" data-mxu="' + m.user.id + '">' + av(m.user, 40) + '<div><b>' + esc(m.user.name) + '</b>' + (m.status === 'pending' ? '<div class="mx-mut mx-small">' + L('⏳ chờ đồng ý') + '</div>' : '') + '</div></button>';
        }).join('') + '</div>';
      });
      if (!mem.length && !inc.length) html += '<p class="mx-mut">' + L('Chưa có ai trong vòng của bạn.') + '</p>';
      b.innerHTML = html;
      b.querySelectorAll('.mx-inv').forEach(function (el) {
        var uid = el.dataset.uid;
        $('[data-acc]', el).onclick = async function () { busy(this, true); try { await A.post('/links/accept', { userId: uid, circle: picked(el, 'ic' + uid.slice(0, 8)) }); toast(L('Đã kết nối')); todayAt = 0; refreshMe(); rerenderFeed(true); openPeople(true); } catch (x) { err(x); busy(this, false); } };
        $('[data-dec]', el).onclick = async function () { try { await A.post('/links/decline', { userId: uid }); refreshMe(); openPeople(true); } catch (x) { err(x); } };
      });
      b.querySelectorAll('[data-share]').forEach(function (x) { x.onclick = function () { shareInvite(x.dataset.share, x); }; });
      $('#mxFind', b).onsubmit = async function (e) {
        e.preventDefault(); var v = this.q.value.trim(), out = $('#mxFound', b);
        if (v.length < 2) return toast(L('Bạn nhập ít nhất 2 ký tự'));
        out.innerHTML = '<p class="mx-mut">' + L('Đang tìm…') + '</p>';
        try {
          var rs = await A.get('/people?q=' + encodeURIComponent(v));
          out.innerHTML = rs.length ? '<div class="mx-plist">' + rs.map(function (u) { return '<button class="mx-pl" data-mxu="' + u.id + '">' + av(u, 40) + '<div><b>' + esc(u.name) + '</b><div class="mx-mut mx-small">' + L(u.relation ? (u.relation.status === 'accepted' ? 'Đã kết nối' : 'Đang chờ') : 'Bấm để kết nối') + '</div></div></button>'; }).join('') + '</div>'
            : '<p class="mx-mut">' + L('Không thấy ai. Bạn gửi link mời qua Zalo ở trên nhé.') + '</p>';
        } catch (x) { out.innerHTML = '<p class="mx-mut">' + esc(x.message) + '</p>'; }
      };
    } catch (x) { b.innerHTML = '<p class="mx-mut">' + esc(x.message) + '</p>'; }
  }

  /* ------------------------------------------------------------ thông báo */
  var NIC = { refer: '🌱', hat: '🌱', reaction: '💌', comment: '💬', invite: '👋', accepted: '🤝', thanks: '🙏', message: '✉️', reset: '🔑', group: '👨‍👩‍👧', nhom: '👥', viec: '📋', capsule: '💌', peace: '☀️', give: '🎁', think: '💭', nghe: '💼', bill: '🧾', jr: '💌', wm: '✨', fask: '🏡', fin: '🏡', cay: '🌳', ho: '🌳' };
  var NEN = { reaction: '{x} gửi cảm xúc cho bài của bạn', comment: '{x} bình luận bài của bạn', invite: '{x} muốn kết nối với bạn', accepted: '{x} đã kết nối với bạn', thanks: '{x} vừa gửi lời cảm ơn tới bạn', group: '{x} thêm bạn vào một nhóm chat', bill: 'Gia đình mình có hóa đơn sắp đến hạn', nghe: '{x} nhờ bạn xác nhận nghề nghiệp mới' };
  function nText(n) {
    if (lang() === 'vi') return n.text;
    var x = (n.actor && n.actor.name) || '';
    if (n.type === 'reset') { var m = /(\d{6})/.exec(n.text || ''); return L('{x} đang lấy lại mật khẩu. Mã: {c}. Chỉ đọc mã khi chính {x} gọi nhờ bạn.', { x: x, c: m ? m[1] : '' }); }
    if (n.type === 'nghe' && !n.actor) return L('Nghề nghiệp mới của bạn đã được xác nhận');
    return NEN[n.type] ? L(NEN[n.type], { x: x }) : NGU.tr(n.text);
  }
  async function openNotifs(keep) {
    if (needLogin()) return;
    backTo.notifs = function () { openNotifs(true); };
    var b = sheet('<p class="mx-mut">' + L('Đang tải…') + '</p>', { title: L('Thông báo'), id: 'notifs', keep: keep === true, keepScroll: keep === true });
    try {
      var list = await A.get('/notifications');
      var pushOk = webPushOk() || !!nativePush();
      var granted = pushIsOn();
      b.innerHTML = (pushOk && !granted ? '<div class="mx-note">' + L('🔔 Bật thông báo để biết ngay khi người thân cảm ơn, nhắn tin cho bạn.') + '<br><button class="mx-btn sm" id="mxPush">' + L('Bật thông báo') + '</button></div>'
        : pushOk ? '<p class="mx-mut mx-small">' + L('🔔 Máy này đang bật thông báo.') + ' <button class="mx-lnk" id="mxPushT">' + L('Gửi thử') + '</button> · <button class="mx-lnk" id="mxPushX">' + L('Tắt') + '</button></p>'
        : '<p class="mx-mut mx-small">' + (isNative() ? L('Bản app Android này chưa bật thông báo. Bản cập nhật sau sẽ có.') : L('Trên iPhone: thêm app vào Màn hình chính (Safari > Chia sẻ > Thêm vào MH chính) rồi mở từ đó để bật thông báo.')) + '</p>') +
        (list.length ? list.map(function (n) {
          var go = n.type === 'ho' ? 'data-hogo="' + esc(n.postId || '') + '"' + (/^💌/.test(n.text || '') ? ' data-v="wish"' : '') : n.type === 'think' ? 'data-sn="people"' : n.type === 'nghe' ? 'data-sn="ksme"' : n.type === 'give' || n.type === 'hat' ? (n.postId ? 'data-cho="' + n.postId + '"' : '') : n.type === 'nhom' ? 'data-mxnhom="' + esc(n.postId || '') + '"' : n.type === 'viec' ? 'data-mxviec="' + esc(n.postId || '') + '"' : n.postId ? 'data-mxc="' + n.postId + '"' : n.type === 'invite' ? 'data-mx="people"' : n.type === 'group' ? 'data-mx="msgs"' : n.type === 'jr' ? 'data-jrgo="f"' : n.type === 'wm' ? 'data-go="uocmo" data-arg="' + esc(A.user().id) + '"' : n.type === 'fask' ? 'data-go="uocmo"' : n.type === 'fin' ? 'data-umin' : n.type === 'cay' ? 'data-go="cay"' : n.type === 'mytree' ? 'data-go="caytoi"' : n.type === 'bill' ? 'data-go="tiennha"' : n.type === 'capsule' ? 'data-ht="in"' : n.type === 'reset' ? '' : n.actor ? 'data-mxu="' + n.actor.id + '"' : '';
          return '<button class="mx-nt' + (n.read ? '' : ' new') + '" ' + go + '>' + (n.actor ? av(n.actor, 38) : '') + '<span><span class="mx-ni">' + (NIC[n.type] || '🔔') + '</span> ' + esc(n.type === 'ho' ? nText(n).replace(/^\S+ /, '') : nText(n)) + '<small>' + ago(n.createdAt) + '</small></span></button>';
        }).join('') : '<p class="mx-mut">' + L('Chưa có thông báo nào.') + '</p>');
      var pb = $('#mxPush', b); if (pb) pb.onclick = function () { enablePush(pb); };
      var pt = $('#mxPushT', b); if (pt) pt.onclick = async function () {
        busy(pt, true);
        try { var r = await A.post('/push/test', { lang: lang() }); toast(r.sent ? L('Đã gửi. Thông báo sẽ hiện trong vài giây.') : /^(off|key|mismatch)$/.test(r.why || '') ? L('Máy chủ chưa gửi được thông báo tới máy này (mã {c})', { c: r.why }) : L('Chưa gửi được tới máy nào. Bạn bấm Tắt rồi bật lại nhé.')); } catch (x) { err(x); }
        busy(pt, false);
      };
      var px = $('#mxPushX', b); if (px) px.onclick = async function () { busy(px, true); try { await disablePush(); openNotifs(true); } catch (x) { err(x); busy(px, false); } };
      if (list.some(function (n) { return !n.read; })) { await A.post('/notifications/read'); counts.n = 0; paintBadges(); }
    } catch (x) { b.innerHTML = '<p class="mx-mut">' + esc(x.message) + '</p>'; }
  }
  function b64u(s) { var p = '='.repeat((4 - s.length % 4) % 4), r = atob((s + p).replace(/-/g, '+').replace(/_/g, '/')), a = new Uint8Array(r.length); for (var i = 0; i < r.length; i++) a[i] = r.charCodeAt(i); return a; }
  /* App Android (APK): WebView không có Web Push, dùng plugin PushNotifications (Firebase) của trang ngoài. */
  /* ------------------------------------------------------------ vị trí: dùng chung cho mọi nút "Dùng vị trí" */
  /* ok(tọa độ); fail() khi không lấy được; quiet: không hiện gì khi hỏng (lúc app tự hỏi, không phải người dùng bấm) */
  function geo(ok, fail, quiet) {
    var g = navigator.geolocation;
    function no(e) { if (fail) fail(); if (!quiet) geoHelp(e && e.code === 1 ? 'deny' : g ? 'lost' : 'none', function () { geo(ok, fail); }); }
    if (!g) return no();
    g.getCurrentPosition(ok, function (e) {
      if (e.code === 1 || quiet) return no(e);
      /* Được phép mà chưa định vị kịp (trong nhà, vừa bật máy): thử thêm một lần, chờ lâu hơn, nhận cả vị trí của ngày hôm nay */
      g.getCurrentPosition(ok, no, { enableHighAccuracy: true, timeout: 20000, maximumAge: 864e5 });
    }, { timeout: 10000, maximumAge: 36e5 });
  }
  function geoHelp(why, again) {
    var ua = navigator.userAgent, ios = /iPhone|iPad|iPod/.test(ua) || /Macintosh/.test(ua) && navigator.maxTouchPoints > 1;
    var inApp = /FBAN|FBAV|Zalo|Instagram|Line\//i.test(ua), steps;
    if (why === 'lost') steps = ['Bật Wi-Fi hoặc 4G, đứng gần cửa sổ hơn một chút.', 'Bấm Thử lại.'];
    else if (inApp) steps = ['Bạn đang mở Zoyume bên trong Facebook hoặc Zalo, nơi này thường không cho dùng vị trí.', 'Bấm dấu ba chấm ở góc, chọn mở bằng Safari hoặc Chrome.'];
    else if (isNative()) steps = ['Mở Cài đặt của máy, chọn Ứng dụng, chọn Zoyume.', 'Chọn Quyền, chọn Vị trí, bấm Cho phép khi dùng ứng dụng.', 'Quay lại đây, bấm Thử lại.'];
    else if (ios) steps = ['Mở Cài đặt, chọn Quyền riêng tư & Bảo mật, chọn Dịch vụ định vị. Gạt cho bật.', 'Kéo xuống trong danh sách ngay đó, chọn Trang web Safari, bấm Khi dùng ứng dụng.', 'Quay lại đây, tải lại trang, bấm nút vị trí rồi chọn Cho phép.', 'Vẫn chưa được: Cài đặt, Ứng dụng, Safari, Vị trí, chọn Hỏi.'];
    else steps = ['Bấm biểu tượng bên trái địa chỉ trang web, mở phần Quyền.', 'Bật Vị trí cho trang này. Trên điện thoại, nhớ bật cả Vị trí của máy.', 'Quay lại đây, bấm Thử lại.'];
    var old = $('#mxGeo'); if (old) old.remove();
    var o = document.createElement('div'); o.id = 'mxGeo'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-modal', 'true'); o.setAttribute('aria-labelledby', 'mxGeoT');
    o.innerHTML = '<div class="mx-geo">' + Y.shTag('vitri') + '<h2 id="mxGeoT">📍 ' + L(why === 'lost' ? 'Chưa tìm thấy vị trí của bạn' : why === 'none' ? 'Trình duyệt này không có định vị' : 'Máy đang chặn vị trí') + '</h2>' +
      (why === 'none' ? '' : '<p>' + L(why === 'lost' ? 'Máy đã cho phép, nhưng chưa bắt được vị trí.' : 'Zoyume chưa được phép xem vị trí. Bật lại như sau:') + '</p><ol>' + steps.map(function (s) { return '<li>' + L(s) + '</li>'; }).join('') + '</ol>') +
      '<p class="mx-mut">' + L('Không bật cũng được: bạn chọn tỉnh, thành trong danh sách.') + '</p><div class="mx-row">' + (why === 'none' ? '' : '<button class="mx-btn" data-g="1">' + L('Thử lại') + '</button>') + '<button class="mx-btn ghost" data-g="0">' + L('Tôi tự chọn') + '</button></div></div>';
    document.body.appendChild(o);
    o.onclick = function (e) { var b = e.target.closest('[data-g]'); if (!b && e.target !== o) return; o.remove(); if (b && b.dataset.g === '1') again(); };
    $('[data-g]', o).focus();
  }
  function isNative() { try { var C = topWin().Capacitor; return !!(C && C.isNativePlatform && C.isNativePlatform()); } catch (e) { return false; } }
  /* App iPhone: thông báo đi thẳng qua Apple (máy chủ: apns.ts). App Android: qua Firebase (fcm.ts). */
  function isIos() { try { return topWin().Capacitor.getPlatform() === 'ios'; } catch (e) { return false; } }
  function nativePush() {
    try { var C = topWin().Capacitor; return isNative() && C.isPluginAvailable && C.isPluginAvailable('PushNotifications') ? C.Plugins.PushNotifications : null; } catch (e) { return null; }
  }
  function webPushOk() { return !isNative() && 'PushManager' in window && 'serviceWorker' in navigator && 'Notification' in window; }
  function pushIsOn() {
    if (localStorage.getItem('mxh-push') !== '1') return false;
    return nativePush() ? true : webPushOk() && Notification.permission === 'granted';
  }
  var npHooked = false, npQuiet = false;
  async function enableNativePush(np, quiet) {
    npQuiet = !!quiet;
    var p = await np.checkPermissions();
    if (p.receive !== 'granted') p = await np.requestPermissions();
    if (p.receive !== 'granted') throw new Error(L('Bạn chưa cho phép thông báo. Có thể bật lại trong Cài đặt của máy.'));
    if (!npHooked) {
      npHooked = true;
      await np.addListener('registration', function (t) {
        A.post(isIos() ? '/push/apns' : '/push/fcm', { token: t.value }).then(function () { localStorage.setItem('mxh-push', '1'); localStorage.setItem('mxh-fcm', t.value); paintHC(); if (npQuiet) return; toast(L('Đã bật thông báo')); hideNotes(); if ($('#mxPush')) openNotifs(true); }).catch(function (x) { if (!npQuiet) err(x); });
      });
      await np.addListener('registrationError', function (e) { if (!npQuiet) err(new Error(L('Máy chưa đăng ký được thông báo') + ' (' + ((e && e.error) || '') + ')')); });
      await np.addListener('pushNotificationActionPerformed', function (a) {
        var d = (a && a.notification && a.notification.data) || {};
        try { topWin().mxOpen('push', d.go || 'notifs'); } catch (e) { goPush(d.go); }
      });
      /* Kênh 'ykien' (máy chủ gửi vào, xem fcm.ts): thông báo hiện nổi trên màn hình */
      await np.createChannel({ id: 'ykien', name: 'Zoyume', importance: 4, vibration: true }).catch(function () { });
    }
    await np.register();
  }
  async function webReg() {
    var scope = new URL('../', location.href).href;
    var reg = await navigator.serviceWorker.getRegistration(scope) || await navigator.serviceWorker.register('../sw.js', { scope: scope });
    if (!reg.active) await navigator.serviceWorker.ready;
    return reg;
  }
  async function webSubscribe() {
    var reg = await webReg(), sub = await reg.pushManager.getSubscription();
    if (!sub) sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64u((await A.get('/push/key')).publicKey) });
    await A.post('/push/subscribe', sub.toJSON());
    localStorage.setItem('mxh-push', '1'); localStorage.setItem('mxh-push-d', new Date().toDateString());
  }
  /* Tắt trên máy này. Đăng xuất cũng gọi, để người đăng nhập sau trên cùng máy không nhận thông báo của mình. */
  async function disablePush() {
    var ep = '';
    if (nativePush()) { var t = localStorage.getItem('mxh-fcm'); ep = t ? (isIos() ? 'apns:' : 'fcm:') + t : ''; }
    else if (webPushOk()) { var reg = await navigator.serviceWorker.getRegistration(new URL('../', location.href).href), sub = reg && await reg.pushManager.getSubscription(); if (sub) { ep = sub.endpoint; await sub.unsubscribe(); } }
    localStorage.removeItem('mxh-push'); localStorage.removeItem('mxh-fcm');
    if (ep) await A.post('/push/unsubscribe', { endpoint: ep });
  }
  /* Mỗi ngày một lần khi mở app: đăng ký lại cho chắc, vì trình duyệt có lúc tự đổi địa chỉ nhận thông báo */
  function renewPush() {
    if (!A.token() || !pushIsOn()) return;
    if (nativePush()) enableNativePush(nativePush(), true).catch(function () { });
    else if (localStorage.getItem('mxh-push-d') !== new Date().toDateString()) webSubscribe().catch(function () { });
  }
  /* Lời mời bật thông báo đặt đúng chỗ cần nó (hóa đơn, quỹ, tin cho). Đã bật hoặc máy không có thì trả về rỗng. */
  function pushNote(why) {
    if (!A.token() || pushIsOn() || localStorage.getItem('mxh-push-no')) return '';
    var ios = /iPhone|iPad/.test(navigator.userAgent) && !webPushOk();
    if (!webPushOk() && !nativePush() && !ios) return '';
    return '<div class="mx-note mx-pn"><span>🔔 ' + esc(why) + '</span><span class="mx-row"><button class="mx-btn sm" ' + (ios ? 'data-mx="notifs">' + L('Xem cách bật') : 'data-pushon>' + L('Bật thông báo')) + '</button><button class="mx-lnk" data-pushno>' + L('Để sau') + '</button></span></div>';
  }
  function hideNotes() { document.querySelectorAll('.mx-pn').forEach(function (x) { x.remove(); }); }
  document.addEventListener('click', async function (e) {
    var t = e.target.closest && e.target.closest('[data-pushon],[data-pushno]'); if (!t) return;
    if (t.hasAttribute('data-pushno')) { localStorage.setItem('mxh-push-no', '1'); return hideNotes(); }
    await enablePush(t, true); if (pushIsOn()) hideNotes();
  });
  /* Bấm vào thông báo đẩy: 'tên' hoặc 'tên:<id>', máy chủ đặt ở goOf (social.service.ts) */
  document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('[data-hogo]'); if (b && window.GP) window.GP.open(b.dataset.hogo, b.dataset.v, b.dataset.v ? 'c' : undefined); });
  function goPush(go) {
    var p = String(go || '').split(':'), id = /^[0-9a-f-]{36}$/i.test(p[1] || '') ? p[1] : '';
    if (id && p[0] === 'cho') return open('cho', id);
    if (id && p[0] === 'nhom') return openGroup(id);
    if (id && p[0] === 'viec' && window.GIAOVIEC) return window.GIAOVIEC.open(id);
    if (id && p[0] === 'nguoi') return ensureLinks().catch(function () { }).then(function () { openThread(id); });
    if (p[0] === 'congviec') { close(); return Y.go('congviec'); }
    if (id && p[0] === 'bai') return openComments(id);
    if (id && p[0] === 'giapha' && window.GP) return window.GP.open(id);
    if (id && p[0] === 'quy' && window.QUY) return window.QUY.open(id);
    if (/^hat-[a-z0-9]{8,40}$/i.test(p[0])) { localStorage.setItem('mxh-ma-hat', p[0].slice(4)); return nhanHat(); }
    if (p[0] === 'me') return open('me'); /* trang xoa-tai-khoan/ */
    if (p[0] === 'nhatky') { close(); return Y.go('jr', 'f'); }
    if (p[0] === 'uocmo') { close(); return Y.go('uocmo', A.user() ? A.user().id : null); }
    if (p[0] === 'vaonha') return window.UOCMO && window.UOCMO.joined();
    if (p[0] === 'caynha') { close(); return Y.go('cay'); }
    if (p[0] === 'caytoi') { close(); return Y.go('caytoi'); }
    if (p[0] === 'hoadon') { close(); return Y.go('tiennha'); }
    if (p[0] === 'nghe') return window.SUYNGHI && window.SUYNGHI.me();
    if (/^msgs?$/.test(p[0])) return openMsgs();
    if (/^(people|capsule|suynghi)$/.test(p[0])) return open(p[0]);
    return openNotifs();
  }
  async function enablePush(btn, quiet) {
    var np = nativePush();
    if (np) {
      busy(btn, true);
      try { await enableNativePush(np, quiet); if (!quiet) openNotifs(true); } catch (x) { err(x); }
      busy(btn, false);
      return;
    }
    busy(btn, true);
    try {
      var perm = await Notification.requestPermission();
      if (perm !== 'granted') throw new Error(L('Bạn chưa cho phép thông báo. Có thể bật lại trong Cài đặt của máy.'));
      await webSubscribe();
      toast(L('Đã bật thông báo')); if (!quiet) openNotifs(true);
    } catch (x) { err(x); busy(btn, false); }
  }

  /* ------------------------------------------------------------ tin nhắn: riêng + nhóm cả nhà */
  var threadT = 0;
  async function openMsgs(keep) {
    if (needLogin()) return;
    backTo.msgs = function () { openMsgs(true); };
    var b = sheet('<p class="mx-mut">' + L('Đang tải…') + '</p>', { title: L('Tin nhắn'), id: 'msgs', keep: keep === true, keepScroll: keep === true });
    try {
      var res = await Promise.all([A.get('/messages'), A.get('/groups'), ensureLinks()]), cv = res[0], gs = res[1];
      var acc = accepted().filter(function (m) { return m.circle !== 'colleagues'; }), n0 = cv.length + gs.length;
      /* Chuyện công việc nằm ở màn Công việc, ở đây chỉ để một dòng dẫn sang */
      if (window.CONGVIEC) { cv = cv.filter(function (c) { return !isMate(c.user.id); }); gs = gs.filter(function (g) { return !g.work; }); }
      b.innerHTML = (window.CONGVIEC && (n0 > cv.length + gs.length || isWorker()) ? '<button class="mx-nt' + (counts.w ? ' new' : '') + '" data-mxwork>' + (window.YKICON ? YKICON('work', 42) : '💼') + '<span><b>' + L('Công việc') + '</b> ' + badge(counts.w) + '<br><small>' + L('Tin nhắn với đồng nghiệp và nhóm công việc') + '</small></span></button>' : '') +
        (acc.length ? '<label class="mx-lbl">' + L('Nhắn cho') + '<select id="mxNew"><option value="">' + L('Chọn người thân…') + '</option>' + acc.map(function (m) { return '<option value="' + m.user.id + '">' + CM[m.circle].ic + ' ' + esc(m.user.name) + '</option>'; }).join('') + '</select></label>' +
        '<button class="mx-btn ghost sm" id="mxNewG">' + L('＋ Tạo nhóm cả gia đình') + '</button>'
        : '<div class="mx-note">' + L('Kết nối với người thân trước, rồi hai người nhắn tin cho nhau ở đây.') + '<br><button class="mx-btn sm" data-mx="people">' + L('Mời người thân') + '</button></div>') +
        (gs.length ? '<h4 class="mx-h4">' + L('Nhóm chat') + '</h4>' + gs.map(function (g) { return '<button class="mx-nt' + (g.unread ? ' new' : '') + '" data-gr="' + g.id + '"><span class="mx-av" style="width:42px;height:42px;background:' + (/^🎁/.test(g.name) ? '#2f7a4a' : '#b23a2c') + ';font-size:20px">' + (/^🎁/.test(g.name) ? '🎁' : '👨‍👩‍👧') + '</span><span><b>' + esc(g.name.replace(/^🎁 /, '')) + '</b> <span class="mx-mut mx-small">· ' + L('{x} người', { x: g.members }) + '</span>' + (g.unread ? ' ' + badge(g.unread) : '') + '<br>' + esc((g.last || '').slice(0, 80)) + '<small>' + ago(g.lastAt) + '</small></span></button>'; }).join('') : '') +
        (cv.length ? '<h4 class="mx-h4">' + L('Trò chuyện riêng') + '</h4>' + cv.map(function (c) { return '<button class="mx-nt' + (c.unread ? ' new' : '') + '" data-mxmsg="' + c.user.id + '">' + av(c.user, 42) + '<span><b>' + esc(c.user.name) + '</b>' + (c.unread ? ' ' + badge(c.unread) : '') + '<br>' + esc((c.last || L('📷 Ảnh')).slice(0, 80)) + '<small>' + ago(c.lastAt) + '</small></span></button>'; }).join('') : (gs.length ? '' : '<p class="mx-mut">' + L('Chưa có cuộc trò chuyện nào.') + '</p>'));
      var wk = $('[data-mxwork]', b); if (wk) wk.onclick = function () { close(); Y.go('congviec'); };
      var s = $('#mxNew', b); if (s) s.onchange = function () { if (s.value) openThread(s.value); };
      var ng = $('#mxNewG', b); if (ng) ng.onclick = function () { openNewGroup(); };
      b.querySelectorAll('[data-mxmsg]').forEach(function (x) { x.onclick = function () { openThread(x.dataset.mxmsg); }; });
      b.querySelectorAll('[data-gr]').forEach(function (x) { x.onclick = function () { openGroup(x.dataset.gr); }; });
    } catch (x) { b.innerHTML = '<p class="mx-mut">' + esc(x.message) + '</p>'; }
  }
  function memberChecks(list, pre) {
    return list.map(function (m) { return '<label class="mx-chk"><input type="checkbox" value="' + m.user.id + '"' + (pre(m) ? ' checked' : '') + '>' + av(m.user, 34) + '<span>' + esc(m.user.name) + ' <span class="mx-mut mx-small">' + CM[m.circle].ic + '</span></span></label>'; }).join('');
  }
  function openNewGroup() {
    var acc = accepted();
    var b = sheet('<form class="mx-form" id="mxNG"><label>' + L('Tên nhóm') + '<input name="name" maxlength="60" value="' + esc(L('Cả gia đình')) + '"></label></form><p class="mx-lbl">' + L('Chọn người vào nhóm') + '</p>' +
      memberChecks(acc, function (m) { return m.circle === 'family'; }) + '<button class="mx-btn" id="mxNGok" style="width:100%">' + L('Tạo nhóm') + '</button>', { title: L('＋ Tạo nhóm cả gia đình').replace('＋ ', ''), id: 'newgroup' });
    $('#mxNGok', b).onclick = async function () {
      var ids = Array.prototype.map.call(b.querySelectorAll('.mx-chk input:checked'), function (x) { return x.value; });
      if (!ids.length) return toast(L('Bạn chọn ít nhất 1 người nhé'));
      busy(this, true);
      try { var g = await A.post('/groups', { name: $('#mxNG', b).name.value, memberIds: ids }); openGroup(g.id); } catch (x) { err(x); busy(this, false); }
    };
  }
  /* ------------------------------------------------------------ chat sinh động (20/12, lần 5):
     tin nhắn thoại, thả cảm xúc + trả lời từng tin, sticker tiếng Việt, câu đố Nhanh và Đúng trong nhóm,
     nhắc sinh nhật/giỗ/ngày lễ có nút chúc, ghim + album chung, gọi video cả nhà 1 chạm. */
  Object.assign(EN, {
    'Chúc mừng năm mới': 'Happy New Year', 'Chúc mừng': 'Congratulations', 'Nhớ nhà quá': 'Missing home', 'Về ăn cơm nhé': 'Come home for dinner',
    'Cảm ơn cả gia đình': 'Thanks, everyone', 'Thương cả gia đình': 'Love you all', 'Sinh nhật vui vẻ': 'Happy birthday', 'Ngủ ngon nhé': 'Good night',
    'Chào buổi sáng': 'Good morning', 'Cố lên': 'You got this', 'Đang về đây': 'On my way home', 'Hài quá': 'So funny',
    'Trả lời': 'Reply', 'Chép chữ': 'Copy text', 'Đã chép': 'Copied', 'Ghim': 'Pin', 'Bỏ ghim': 'Unpin', 'Đang trả lời {x}': 'Replying to {x}', 'Sticker': 'Stickers', 'Ghi âm': 'Record voice',
    'Đang ghi âm…': 'Recording…', 'Hủy': 'Cancel', 'Gửi tin thoại': 'Send voice message', 'Máy chưa cho ghi âm. Bạn cho phép micro nhé.': 'Microphone is blocked. Please allow it.',
    '🎯 Câu đố': '🎯 Quiz', '🖼️ Album': '🖼️ Album', '📹 Gọi video': '📹 Video call', 'Câu đố cho cả nhóm': 'Quiz for the group', 'Gửi câu này': 'Send this one', 'Đổi câu khác': 'Another one',
    'Đang tải câu hỏi…': 'Loading questions…', '{x} người đã trả lời': '{x} answered', 'Trả lời để xem ai nhanh nhất ⚡': 'Answer to see who is fastest ⚡', 'Nhanh nhất': 'Fastest',
    'Album chung': 'Shared album', 'Chưa có ảnh nào. Gửi ảnh vào nhóm là ảnh tự vào album.': 'No photos yet. Photos sent to the group appear here.',
    'Tin đã ghim': 'Pinned', 'Gửi lời chúc': 'Send wishes', 'Nhắc cả gia đình': 'Remind everyone', 'Cuộc gọi video': 'Video call', 'Tham gia': 'Join', 'Đã kết thúc': 'Ended',
    'Kết thúc': 'End', 'Tắt mic': 'Mute', 'Tắt camera': 'Camera off', 'Đang chờ mọi người vào…': 'Waiting for others to join…', 'Bạn cho phép dùng camera và micro nhé': 'Please allow camera and microphone',
    '{x} đang gọi video': '{x} is video calling', 'Bỏ qua': 'Dismiss', 'Bạn đang trong một cuộc gọi': 'You are already in a call', 'Chưa kết nối được máy chủ, bạn thử lại nhé': 'Cannot reach the server, please try again',
    'Gửi tệp': 'Send a file', 'Tệp này đang trống': 'This file is empty', 'Tệp tối đa 2 MB. Tệp lớn hơn bạn gửi link Drive, OneDrive nhé.': 'Files can be up to 2 MB. For bigger files, send a Drive or OneDrive link.', 'Không đọc được tệp này': 'Could not read this file',
    'Chưa có tin nào. Gửi tin đầu tiên nhé.': 'No messages yet. Send the first one.', 'Công việc': 'Work', 'Tin nhắn với đồng nghiệp và nhóm công việc': 'Messages with co-workers and work groups',
    'Tin nhắn thoại': 'Voice message', 'Ảnh': 'Photo', 'Mọi người': 'Everyone', 'Nhắc: ': 'Reminder: ', 'Chỉ ghim được tối đa 5 tin': 'You can pin up to 5 messages'
  });
  var STK = { tet: ['🧧', 'Chúc mừng năm mới'], chuc: ['🎉', 'Chúc mừng'], nho: ['🏡', 'Nhớ nhà quá'], comnha: ['🍚', 'Về ăn cơm nhé'], camon: ['🙏', 'Cảm ơn cả gia đình'], thuong: ['❤️', 'Thương cả gia đình'],
    sinhnhat: ['🎂', 'Sinh nhật vui vẻ'], ngungon: ['🌙', 'Ngủ ngon nhé'], chaosang: ['☀️', 'Chào buổi sáng'], cofen: ['💪', 'Cố lên'], dangve: ['🛵', 'Đang về đây'], haha: ['😂', 'Hài quá'] };
  var WSTK = ['chuc', 'cofen', 'chaosang', 'sinhnhat']; /* mục Công việc không có sticker nói chuyện gia đình */
  var MEMO = ['❤️', '😂', '😮', '😢', '🙏', '👍'];
  var chat = null; /* trạng thái khung chat đang mở */
  function myId() { var u = A.user(); return u && u.id; }
  function stkHtml(k) { var s = STK[k] || ['💬', k]; return '<div class="mx-stk"><span>' + s[0] + '</span>' + esc(L(s[1])) + '</div>'; }
  function shortOf(m) { return m.kind === 'sticker' ? (STK[m.text] ? STK[m.text][0] + ' ' + L(STK[m.text][1]) : '') : m.kind === 'voice' ? '🎤 ' + L('Tin nhắn thoại') : m.kind === 'quiz' ? '🎯 ' + (m.text || '') : m.kind === 'call' ? '📹 ' + L('Cuộc gọi video') : m.kind === 'file' ? (m.text || '📎') : m.kind === 'task' && window.GIAOVIEC ? (/^✅/.test(m.text) ? '✅ ' + GIAOVIEC.L('Đã xong') : '📋 ' + GIAOVIEC.L('Việc mới')) + ': ' + String(m.text || '').replace(/^\S+ [^:]*: /, '') : (m.text || (m.image ? '📷 ' + L('Ảnh') : '')); }
  function quizHtml(m) {
    var q = m.quiz || {}, rev = q.r != null, h = '<div class="mx-quiz"><b>' + L('🎯 Câu đố') + (q.cat ? ' · <span>' + esc(q.cat) + '</span>' : '') + '</b><p>' + esc(String(q.q || '').replace(/\s*;\s*/g, '\n')) + '</p>';
    (q.a || []).forEach(function (a, i) {
      var n = i + 1, cls = rev ? (n === q.r ? ' ok' : (q.my === n ? ' bad' : '')) : '';
      h += '<button class="mx-qa' + cls + '" data-qa="' + n + '"' + (rev || m.mine ? ' disabled' : '') + '>' + 'ABCD'[i] + '. ' + esc(a) + '</button>';
    });
    if (q.results && q.results.length) h += '<ol class="mx-qr">' + q.results.map(function (r, i) { return '<li' + (r.me ? ' class="me"' : '') + '>' + (r.ok ? (i === 0 ? '⚡ ' : '✓ ') : '✗ ') + esc(r.name) + ' <small>' + r.s + 's</small></li>'; }).join('') + '</ol>';
    else if (!rev) h += '<small class="mx-qn">' + L('Trả lời để xem ai nhanh nhất ⚡') + '</small>';
    h += '<small class="mx-qn">' + L('{x} người đã trả lời', { x: q.count || 0 }) + '</small></div>';
    return h;
  }
  function fsize(n) { return n < 1024 ? n + ' B' : n < 1048576 ? Math.round(n / 1024) + ' KB' : (n / 1048576).toFixed(1) + ' MB'; }
  function fileHtml(f) {
    var x = (/\.([a-z0-9]{1,5})$/i.exec(f.name) || [])[1] || '';
    return '<a class="mx-fi" href="' + esc(src(f.url)) + '" download="' + esc(f.name) + '" target="_blank" rel="noopener"><i>' + esc(x.toUpperCase() || '📎') + '</i><span translate="no"><b>' + esc(f.name) + '</b><small>' + fsize(f.size) + '</small></span><em aria-hidden="true">⬇</em></a>';
  }
  /* Ở mục Công việc: ghi giờ phút, có vạch ngăn giữa các ngày và ảnh người gửi */
  function dayOf(d) { return new Date(d).toLocaleDateString(NGU.l(lang() === 'vi' ? 'vi-VN' : 'en-GB'), { weekday: 'long', day: 'numeric', month: 'numeric' }); }
  function hourOf(d) { d = new Date(d); return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); }
  function bubbles(msgs, group, inPane) {
    var day = '', who = '';
    return msgs.map(function (m) {
      var k = m.kind || 'text', body = '', top = '', f = inPane && m.from ? m.from.id : '';
      if (inPane && dayOf(m.createdAt) !== day) { day = dayOf(m.createdAt); who = ''; top = '<div class="cv-day">' + esc(day) + '</div>'; }
      var first = f !== who; who = f;
      if (m.reply) body += '<div class="mx-rq">↩ <b>' + esc(m.reply.from) + '</b> ' + esc(shortOf(m.reply) || (m.reply.image ? '📷' : '')) + '</div>';
      if (m.off) body += '<i class="mx-off">🚩 ' + esc(m.text) + '</i>'; /* đã báo cáo hoặc đã bị ẩn */
      else if (k === 'sticker') body += stkHtml(m.text);
      else if (k === 'quiz') body += quizHtml(m);
      else if (k === 'meal' && m.meal && window.ANGI) body += window.ANGI.card(m);
      else if (k === 'fund' && m.fund && window.QUY) body += window.QUY.card(m);
      else if (k === 'file' && m.file) body += fileHtml(m.file);
      else if (k === 'task' && window.GIAOVIEC) body += window.GIAOVIEC.card(m);
      else if (k === 'call') body += '<div class="mx-call">📹 <b>' + L('Cuộc gọi video') + '</b>' + (m.call && m.call.live ? '<button class="mx-btn sm" data-mxjoin="' + esc(m.call.room) + '">' + L('Tham gia') + '</button>' : '<small>' + L('Đã kết thúc') + '</small>') + '</div>';
      else {
        if (m.image) body += '<a href="' + esc(src(m.image)) + '" target="_blank" rel="noopener"><img src="' + esc(src(m.image)) + '" alt="" loading="lazy"></a>';
        if (m.audio) body += '<audio controls preload="none" src="' + esc(src(m.audio)) + '"></audio>';
        if (m.text) body += m.at && window.GIAOVIEC ? window.GIAOVIEC.mark(linkify(m.text), m.at, myId()) : linkify(m.text);
      }
      if (m.task && k !== 'task' && window.GIAOVIEC) body += window.GIAOVIEC.chip(m.task);
      var rx = (m.reactions || []).length ? '<div class="mx-brx">' + m.reactions.map(function (r) { return '<span' + (r.mine ? ' class="mine"' : '') + ' title="' + esc((r.who || []).join(', ')) + '">' + r.e + (r.n > 1 ? r.n : '') + '</span>'; }).join('') + '</div>' : '';
      return top + '<div class="mx-bub k-' + k + (m.mine ? ' me' : '') + (inPane && first ? ' dau' : '') + '" data-mid="' + esc(m.id) + '" id="mxm-' + esc(m.id) + '">' + (inPane && first && !m.mine && m.from ? '<span class="cv-av" data-mxu="' + esc(m.from.id) + '">' + av(m.from, 34) + '</span>' : '') + (group && !m.mine && m.from && (!inPane || first) ? '<span class="who">' + esc(m.from.name) + '</span>' : '') +
        body + '<small>' + (inPane ? hourOf(m.createdAt) : ago(m.createdAt)) + '</small>' + rx + '</div>';
    }).join('');
  }
  function remKey(r) { return 'mxrem:' + new Date().toISOString().slice(0, 10) + ':' + r.text; }
  function topHtml(r) {
    var h = '';
    (r.reminders || []).forEach(function (x, i) {
      if (localStorage.getItem(remKey(x))) return;
      h += '<div class="mx-rem"><span>' + esc(x.text) + '</span><button class="mx-btn sm" data-rem="' + i + '">' + (x.k === 'gio' ? '🙏 ' + L('Nhắc cả gia đình') : '🎉 ' + L('Gửi lời chúc')) + '</button></div>';
    });
    if ((r.pins || []).length) h += '<div class="mx-pins"><b>📌 ' + L('Tin đã ghim') + '</b>' + r.pins.map(function (p) { return '<button data-pin="' + esc(p.id) + '">' + esc((p.from && p.from.name ? p.from.name + ': ' : '') + (shortOf(p) || '📷')).slice(0, 90) + '</button>'; }).join('') + '</div>';
    return h;
  }
  function closeMenu() { var x = $('body>.mx-menu'); if (x) x.remove(); }
  function popMenu(html, near) {
    closeMenu();
    var d = document.createElement('div'); d.className = 'mx-menu'; d.innerHTML = html;
    document.body.appendChild(d);
    if (near) { var r = near.getBoundingClientRect(), top = Math.min(window.innerHeight - d.offsetHeight - 8, Math.max(8, r.top - d.offsetHeight - 6)); d.style.top = top + 'px'; }
    setTimeout(function () { document.addEventListener('click', function f(e) { if (!d.contains(e.target)) { d.remove(); document.removeEventListener('click', f, true); } }, true); }, 0);
    return d;
  }
  function msgMenu(m, el) {
    if (m.off) return;
    var pinned = (chat.pins || []).some(function (p) { return p.id === m.id; });
    var job = chat.pane && chat.gid && window.GIAOVIEC && /^(text|file|voice)$/.test(m.kind || 'text'); /* nhóm công việc: biến tin nhắn thành việc */
    var d = popMenu('<div class="mx-emo">' + MEMO.map(function (e) { return '<button data-e="' + e + '">' + e + '</button>'; }).join('') + '</div>' +
      (job ? '<button class="mx-mi" data-act="task">📋 ' + GIAOVIEC.L(m.task ? 'Xem việc' : 'Biến thành việc') + '</button>' : '') + '<button class="mx-mi" data-act="reply">↩ ' + L('Trả lời') + '</button>' + (chat.pane && m.text && !m.kind.match(/sticker|task/) ? '<button class="mx-mi" data-act="copy">📄 ' + L('Chép chữ') + '</button>' : '') + (chat.gid ? '<button class="mx-mi" data-act="pin">📌 ' + L(pinned ? 'Bỏ ghim' : 'Ghim') + '</button>' : '') + (!m.mine && m.from && m.from.id ? '<button class="mx-mi" data-act="rep">🚩 ' + L('Báo cáo') + '</button>' : ''), el);
    d.onclick = async function (e) {
      var b = e.target.closest('button'); if (!b) return; d.remove();
      try {
        if (b.dataset.e) { await A.post('/msg/' + m.id + '/react', { emoji: b.dataset.e }); chat.reload(); }
        else if (b.dataset.act === 'rep') openReport('msg', m.id);
        else if (b.dataset.act === 'reply') setReply(m);
        else if (b.dataset.act === 'task') { if (m.task) window.GIAOVIEC.list(); else window.GIAOVIEC.form(m); }
        else if (b.dataset.act === 'copy') { await navigator.clipboard.writeText(m.text); toast(L('Đã chép')); }
        else if (b.dataset.act === 'pin') { await A.post('/groups/' + chat.gid + '/pin', { messageId: m.id, on: !pinned }); chat.reload(); }
      } catch (x) { err(x); }
    };
  }
  function setReply(m) {
    chat.reply = m; var rp = $('#mxRep', chat.b);
    if (!rp) return;
    if (!m) { rp.hidden = true; rp.innerHTML = ''; return; }
    rp.hidden = false;
    rp.innerHTML = '<span>' + L('Đang trả lời {x}', { x: '<b>' + esc(m.from ? m.from.name : '') + '</b>' }) + ': ' + esc(shortOf(m)).slice(0, 80) + '</span><button type="button" aria-label="' + esc(L('Hủy')) + '">✕</button>';
    $('button', rp).onclick = function () { setReply(null); };
    var i = $('#mxSend input[name=t]', chat.b); i && i.focus();
  }
  async function sendBody(body) {
    if (chat.reply) body.replyTo = chat.reply.id;
    if (chat.pane && chat.gid && body.text && window.GIAOVIEC) body.at = window.GIAOVIEC.tagged(body.text, chat.info);
    await chat.sender(body); setReply(null); chat.reload(true);
  }
  /* ghi âm: bấm 🎤 bắt đầu, ➤ gửi, ✕ hủy, tối đa 60 giây */
  var rec = null;
  async function startRec(f) {
    if (rec) return;
    if (!navigator.mediaDevices || !window.MediaRecorder) return toast(L('Máy chưa cho ghi âm. Bạn cho phép micro nhé.'));
    var st;
    try { st = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (e) { return toast(L('Máy chưa cho ghi âm. Bạn cho phép micro nhé.')); }
    var type = ['audio/webm;codecs=opus', 'audio/mp4', 'audio/webm', 'audio/ogg'].filter(function (t) { return MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(t); })[0];
    var mr = new MediaRecorder(st, type ? { mimeType: type, audioBitsPerSecond: 32000 } : { audioBitsPerSecond: 32000 }), parts = [], t0 = Date.now();
    rec = { mr: mr, st: st, send: false };
    mr.ondataavailable = function (e) { if (e.data && e.data.size) parts.push(e.data); };
    mr.onstop = function () {
      st.getTracks().forEach(function (t) { t.stop(); });
      var go = rec && rec.send; clearInterval(rec && rec.t); rec = null; f.classList.remove('rec');
      if (!go || !parts.length) return;
      var blob = new Blob(parts, { type: (mr.mimeType || type || 'audio/webm') }), fr = new FileReader();
      fr.onload = function () { sendBody({ audio: String(fr.result).replace(/^data:audio\/([^;,]+)[^,]*?(;base64,)/, 'data:audio/$1$2') }).catch(err); };
      fr.readAsDataURL(blob);
    };
    mr.start(500); f.classList.add('rec');
    var lab = $('.mx-rtime', f);
    rec.t = setInterval(function () { var s = Math.floor((Date.now() - t0) / 1000); if (lab) lab.textContent = '● ' + Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); if (s >= 60) stopRec(true); }, 250);
  }
  function stopRec(send) { if (!rec) return; rec.send = send; try { rec.mr.stop(); } catch (e) { } }
  /* câu đố Nhanh và Đúng: lấy từ bộ câu hỏi của game */
  var QDB = null;
  async function pickQuiz() {
    if (!QDB) { var r = await fetch(new URL('../questions.json', HERE).href); QDB = await r.json(); }
    var bad = QDB.cats.map(function (c, i) { return /THOI_SU|HINH_ANH/.test(c.key) ? i : -1; });
    for (var n = 0; n < 50; n++) {
      var q = QDB.q[Math.floor(Math.random() * QDB.q.length)];
      if (bad.indexOf(q[0]) < 0 && q[2] && q[2].length === 4) return { q: q[1], a: q[2], r: q[4], cat: (QDB.cats[q[0]] || {}).name || '' };
    }
  }
  async function quizMenu(btn) {
    var d = popMenu('<b>' + L('Câu đố cho cả nhóm') + '</b><p class="mx-mut">' + L('Đang tải câu hỏi…') + '</p>', btn), q;
    async function show() {
      try { q = await pickQuiz(); } catch (e) { d.innerHTML = '<p class="mx-mut">' + L('Có lỗi, bạn thử lại nhé') + '</p>'; return; }
      d.innerHTML = '<b>' + L('Câu đố cho cả nhóm') + ' · <span class="mx-mut">' + esc(q.cat) + '</span></b><p>' + esc(q.q.replace(/\s*;\s*/g, '\n')) + '</p><ol class="mx-qpre">' + q.a.map(function (a) { return '<li>' + esc(a) + '</li>'; }).join('') + '</ol>' +
        '<div class="mx-row"><button class="mx-btn sm ghost" data-q="again">🔄 ' + L('Đổi câu khác') + '</button><button class="mx-btn sm" data-q="send">' + L('Gửi câu này') + '</button></div>';
    }
    d.onclick = async function (e) {
      var b = e.target.closest('[data-q]'); if (!b) return;
      if (b.dataset.q === 'again') return show();
      d.remove();
      try { await sendBody({ quiz: q }); } catch (x) { err(x); }
    };
    show();
  }
  function openAlbum(gid, name) {
    var b = sheet('<p class="mx-mut">' + L('Đang tải…') + '</p>', { title: L('Album chung') + (name ? ' · ' + name : ''), id: 'album:' + gid });
    A.get('/groups/' + gid + '/album').then(function (list) {
      b.innerHTML = list.length ? '<div class="mx-album">' + list.map(function (p) { return '<a href="' + esc(src(p.image)) + '" target="_blank" rel="noopener" title="' + esc((p.from && p.from.name) || '') + '"><img src="' + esc(src(p.image)) + '" alt="" loading="lazy"></a>'; }).join('') + '</div>'
        : '<p class="mx-mut">' + L('Chưa có ảnh nào. Gửi ảnh vào nhóm là ảnh tự vào album.') + '</p>';
    }).catch(function (x) { b.innerHTML = '<p class="mx-mut">' + esc(x.message) + '</p>'; });
  }

  /* Khung trò chuyện dùng chung cho tin nhắn riêng và nhóm */
  async function chatView(id, title, loader, sender, opt) {
    opt = opt || {};
    clearInterval(threadT); closeMenu(); stopRec(false);
    /* P: mở trong khung của mục Công việc thay cho cửa sổ trượt */
    var P = opt.pane, work = !!P, b = P ? P.body : sheet('<p class="mx-mut">' + L('Đang tải…') + '</p>', { title: title, id: id, keep: opt.keep || sheetId() === id || stack[stack.length - 1] === id /* vừa quay lại từ cửa sổ mở trên chat */ });
    if (P) b.innerHTML = '<p class="mx-mut">' + L('Đang tải…') + '</p>';
    var last = '', lastN = 0, st = chat = { id: id, gid: opt.gid, uid: opt.uid, sender: sender, reply: null, pins: [], msgs: {}, b: b, pane: work };
    var seen = false;
    async function load(force) {
      if (chat !== st) return;
      try {
        var r = await loader();
        var key = JSON.stringify([r.messages, r.pins, r.reminders, r.tasks]);
        if (chat !== st) return; /* đã sang cuộc trò chuyện khác trong lúc chờ: chưa vẽ thì chưa ghi nhớ, lần sau còn vẽ lại */
        if (key === last && !force) return; last = key;
        st.pins = r.pins || []; st.msgs = {}; st.info = r;
        r.messages.forEach(function (m) { st.msgs[m.id] = m; });
        if (P) P.loaded(r); else if (r.title) $('.mx-ttl').textContent = r.title;
        var box = $('#mxTh', b), near = !box || b.scrollHeight - b.scrollTop - b.clientHeight < 120 || r.messages.length > lastN;
        var html = r.messages.length ? bubbles(r.messages, r.group, work) : '<p class="mx-mut">' + L(work ? 'Chưa có tin nào. Gửi tin đầu tiên nhé.' : 'Gửi lời hỏi thăm đầu tiên nhé 👋') + '</p>';
        if (!box) {
          b.innerHTML = (opt.bar || '') + '<div id="mxTop"></div><div id="mxTh" class="mx-th">' + html + '</div>' +
            '<div class="mx-send sticky mx-sendw"><div id="mxRep" class="mx-rep" hidden></div><div id="mxStk" class="mx-stkp" hidden>' + (work ? WSTK : Object.keys(STK)).map(function (k) { return '<button type="button" data-stk="' + k + '">' + STK[k][0] + '<small>' + esc(L(STK[k][1])) + '</small></button>'; }).join('') + '</div>' +
            '<form class="mx-send" id="mxSend"><label class="mx-pic" aria-label="' + esc(L('Gửi ảnh')) + '">📷<input type="file" accept="image/*" hidden></label>' + (work ? '<label class="mx-pic" aria-label="' + esc(L('Gửi tệp')) + '" title="' + esc(L('Gửi tệp')) + '">📎<input type="file" data-tep hidden></label>' : '') + '<button type="button" class="mx-pic" data-tool="stk" aria-label="' + esc(L('Sticker')) + '">😊</button>' +
            '<button type="button" class="mx-pic mx-mic" data-tool="mic" aria-label="' + esc(L('Ghi âm')) + '">🎤</button><span class="mx-rtime">● 0:00</span><button type="button" class="mx-pic mx-rx-x" data-tool="cancel" aria-label="' + esc(L('Hủy')) + '">✕</button>' +
            '<input name="t" maxlength="2000" placeholder="' + esc(L('Nhắn tin…')) + '" autocomplete="off"><button class="mx-btn sm mx-sendb">' + L('Gửi') + '</button></form></div>';
          var f = $('#mxSend', b);
          if (opt.prefill) f.t.value = opt.prefill;
          if (work && opt.gid && window.GIAOVIEC) window.GIAOVIEC.tag(f, function () { return st.info; });
          if (work) { /* nhấn giữ hoặc bấm chuột phải vào tin cũng ra bảng chọn như khi bấm */
            var hold = 0, th = $('#mxTh', b), off = function () { clearTimeout(hold); }, pop = function (t) { var x = t.closest('.mx-bub'), m = x && st.msgs[x.dataset.mid]; if (m && !t.closest('a,audio,button,[data-mxu]')) { msgMenu(m, x); return true; } };
            th.addEventListener('contextmenu', function (e) { off(); if ($('body>.mx-menu') || pop(e.target)) e.preventDefault(); });
            th.addEventListener('touchstart', function (e) { off(); var t = e.target; hold = setTimeout(function () { if (pop(t)) th.held = Date.now(); }, 480); }, { passive: true });
            th.addEventListener('touchmove', off, { passive: true }); th.addEventListener('touchcancel', off);
            th.addEventListener('touchend', function (e) { off(); if (th.held) { th.held = 0; e.preventDefault(); } }); /* thả tay không tính là bấm, để bảng vừa mở không bị đóng */
          }
          f.onsubmit = async function (e) {
            e.preventDefault();
            if (rec) return stopRec(true);
            var v = f.t.value.trim(); if (!v) return; var bt = $('.mx-sendb', f); busy(bt, true);
            try { await sendBody({ text: v }); f.t.value = ''; } catch (x) { err(x); }
            busy(bt, false); f.t.focus();
          };
          $('input[type=file]:not([data-tep])', f).onchange = async function () {
            var file = this.files[0]; if (!file) return; this.value = '';
            try { var img = await A.shrink(file, 1080, 0.78); await sendBody({ text: f.t.value.trim(), image: img }); f.t.value = ''; } catch (x) { err(x); }
          };
          var tep = $('[data-tep]', f); if (tep) tep.onchange = async function () {
            var file = this.files[0], lb = this.closest('label'); if (!file) return; this.value = '';
            if (!file.size) return toast(L('Tệp này đang trống'));
            if (file.size > 2e6) return toast(L('Tệp tối đa 2 MB. Tệp lớn hơn bạn gửi link Drive, OneDrive nhé.'));
            lb.classList.add('mx-busy');
            try {
              var data = await new Promise(function (ok, no) { var fr = new FileReader(); fr.onload = function () { ok(String(fr.result)); }; fr.onerror = function () { no(new Error(L('Không đọc được tệp này'))); }; fr.readAsDataURL(file); });
              if (chat === st) await sendBody({ file: { name: file.name, data: data } });
            } catch (x) { err(x); }
            lb.classList.remove('mx-busy');
          };
          f.addEventListener('click', function (e) {
            var t = e.target.closest('[data-tool]'); if (!t) return;
            if (t.dataset.tool === 'stk') { var p = $('#mxStk', b); p.hidden = !p.hidden; }
            else if (t.dataset.tool === 'mic') startRec(f);
            else if (t.dataset.tool === 'cancel') stopRec(false);
          });
          $('#mxStk', b).onclick = function (e) { var s = e.target.closest('[data-stk]'); if (!s) return; this.hidden = true; sendBody({ sticker: s.dataset.stk }).catch(err); };
          $('#mxTh', b).addEventListener('click', function (e) {
            var q = e.target.closest('[data-qa]'), j = e.target.closest('[data-mxjoin]'), bub = e.target.closest('.mx-bub');
            if (q) { e.stopPropagation(); q.disabled = true; A.post('/msg/' + bub.dataset.mid + '/answer', { c: +q.dataset.qa }).then(function () { load(true); }, err); return; }
            if (j) { joinCall(j.dataset.mxjoin, opt.targets ? opt.targets() : []); return; }
            if (!bub || e.target.closest('a,audio,button,[data-mxu]')) return;
            var m = st.msgs[bub.dataset.mid]; if (m) msgMenu(m, bub);
          });
          $('#mxTop', b).addEventListener('click', function (e) {
            var p = e.target.closest('[data-pin]'), rb = e.target.closest('[data-rem]');
            if (p) { var el = $('#mxm-' + p.dataset.pin, b); if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'center' }); el.classList.add('flash'); setTimeout(function () { el.classList.remove('flash'); }, 1500); } }
            if (rb) {
              var x = (st.info.reminders || [])[+rb.dataset.rem]; if (!x) return;
              localStorage.setItem(remKey(x), '1');
              var body = x.k === 'bday' ? { sticker: 'sinhnhat' } : x.k === 'gio' ? { text: L('Nhắc: ') + x.text.replace(/^\S+\s/, '') } : { sticker: /Tết|New Year/i.test(x.text) ? 'tet' : 'chuc' };
              sendBody(body).catch(err);
            }
          });
          if (opt.bind) opt.bind(b);
          if (!P || P.focus) setTimeout(function () { var i = $('#mxSend input[name=t]', b); i && i.focus({ preventScroll: true }); }, 50);
        } else box.innerHTML = html;
        $('#mxTop', b).innerHTML = topHtml(r);
        if (near) b.scrollTop = b.scrollHeight;
        lastN = r.messages.length;
        if (!seen && counts.m) { clearTimeout(liveT); liveT = setTimeout(refreshMe, 300); } seen = true; /* vừa đọc xong: hỏi lại số tin chưa đọc một lần */
      } catch (x) {
        if (P) { /* khung Công việc nằm lâu trên màn: mạng chập thì giữ nguyên chữ đang gõ, chưa có gì thì cho bấm thử lại */
          if (chat !== st || $('#mxTh', b)) return;
          b.innerHTML = '<div class="cv-hi"><p>' + esc(x.message) + '</p><button class="mx-btn">' + L('Thử lại') + '</button></div>';
          $('button', b).onclick = function () { b.innerHTML = '<p class="mx-mut">' + L('Đang tải…') + '</p>'; load(true); }; return;
        }
        b.innerHTML = '<p class="mx-mut">' + esc(x.message) + '</p>'; clearInterval(threadT);
      }
    }
    st.reload = load;
    var cur = curChat = { id: id, load: load };
    if (P) {
      clearInterval(pane && pane.t);
      pane = { id: id, off: function () { clearInterval(this.t); pane = null; stopRec(false); if (chat === st) { chat = null; curChat = null; } },
        wake: function () { if (chat && chat !== st && chat.pane) return; chat = st; curChat = cur; load(); }, /* cửa sổ che bên trên vừa đóng */
        t: setInterval(function () { if (chat === st && curChat === cur && document.visibilityState === 'visible' && !liveOn()) load(); }, 6000) };
      return load();
    }
    await load();
    threadT = setInterval(function () {
      if (sheetId() !== id) return clearInterval(threadT);
      if (document.visibilityState === 'visible' && !(sock && sock.connected)) load();
    }, 6000);
    return b;
  }
  document.addEventListener('click', function (e) { var x = e.target.closest('[data-mxnhom]'); if (x) goPush('nhom:' + x.dataset.mxnhom); x = e.target.closest('[data-mxviec]'); if (x) goPush('viec:' + x.dataset.mxviec); });
  document.addEventListener('click', function (e) { var x = e.target.closest('[data-mxmsg]'); if (x && !x.onclick) openThread(x.dataset.mxmsg); });
  async function startCallFrom(sender, targets) {
    if (call) return toast(L('Bạn đang trong một cuộc gọi'));
    try {
      var r = await sender({ call: true });
      var m = (r.messages || []).filter(function (x) { return x.kind === 'call' && x.mine; }).pop();
      if (m) joinCall(m.call.room, targets);
      if (chat) chat.reload(true);
    } catch (x) { err(x); }
  }
  function isWorker() { return accepted().some(function (m) { return m.circle === 'colleagues'; }); }
  function inWork() { return window.CONGVIEC && !(window.VIEC && VIEC.on()); }
  function openThread(uid, keep, prefill, P) {
    if (needLogin()) return;
    if (!P && isMate(uid) && inWork()) { close(); return window.CONGVIEC.open('th', uid, prefill); }
    backTo.th = function (x) { openThread(x, true); };
    var bar = '<div class="mx-row mx-gbar"><span class="mx-mut mx-small" style="flex:1"></span><button class="mx-btn sm ghost" data-ga="call">' + L('📹 Gọi video') + '</button></div>';
    return chatView('th:' + uid, L('Tin nhắn'), async function () { var r = await A.get('/messages/' + uid); r.title = r.user.name; return r; },
      function (body) { return A.post('/messages/' + uid, body); },
      { uid: uid, prefill: prefill, bar: P ? '' : bar, pane: P, targets: function () { return [uid]; },
        bind: function (b) { if (P) P.call = function () { startCallFrom(function (body) { return A.post('/messages/' + uid, body); }, [uid]); }; else $('[data-ga=call]', b).onclick = function () { startCallFrom(function (body) { return A.post('/messages/' + uid, body); }, [uid]); }; } });
  }
  /* Thêm người đã kết nối vào nhóm; have: những người đang ở trong nhóm; done: chạy sau khi thêm xong */
  function addPeople(gid, have, done, invite) {
    var rest = accepted().filter(function (m) { return have.indexOf(m.user.id) < 0; });
    var s = sheet((invite ? '<button class="mx-btn ghost" data-qy-inv="' + esc(gid) + '" style="width:100%">' + L('🔗 Gửi link mời vào nhóm') + '</button>' : '') + (rest.length ? memberChecks(rest, function () { return false; }) + '<button class="mx-btn" id="mxGAok" style="width:100%">' + L('Thêm vào nhóm') + '</button>' : '<p class="mx-mut">' + L('Mọi người thân đã ở trong nhóm.') + '</p>'), { title: L('＋ Thêm người').replace('＋ ', ''), id: 'gadd:' + gid });
    var ok = $('#mxGAok', s); if (ok) ok.onclick = async function () {
      var ids = Array.prototype.map.call(s.querySelectorAll('.mx-chk input:checked'), function (x) { return x.value; });
      if (!ids.length) return toast(L('Bạn chọn ít nhất 1 người nhé'));
      busy(this, true);
      try { await A.post('/groups/' + gid + '/members', { memberIds: ids }); done(); } catch (x) { err(x); busy(this, false); }
    };
  }
  async function openGroup(gid, keep, P, prefill) {
    if (needLogin()) return;
    backTo.gr = function (x) { openGroup(x); };
    var info = null, send = function (body) { return A.post('/groups/' + gid + '/messages', body); };
    var targets = function () { var me = myId(); return ((info && info.members) || []).map(function (u) { return u.id; }).filter(function (x) { return x !== me; }); };
    var bar = '<div class="mx-gbar"><span class="mx-mut mx-small mx-gmem"></span><div class="mx-row"><button class="mx-btn sm" data-ga="call">' + L('📹 Gọi video') + '</button><button class="mx-btn sm ghost" data-ga="quiz">' + L('🎯 Câu đố') + '</button><button class="mx-btn sm ghost" data-ga="album">' + L('🖼️ Album') + '</button>' +
      '<button class="mx-btn sm ghost" data-ga="add">' + L('＋ Thêm người') + '</button><button class="mx-btn sm ghost" data-ga="leave">' + L('Rời nhóm') + '</button></div></div>';
    await chatView('gr:' + gid, L('Nhóm chat'), async function () {
      var r = await A.get('/groups/' + gid); info = r; r.title = r.group.name; r.groupInfo = r.group; r.group = true;
      var mm = $('.mx-gmem'); if (mm) mm.textContent = (r.members || []).map(function (u) { return u.name; }).join(', ');
      return r;
    }, send, { gid: gid, keep: keep, bar: P ? '' : bar, pane: P, prefill: prefill, targets: targets, bind: function (bb) {
      if (P) { P.call = function () { startCallFrom(send, targets()); }; return; }
      if (info.groupInfo.work && inWork()) return setTimeout(function () { close(); window.CONGVIEC.open('gr', gid); }, 0);
      if (info.groupInfo.fund && window.QUY) $('.mx-gbar', bb).insertAdjacentHTML('beforebegin', window.QUY.tabs(gid, 'c', info.groupInfo.fundAt));
      if (info.groupInfo.fund && window.ANGI) window.ANGI.chat(bb, gid, info.groupInfo.circle);
      if (info.groupInfo.give) $('.mx-gbar', bb).classList.add('give');
      $('[data-ga=call]', bb).onclick = function () { startCallFrom(send, targets()); };
      $('[data-ga=quiz]', bb).onclick = function () { quizMenu(this); };
      $('[data-ga=album]', bb).onclick = function () { openAlbum(gid, info && info.groupInfo ? info.groupInfo.name : ''); };
      $('[data-ga=add]', bb).onclick = function () {
        addPeople(gid, ((info && info.members) || []).map(function (u) { return u.id; }), function () { stack.pop(); openGroup(gid); }, info && info.groupInfo.own && info.groupInfo.fund);
      };
      $('[data-ga=leave]', bb).onclick = async function () {
        if (!confirm(L('Rời nhóm này?'))) return;
        try { await A.post('/groups/' + gid + '/leave'); stack.pop(); openMsgs(); } catch (x) { err(x); }
      };
    } });
  }

  /* ------------------------------------------------------------ gọi video cả nhà (WebRTC nhiều người, tín hiệu qua Socket.IO) */
  var call = null;
  var ICE = [{ urls: 'stun:stun.l.google.com:19302' }, { urls: 'stun:stun1.l.google.com:19302' }]; var iceAt = 0;
  function rtcSend(to, type, data) { if (sock && call) sock.emit('mxh-rtc', { to: to, room: call.room, type: type, data: data }); }
  async function joinCall(room, targets) {
    if (call) { if (call.room === room) return; return toast(L('Bạn đang trong một cuộc gọi')); }
    hideRing();
    await connectLive();
    if (!sock) return toast(L('Chưa kết nối được máy chủ, bạn thử lại nhé'));
    /* Máy chủ chuyển tiếp (TURN) để gọi được cả qua 4G, mạng công ty; máy chủ chưa cấu hình thì vẫn dùng STUN */
    if (!iceAt || Date.now() - iceAt > 3600e3) { try { var ic = await A.get('/rtc/ice'); if (ic && ic.iceServers && ic.iceServers.length) { ICE = ic.iceServers; iceAt = Date.now(); } } catch (e) { } }
    var stream;
    try { stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 480 } }, audio: true }); }
    catch (e) { try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (e2) { return toast(L('Bạn cho phép dùng camera và micro nhé')); } }
    call = { room: room, peers: {}, local: stream, targets: targets || [] };
    var ov = document.createElement('div'); ov.className = 'mx-callov'; ov.id = 'mxCall';
    ov.innerHTML = Y.shTag('call') + '<div class="mx-vgrid"><div class="mx-tile me"><video autoplay playsinline muted></video><span>' + esc((A.user() || {}).name || '') + '</span></div></div><p class="mx-cwait">' + L('Đang chờ mọi người vào…') + '</p>' +
      '<div class="mx-cbar"><button data-c="mic" aria-label="' + esc(L('Tắt mic')) + '">🎤</button><button data-c="cam" aria-label="' + esc(L('Tắt camera')) + '">📷</button><button data-c="end" class="end" aria-label="' + esc(L('Kết thúc')) + '">📞 ' + L('Kết thúc') + '</button></div>';
    document.body.appendChild(ov);
    var v = $('.me video', ov); v.srcObject = stream;
    ov.onclick = function (e) {
      var b = e.target.closest('[data-c]'); if (!b) return;
      if (b.dataset.c === 'end') return endCall();
      var kind = b.dataset.c === 'mic' ? 'audio' : 'video';
      stream.getTracks().forEach(function (t) { if (t.kind === kind) { t.enabled = !t.enabled; b.classList.toggle('off', !t.enabled); } });
    };
    call.targets.forEach(function (t) { rtcSend(t, 'join'); });
  }
  function peer(uid, name) {
    var p = call.peers[uid];
    if (p) return p;
    var pc = new RTCPeerConnection({ iceServers: ICE });
    p = call.peers[uid] = { pc: pc, name: name, q: [] };
    call.local.getTracks().forEach(function (t) { pc.addTrack(t, call.local); });
    pc.onicecandidate = function (e) { if (e.candidate) rtcSend(uid, 'ice', e.candidate.toJSON ? e.candidate.toJSON() : e.candidate); };
    pc.ontrack = function (e) {
      var ov = $('#mxCall'); if (!ov) return;
      var tile = $('[data-peer="' + uid + '"]', ov);
      if (!tile) { tile = document.createElement('div'); tile.className = 'mx-tile'; tile.dataset.peer = uid; tile.innerHTML = '<video autoplay playsinline></video><span>' + esc(name || '') + '</span>'; $('.mx-vgrid', ov).appendChild(tile); }
      $('video', tile).srcObject = e.streams[0];
      var w = $('.mx-cwait', ov); if (w) w.hidden = true;
    };
    pc.onconnectionstatechange = function () { if (['failed', 'closed'].indexOf(pc.connectionState) >= 0) dropPeer(uid); };
    return p;
  }
  function dropPeer(uid) {
    if (!call || !call.peers[uid]) return;
    try { call.peers[uid].pc.close(); } catch (e) { }
    delete call.peers[uid];
    var t = $('[data-peer="' + uid + '"]'); if (t) t.remove();
  }
  async function flushIce(p) { while (p.q.length) { try { await p.pc.addIceCandidate(p.q.shift()); } catch (e) { } } }
  async function onRtc(d) {
    if (!call || !d || d.room !== call.room) return;
    try {
      if (d.type === 'join') {
        if (call.targets.indexOf(d.from) < 0) call.targets.push(d.from);
        var p = peer(d.from, d.name);
        await p.pc.setLocalDescription(await p.pc.createOffer());
        rtcSend(d.from, 'offer', p.pc.localDescription);
      } else if (d.type === 'offer') {
        var p2 = peer(d.from, d.name);
        if (p2.pc.signalingState !== 'stable') { if (String(myId()) < String(d.from)) return; await p2.pc.setLocalDescription({ type: 'rollback' }); }
        await p2.pc.setRemoteDescription(d.data);
        await flushIce(p2);
        await p2.pc.setLocalDescription(await p2.pc.createAnswer());
        rtcSend(d.from, 'answer', p2.pc.localDescription);
      } else if (d.type === 'answer') {
        var p3 = call.peers[d.from]; if (!p3) return;
        await p3.pc.setRemoteDescription(d.data); await flushIce(p3);
      } else if (d.type === 'ice') {
        var p4 = call.peers[d.from]; if (!p4) return;
        if (p4.pc.remoteDescription) await p4.pc.addIceCandidate(d.data); else p4.q.push(d.data);
      } else if (d.type === 'bye') dropPeer(d.from);
    } catch (e) { console.warn('rtc', e); }
  }
  function endCall() {
    if (!call) return;
    Object.keys(call.peers).forEach(function (u) { rtcSend(u, 'bye'); dropPeer(u); });
    call.local.getTracks().forEach(function (t) { t.stop(); });
    call = null;
    var ov = $('#mxCall'); if (ov) ov.remove();
  }
  window.addEventListener('pagehide', endCall);
  /* có người gọi: hiện dải mời tham gia */
  var ringT = 0;
  function hideRing() { var r = $('#mxCallRing'); if (r) r.remove(); clearTimeout(ringT); }
  async function showRing(d) {
    if (call || !d.room) return;
    hideRing();
    var targets = [], who = '';
    try {
      if (d.groupId) { var g = await A.get('/groups/' + d.groupId); var me = myId(); targets = g.members.map(function (u) { return u.id; }).filter(function (x) { return x !== me; }); who = g.group.name; }
      else { targets = [d.from]; var t = await A.get('/messages/' + d.from); who = t.user.name; }
    } catch (e) { return; }
    var r = document.createElement('div'); r.id = 'mxCallRing'; r.className = 'mx-callring';
    r.innerHTML = '<span>📹 ' + esc(L('{x} đang gọi video', { x: who })) + '</span><button class="mx-btn sm" data-r="join">' + L('Tham gia') + '</button><button class="mx-btn sm ghost" data-r="no">' + L('Bỏ qua') + '</button>';
    document.body.appendChild(r);
    r.onclick = function (e) { var b = e.target.closest('[data-r]'); if (!b) return; hideRing(); if (b.dataset.r === 'join') joinCall(d.room, targets); };
    ringT = setTimeout(hideRing, 60000);
  }

  /* ------------------------------------------------------------ giữ chân (đánh giá lần 4, 20/12):
     mở đầu "Mời 3 người thân", Bố mẹ bình an 1 chạm, Đố vui 8 giờ tối của cả nhà,
     màn mẫu nối dữ liệu thật (Phòng gọi, Lịch giỗ, Album), ẩn Quỹ chung + Lịch chăm bố mẹ mẫu. */
  Object.assign(EN, {
    '🏡 Gia đình mình trên Zoyume: {n}/3 người': '🏡 Your family on Zoyume: {n}/3 people', 'Mời người thân vào vòng Gia đình': 'Invite family members to your Family circle',
    '🔗 Mời qua Zalo': '🔗 Invite via Zalo', 'Thêm ngày sinh để cả gia đình nhớ chúc': 'Add your birthday so family remembers', 'Thêm': 'Add',
    'Bật thông báo khi người thân nhắn': 'Turn on notifications for family messages', 'Bật': 'Turn on', 'Để sau': 'Later',
    'Khi có người thân, bạn có nhóm chat cả gia đình, đố vui 8 giờ tối và nút Bình an.': 'With family here you get a family chat, an 8 PM quiz and the Safe & sound button.',
    '☀️ Báo bình an': '☀️ I am safe & sound', '💚 Hôm nay đã báo bình an': '💚 Reported safe today', 'chưa báo': 'not yet', 'Bình an hôm nay': 'Safe & sound today',
    'Nhắc người thân gọi hỏi thăm nếu tôi quên báo (cho ông bà, bố mẹ)': 'Remind my family to call if I forget (for grandparents, parents)',
    'Đã báo cả gia đình: bạn bình an 💚': 'Your family knows you are fine 💚',
    '🎯 Đố vui 8 giờ tối của cả gia đình đã có': '🎯 Tonight\'s 8 PM family quiz is ready', '🎯 8 giờ tối nay có 3 câu đố cho cả gia đình': '🎯 3 quiz questions for the family at 8 PM tonight',
    'Vào chơi': 'Play', 'Mở nhóm Gia đình': 'Open family chat', 'Ai cũng trả lời được, xem ai nhanh nhất hôm nay. Không tính chuỗi ngày.': 'Everyone answers, see who is fastest today. No streaks.',
    'Gọi video cả gia đình': 'Family video call', 'Cuộc gọi thật với những người trong vòng Gia đình. Ai đang mở app sẽ thấy lời mời tham gia.': 'A real call with your Family circle. Anyone with the app open sees an invite to join.',
    '📹 Gọi cả gia đình ngay': '📹 Call the family now', '💬 Mở nhóm chat Gia đình': '💬 Open family chat',
    'Lịch giỗ, sinh nhật, ngày lễ': 'Memorials, birthdays, holidays', 'Lấy từ người thân đã kết nối và gia phả của họ (ngày giỗ âm lịch). Nhóm chat cả gia đình cũng tự nhắc trước vài ngày.': 'From connected family members and your family trees (lunar memorial days). The family chat also reminds a few days ahead.',
    'Chưa có ngày nào trong 90 ngày tới.': 'Nothing in the next 90 days.', '📷 Album chung của gia đình': '📷 Family shared album', '📷 Thêm ảnh': '📷 Add photo',
    'Ảnh gửi vào nhóm chat Gia đình tự vào đây, ai trong gia đình cũng xem được.': 'Photos sent to the family chat appear here for everyone at home.', 'Album theo từng người': 'Albums by person',
    'Đang làm lại để cả gia đình cùng dùng thật': 'Being rebuilt so the whole family can use it for real', 'Tạm thời bạn bàn chuyện này trong nhóm chat Gia đình nhé.': 'For now, discuss this in the family chat.',
    'Chưa có ai trong vòng Gia đình để gọi. Mời một người, họ đồng ý là gọi được ngay.': 'No one in your Family circle to call yet. Invite someone, and once they accept you can call right away.', 'Sở thích, ước mơ, cách chăm sóc tôi': 'My likes, dreams and care notes',
    'Ngày gia đình mình tự ghi': 'Dates we added ourselves', 'Mời ít nhất 1 người vào vòng Gia đình trước nhé': 'Invite at least one person to your Family circle first', '💌 Gửi tương lai': '💌 Letters to the future'
  });
  var famGid = null, peaceD = null, peaceAt = 0, evD = null, evAt = 0, albD = null, albAt = 0;
  function famN() { return (me && me.familyLinked) || 0; }
  function realOn() { return !!(A.token() && famN() > 0); }
  function vnHour() { return (new Date().getUTCHours() + 7) % 24; }
  async function famGroup() {
    if (famGid) return famGid;
    if (!famN()) throw new Error(L('Mời ít nhất 1 người vào vòng Gia đình trước nhé'));
    var r = await A.post('/groups/ring', { circle: 'family', name: cn('family') }); famGid = r.id; return famGid;
  }
  function hcHtml() {
    if (!A.token() || !me) return '';
    var h = me.elder ? elderHtml() : '', n = famN();
    if (n < 3 && !me.elder && !localStorage.getItem('mx-ob')) {
      var pushOn = pushIsOn();
      var st = [[n > 0, L('Mời người thân vào vòng Gia đình'), '<button class="mx-btn sm" data-obshare>' + L('🔗 Mời qua Zalo') + '</button>'],
        [!!localStorage.getItem('mx-eld-made'), L('Bố mẹ, ông bà không rành điện thoại? Tạo sẵn tài khoản, gửi 1 link là vào'), '<button class="mx-btn sm" data-elder>' + L('👵 Mời bố mẹ') + '</button>'],
        [!!me.birthday, L('Thêm ngày sinh để cả gia đình nhớ chúc'), '<button class="mx-btn sm ghost" data-mx="me">' + L('Thêm') + '</button>']];
      if (webPushOk() || nativePush()) st.push([pushOn, L('Bật thông báo khi người thân nhắn'), '<button class="mx-btn sm ghost" data-obpush>' + L('Bật') + '</button>']);
      h += '<div class="mx-ob"><b>' + L('🏡 Gia đình mình trên Zoyume: {n}/3 người', { n: n }) + '</b><div class="mx-obbar"><i style="width:' + Math.round(Math.min(n, 3) / 3 * 100) + '%"></i></div>' +
        '<ol>' + st.map(function (s, i) { return '<li class="' + (s[0] ? 'done' : '') + '"><span>' + (s[0] ? '✅ ' : '') + esc(s[1]) + '</span>' + (s[0] && i ? '' : s[2]) + '</li>'; }).join('') + '</ol>' +
        '<p class="mx-mut mx-small">' + L('Khi có người thân, bạn có nhóm chat cả gia đình, đố vui 8 giờ tối và nút Bình an.') + '</p><button class="mx-lnk" data-obhide>' + L('Để sau') + '</button></div>';
    }
    if (!me.elder && (n > 0 || me.peace)) {
      var d = peaceD, today = d ? d.me.today : me.peaceToday;
      h += '<div class="mx-peace"><button class="mx-pbtn' + (today ? ' ok' : '') + '" data-peace' + (today ? ' disabled' : '') + '>' + (today ? L('💚 Hôm nay đã báo bình an') : L('☀️ Báo bình an')) + '</button>' +
        (d && d.family.length ? '<div class="mx-pfam"><small>' + L('Bình an hôm nay') + ':</small> ' + d.family.map(function (r) {
          return '<span class="' + (r.today ? 'ok' : '') + '">' + (r.today ? '💚 ' : '⏳ ') + esc(r.user.name) + ' ' + (r.today ? new Date(r.at).toLocaleTimeString(lang() === 'vi' ? 'vi-VN' : NGU.l('en-US'), { hour: '2-digit', minute: '2-digit' }) : L('chưa báo')) + '</span>';
        }).join('') + '</div>' : '') +
        (me.elder ? '' : '<button class="mx-lnk mx-small" data-elder>' + L('👵 Tài khoản cho bố mẹ, ông bà (vào bằng link, chữ to)') + '</button> ') +
        '<label class="mx-small mx-pon"><input type="checkbox" data-peaceon' + (me.peace ? ' checked' : '') + '> ' + L('Nhắc người thân gọi hỏi thăm nếu tôi quên báo (cho ông bà, bố mẹ)') + '</label></div>';
    }
    if (n > 0 && !me.elder) {
      var ready = vnHour() >= 20;
      h += '<div class="mx-daily' + (ready ? ' on' : '') + '"><span><b>' + (ready ? L('🎯 Đố vui 8 giờ tối của cả gia đình đã có') : L('🎯 8 giờ tối nay có 3 câu đố cho cả gia đình')) + '</b><small>' + L('Ai cũng trả lời được, xem ai nhanh nhất hôm nay. Không tính chuỗi ngày.') + '</small></span><button class="mx-btn sm' + (ready ? '' : ' ghost') + '" data-daily>' + (ready ? L('Vào chơi') : L('Mở nhóm Gia đình')) + '</button></div>';
    }
    return h;
  }
  function paintHC() { var el = $('#mxHC'); if (el) { var h = hcHtml(); if (el.innerHTML !== h) el.innerHTML = h; } }
  async function loadPeace(force) {
    if (!A.token() || !me || (!famN() && !me.peace)) return;
    if (!force && Date.now() - peaceAt < (liveOn() ? 300000 : 60000)) return;
    peaceAt = Date.now();
    try { peaceD = await A.get('/peace'); } catch (e) { }
    paintHC();
  }
  function evHtml() {
    if (!evD) return '<p class="mx-mut">' + L('Đang tải…') + '</p>';
    if (!evD.length) return '<p class="mx-mut">' + L('Chưa có ngày nào trong 90 ngày tới.') + '</p>';
    return '<div class="mx-evl">' + evD.map(function (e) { return '<div class="mx-ev k-' + e.k + '"><b>' + esc(e.date || '') + '</b><span>' + esc(e.text) + '</span></div>'; }).join('') + '</div>';
  }
  async function loadEvents() {
    if (Date.now() - evAt < 300000 && evD) return;
    evAt = Date.now();
    try { evD = await A.get('/events?days=90'); } catch (e) { evD = []; }
    var el = $('#mxEv'); if (el) el.innerHTML = evHtml();
  }
  function albHtml() {
    if (!albD) return '<p class="mx-mut">' + L('Đang tải…') + '</p>';
    if (!albD.length) return '<p class="mx-mut mx-small">' + L('Ảnh gửi vào nhóm chat Gia đình tự vào đây, ai trong gia đình cũng xem được.') + '</p>';
    return '<div class="mx-album">' + albD.slice(0, 60).map(function (p) { return '<a href="' + esc(src(p.image)) + '" target="_blank" rel="noopener"><img src="' + esc(src(p.image)) + '" alt="" loading="lazy"></a>'; }).join('') + '</div>';
  }
  async function loadAlb(force) {
    if (!force && Date.now() - albAt < 120000 && albD) return;
    albAt = Date.now();
    try { albD = await A.get('/groups/' + (await famGroup()) + '/album'); } catch (e) { albD = []; }
    var el = $('#mxAlb'); if (el) el.innerHTML = albHtml();
  }
  var _vcall = Y.V.vcall;
  Y.V.vcall = function () {
    if (Y.arg === 'f' && !A.token()) return '<h1>📹 ' + L('Gọi video cả gia đình') + '</h1><p class="mut">' + L('Đăng nhập để kết nối với người thân.') + '</p><button class="mx-btn" data-mx="login">' + L('Tạo tài khoản / Đăng nhập') + '</button>';
    if (Y.arg !== 'f') return _vcall();
    if (!realOn()) return '<h1>💬 ' + Y.t('rt_fchat') + '</h1><p>' + L('Chưa có ai trong vòng Gia đình để gọi. Mời một người, họ đồng ý là gọi được ngay.') + '</p><div class="mx-row"><button class="mx-btn" data-obshare>' + L('🔗 Mời qua Zalo') + '</button><button class="mx-btn ghost" data-mx="people">' + L('👥 Người thân của tôi') + '</button></div>';
    return '<h1>📹 ' + L('Gọi video cả gia đình') + '</h1><p class="mut">' + L('Cuộc gọi thật với những người trong vòng Gia đình. Ai đang mở app sẽ thấy lời mời tham gia.') + '</p>' +
      '<div class="mx-row"><button class="mx-btn" data-famcall>' + L('📹 Gọi cả gia đình ngay') + '</button><button class="mx-btn ghost" data-daily>' + L('💬 Mở nhóm chat Gia đình') + '</button></div>';
  };
  var _famcal = Y.V.famcal;
  Y.V.famcal = function () {
    var own = _famcal();
    if (!realOn()) return own;
    loadEvents();
    return '<h1>🕯️ ' + L('Lịch giỗ, sinh nhật, ngày lễ') + '</h1><p class="mut">' + L('Lấy từ người thân đã kết nối và gia phả của họ (ngày giỗ âm lịch). Nhóm chat cả gia đình cũng tự nhắc trước vài ngày.') + '</p><div id="mxEv">' + evHtml() + '</div><h2>' + L('Ngày gia đình mình tự ghi') + '</h2>' + own.slice(own.indexOf('</h1>') + 5);
  };
  var _famalb = Y.V.famalb;
  Y.V.famalb = function () {
    var h = _famalb();
    if (!realOn()) return h;
    loadAlb();
    return '<section class="mx-ralb"><div class="mx-row" style="align-items:center"><h2 style="flex:1;margin:0">' + L('📷 Album chung của gia đình') + '</h2><label class="mx-btn sm">' + L('📷 Thêm ảnh') + '<input type="file" accept="image/*" hidden data-albup></label></div><div id="mxAlb">' + albHtml() + '</div></section>' +
      '<h2 class="mx-small" style="opacity:.75">' + L('Album theo từng người') + '</h2>' + h;
  };
  function soon(title) {
    return function () { return '<h1>' + title + '</h1><div class="mx-note">🛠️ ' + L('Đang làm lại để cả gia đình cùng dùng thật') + '<br>' + L('Tạm thời bạn bàn chuyện này trong nhóm chat Gia đình nhé.') + '<br><button class="mx-btn sm" data-daily>' + L('💬 Mở nhóm chat Gia đình') + '</button></div>'; };
  }
  Y.V.famfund = soon('💰 ' + Y.t('rt_famfund'));
  Y.V.famcare = soon('🧓 ' + Y.t('rt_famcare'));
  document.addEventListener('click', async function (e) {
    var t = e.target.closest('[data-peace],[data-obshare],[data-obpush],[data-obhide],[data-daily],[data-famcall]');
    if (!t) return;
    if (t.hasAttribute('data-obhide')) { localStorage.setItem('mx-ob', '1'); paintHC(); return; }
    if (needLogin()) return;
    if (t.hasAttribute('data-obshare')) return shareInvite('family', t);
    if (t.hasAttribute('data-obpush')) { await enablePush(t, true); paintHC(); return; }
    if (t.hasAttribute('data-peace')) {
      busy(t, true);
      try { peaceD = await A.post('/peace'); peaceAt = Date.now(); me.peaceToday = true; toast(L('Đã báo cả gia đình: bạn bình an 💚')); } catch (x) { err(x); }
      busy(t, false); paintHC(); return;
    }
    /* Chưa có ai trong vòng Gia đình: sang màn có nút mời, không chỉ báo lỗi */
    if (me && !famN()) { if (Y.view !== 'vcall') Y.go('vcall', 'f'); else toast(L('Mời ít nhất 1 người vào vòng Gia đình trước nhé')); return; }
    busy(t, true);
    try {
      var gid = await famGroup();
      await openGroup(gid);
      if (t.hasAttribute('data-famcall')) { var c = $('[data-ga=call]'); if (c) c.click(); }
      else { var q = document.querySelectorAll('#mxTh .mx-bub.k-quiz'); if (q.length) q[Math.max(0, q.length - 3)].scrollIntoView({ block: 'center' }); }
    } catch (x) { err(x); }
    busy(t, false);
  });
  document.addEventListener('change', async function (e) {
    var t = e.target;
    if (t.matches && t.matches('[data-peaceon]')) {
      try { me = await A.patch('/me', { peace: t.checked }); peaceAt = 0; loadPeace(true); } catch (x) { err(x); t.checked = !t.checked; }
    }
    if (t.matches && t.matches('[data-albup]')) {
      var file = t.files[0]; if (!file) return; t.value = '';
      try { var img = await A.shrink(file, 1080, 0.78); await A.post('/groups/' + (await famGroup()) + '/messages', { text: '', image: img }); loadAlb(true); } catch (x) { err(x); }
    }
  });


  /* ------------------------------------------------------------ mời bố mẹ 1 chạm (đánh giá lần 6)
     Con cháu tạo sẵn tài khoản cho bố mẹ, ông bà; gửi 1 link qua Zalo; bố mẹ bấm là vào, không cần mật khẩu.
     Link dùng 1 lần, mất máy thì con tạo link mới. Tài khoản này mở giao diện chữ to: Bình an, đố vui, nhắn, gọi. */
  function elderUrl(code) { var u = publicUrl(); u.searchParams.set('ongba', code); return u.href; }
  async function shareElder(r, btn) {
    var url = elderUrl(r.code), text = L('{x} ơi, bấm vào link này là vào app gia đình mình, không cần mật khẩu. Mỗi sáng bấm nút "Bình an" cho cả gia đình yên tâm nhé: ', { x: r.user.name });
    localStorage.setItem('mx-eld-made', '1');
    if (navigator.share) { try { await navigator.share({ title: L('Vào app gia đình mình'), text: text, url: url }); return; } catch (e) { if (e && e.name === 'AbortError') return; } }
    try { await navigator.clipboard.writeText(text + url); toast(L('Đã chép link. Bạn dán vào Zalo gửi {x} nhé.', { x: r.user.name })); }
    catch (e) { prompt(L('Chép link này gửi qua Zalo:'), url); }
  }
  async function openElder() {
    if (needLogin()) return;
    var b = sheet('<h2>' + L('👵 Tài khoản cho bố mẹ, ông bà') + '</h2><p class="mx-mut">' + L('Bạn tạo sẵn tài khoản, gửi 1 link qua Zalo. Bố mẹ bấm link là vào app, không cần nhớ mật khẩu, chữ to, chỉ có nút Bình an, đố vui, nhắn tin và gọi cả gia đình.') + '</p><div id="mxEldL"><p class="mx-mut">' + L('Đang tải…') + '</p></div>' +
      '<form id="mxEldF" class="mx-form"><label>' + L('Cách gọi trong gia đình') + '<input name="n" maxlength="40" required placeholder="' + esc(L('Ví dụ: Mẹ, Bố, Bà nội')) + '"></label>' +
      '<button class="mx-btn">' + L('Tạo và gửi link') + '</button></form><p class="mx-mut mx-small">' + L('Người được tạo vào sẵn vòng Gia đình của bạn và của những người trong gia đình bạn đã kết nối.') + '</p>', { id: 'elder' });
    var paint = async function () {
      var el = $('#mxEldL', b); if (!el) return;
      try {
        var l = await A.get('/elder');
        el.innerHTML = l.length ? l.map(function (x) { return '<div class="mx-eldrow">' + av(x.user, 36) + '<span><b>' + esc(x.user.name) + '</b><small>' + (x.peaceToday ? L('💚 Hôm nay đã báo bình an') : L('⏳ Hôm nay chưa báo')) + '</small></span><button class="mx-btn sm ghost" data-eldlink="' + x.user.id + '">' + L('Gửi lại link') + '</button></div>'; }).join('') : '';
      } catch (x) { el.innerHTML = '<p class="mx-mut">' + esc(x.message) + '</p>'; }
    };
    paint();
    b.onclick = async function (e) {
      var t = e.target.closest('[data-eldlink]'); if (!t) return;
      busy(t, true);
      try { await shareElder(await A.post('/elder/' + t.dataset.eldlink + '/link'), t); } catch (x) { err(x); }
      busy(t, false);
    };
    $('#mxEldF', b).onsubmit = async function (e) {
      e.preventDefault(); var btn = $('button', this); busy(btn, true);
      try { var r = await A.post('/elder', { name: this.n.value }); this.reset(); await shareElder(r, btn); links = null; refreshMe(); paint(); } catch (x) { err(x); }
      busy(btn, false);
    };
  }
  async function readElder() {
    var w = topWin(), code = null;
    try { code = new URL(w.location.href).searchParams.get('ongba'); } catch (e) { }
    if (!code) return;
    try { var u = new URL(w.location.href); u.searchParams.delete('ongba'); w.history.replaceState(w.history.state, '', u.href); } catch (e) { }
    /* Khung nhỏ và khung to cùng đọc link: chỉ một khung được dùng mã (link chỉ dùng 1 lần) */
    var lk = 'mx-eld-claim:' + code.slice(-12);
    if (localStorage.getItem(lk)) return;
    localStorage.setItem(lk, String(Date.now()));
    var go = async function () {
      try {
        var r = await A.post('/elder/claim', { code: code });
        A.setAuth(r); localStorage.setItem('mx-ob', '1'); close();
        toast(L('Chào {x}! Mỗi sáng bấm nút Bình an cho cả gia đình yên tâm nhé 💚', { x: r.user.name }));
      } catch (x) { toast(x.message); }
    };
    if (A.token() && A.user()) {
      var b = sheet('<h2>' + L('Link vào app cho bố mẹ, ông bà') + '</h2><p>' + L('Máy này đang đăng nhập tài khoản {x}. Chuyển sang tài khoản trong link?', { x: esc(A.user().name) }) + '</p><div class="mx-row"><button class="mx-btn" data-eldyes>' + L('Chuyển tài khoản') + '</button><button class="mx-btn ghost" data-eldno>' + L('Để sau') + '</button></div>', { id: 'eldclaim' });
      b.onclick = function (e) { if (e.target.closest('[data-eldyes]')) { close(); go(); } else if (e.target.closest('[data-eldno]')) { localStorage.removeItem(lk); close(); } };
      return;
    }
    go();
  }
  function elderHtml() {
    var today = peaceD ? peaceD.me.today : me.peaceToday, ready = vnHour() >= 20;
    return '<div class="mx-eld"><button class="mx-eldbig' + (today ? ' ok' : '') + '" data-peace' + (today ? ' disabled' : '') + '>' + (today ? L('💚 Hôm nay đã báo bình an') : L('☀️ Báo cả gia đình: tôi bình an')) + '</button>' +
      '<div class="mx-eldgrid"><button data-daily>' + (ready ? L('🎯 Đố vui tối nay') : L('🎯 Đố vui (8 giờ tối)')) + '</button><button data-daily>' + L('💬 Nhắn cả gia đình') + '</button><button data-famcall>' + L('📹 Gọi cả gia đình') + '</button></div></div>';
  }
  document.addEventListener('click', function (e) { if (e.target.closest('[data-elder]')) { e.preventDefault(); openElder(); } });
  Object.assign(EN, {
    'Bố mẹ, ông bà không rành điện thoại? Tạo sẵn tài khoản, gửi 1 link là vào': 'Parents not good with phones? Create their account and send one link', '👵 Mời bố mẹ': '👵 Invite parents',
    '👵 Tài khoản cho bố mẹ, ông bà (vào bằng link, chữ to)': '👵 Accounts for parents & grandparents (link sign-in, big text)', '👵 Tài khoản cho bố mẹ, ông bà': '👵 Accounts for parents & grandparents',
    'Bạn tạo sẵn tài khoản, gửi 1 link qua Zalo. Bố mẹ bấm link là vào app, không cần nhớ mật khẩu, chữ to, chỉ có nút Bình an, đố vui, nhắn tin và gọi cả gia đình.': 'Create the account and send one link. Your parents tap it to get in: no password, big text, just Safe & sound, the quiz, messages and family calls.',
    'Cách gọi trong gia đình': 'What you call them', 'Ví dụ: Mẹ, Bố, Bà nội': 'e.g. Mum, Dad, Grandma', 'Tạo và gửi link': 'Create & send link', 'Gửi lại link': 'Send a new link',
    'Người được tạo vào sẵn vòng Gia đình của bạn và của những người trong gia đình bạn đã kết nối.': 'They join your Family circle and that of family members you are connected with.',
    '⏳ Hôm nay chưa báo': '⏳ Not yet today', '{x} ơi, bấm vào link này là vào app gia đình mình, không cần mật khẩu. Mỗi sáng bấm nút "Bình an" cho cả gia đình yên tâm nhé: ': '{x}, tap this link to open our family app, no password needed. Each morning tap "Safe & sound" so we know you are well: ',
    'Vào app gia đình mình': 'Open our family app', 'Đã chép link. Bạn dán vào Zalo gửi {x} nhé.': 'Link copied. Paste it in a message to {x}.',
    'Chào {x}! Mỗi sáng bấm nút Bình an cho cả gia đình yên tâm nhé 💚': 'Hi {x}! Each morning tap Safe & sound so the family knows you are well 💚',
    'Link vào app cho bố mẹ, ông bà': 'Sign-in link for parents & grandparents', 'Máy này đang đăng nhập tài khoản {x}. Chuyển sang tài khoản trong link?': 'This phone is signed in as {x}. Switch to the account in the link?',
    'Chuyển tài khoản': 'Switch account', '☀️ Báo cả gia đình: tôi bình an': '☀️ Tell the family: I am well', '🎯 Đố vui tối nay': '🎯 Tonight’s quiz', '🎯 Đố vui (8 giờ tối)': '🎯 Quiz (8 pm)',
    '💬 Nhắn cả gia đình': '💬 Message the family', '📹 Gọi cả gia đình': '📹 Call the family', 'Bản app Android này chưa bật thông báo. Bản cập nhật sau sẽ có.': 'This Android app does not have notifications yet. A later update will add them.',
    'Máy chủ chưa gửi được thông báo tới máy này (mã {c})': 'Our server cannot send notifications to this phone yet (code {c})',
    'Máy chưa đăng ký được thông báo': 'This phone could not register for notifications', '📰 Bảng tin của người thân': '📰 Your family feed',
    'Ở đây bạn thấy ảnh, lời cảm ơn, điều tốt mà người trong gia đình, họ hàng, bạn thân đăng. Mỗi bài chỉ người trong vòng bạn chọn mới thấy, không quảng cáo, không đếm like.': 'Here you see photos, thank-yous and good news from family, relatives and close friends. Each post is seen only by the circle chosen, with no ads and no like counts.',
    'Máy chủ đang thức dậy, đang hiện dữ liệu lần trước…': 'Server is waking up, showing your last data…'
  });

  /* Máy chủ đang thức dậy: hiện dải nhỏ, dữ liệu lần trước vẫn dùng được; máy chủ trả lời thì cập nhật */
  var freshT = 0;
  addEventListener('mxh-stale', function () {
    var m = document.getElementById('main'); if (!m || document.querySelector('.mx-stale')) return;
    var d = document.createElement('div'); d.className = 'mx-stale'; d.textContent = L('Máy chủ đang thức dậy, đang hiện dữ liệu lần trước…'); m.prepend(d);
  });
  addEventListener('mxh-fresh', function () {
    clearTimeout(freshT);
    freshT = setTimeout(function () { var x = document.querySelector('.mx-stale'); if (x) x.remove(); todayAt = 0; refreshMe(); if ($('#mxPosts')) loadFeed(true); }, 300);
  });

  /* ------------------------------------------------------------ mở theo tên (dùng cho cả game ở trang ngoài) */
  function open(k, arg) {
    if (k === 'compose') return openCompose(arg || {});
    if (k === 'people') return openPeople(sheetId() === 'people');
    if (k === 'refer') return openRefer();
    if (k === 'hat') return openHat();
    if (k === 'push') return goPush(arg);
    if (k === 'notifs') return openNotifs();
    if (k === 'msgs') return openMsgs();
    if (k === 'me') return A.token() ? openMe() : openLogin();
    if (k === 'login') return openLogin();
    if (k === 'oauth') return oauthBack();
    if (/^(cho|hanhtrinh|lo)$/.test(k) && window.CHONHAN && /^[0-9a-f-]{36}$/i.test(arg)) return window.CHONHAN.link(k, arg);
    if ((k === 'give' || k === 'need') && window.CHONHAN) return window.CHONHAN.open(k);
    if (k === 'suynghi') return window.SUYNGHI && (arg === 'hoi' ? window.SUYNGHI.ask() : window.SUYNGHI.open());
    if (k === 'uocmo') return window.UOCMO && window.UOCMO.link(arg);
    if (k === 'hoi') return Y.go('hoi');
    if (k === 'capsule') return window.HT && window.HT.open();
    if (k === 'feed') { if (Y.view !== 'home') Y.go('home'); setTimeout(function () { var f = $('.mx-feed'); f && f.scrollIntoView({ behavior: 'smooth' }); }, 60); }
  }
  /* Khung Zoyume thu nhỏ hoặc cất đi khi vào game: tắt cuộc gọi, đóng cửa sổ đang mở */
  function rest() { endCall(); if (pane) pane.off(); close(); }
  window.MXH = { chatInfo: function () { return chat && chat.pane && chat.gid ? { gid: chat.gid, info: chat.info } : null; }, geo: geo, rest: rest, pushNote: pushNote, backTo: backTo, back: back, sheetId: sheetId, av: av, ago: ago, src: src, famN: famN, open: open, counts: counts, L: L, sheet: sheet, close: close, needLogin: needLogin, busy: busy, openGroup: openGroup, openThread: openThread, paneOff: function () { if (pane) pane.off(); }, badge: num9, err: err, fileHtml: fileHtml, shareInvite: shareInvite, isMate: isMate, openProfile: openProfile, paneId: function () { return pane ? pane.id : ''; }, freshLinks: async function () { links = null; return ensureLinks(); }, refreshMe: refreshMe, shortOf: shortOf, live: liveOn,
    addPeople: addPeople, accepted: accepted, ensureLinks: ensureLinks, memberChecks: memberChecks, publicUrl: publicUrl, outUrl: outUrl, topWin: topWin,
    reloadChat: function () { return chat && (chat.pane || sheetId() === chat.id) ? chat.reload(true) : null; }, chatMsgs: function () { return chat ? Object.keys(chat.msgs).map(function (k) { return chat.msgs[k]; }) : []; }, refresh: function () { refreshMe(); rerenderFeed(true); } };

  /* ------------------------------------------------------------ CSS (file riêng mxh.css) */
  var lk = document.createElement('link'); lk.rel = 'stylesheet'; lk.href = new URL('mxh.css', HERE).href; document.head.appendChild(lk);

  /* ------------------------------------------------------------ khởi động */
  A.on(function () { refreshMe(); connectLive(); });
  paintBadges();
  addEventListener('mxh-wrote', function (e) { if (/^\/(posts|comments|links|block|unblock)/.test(e.detail)) cacheAt = {}; });
  (function () {
    var old = null; try { old = JSON.parse(localStorage.getItem('mxh-c:/me') || 'null'); } catch (e) { }
    A.ahead(['/today', '/links', '/my-tree'].concat(old && (old.familyLinked || old.peace) ? ['/peace'] : []));
  })();
  refreshMe().then(function () { renewPush(); readInvite(); readElder(); var f = $('#mxPosts'); if (f) loadFeed(false); connectLive(); });
  poll();
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible' && A.token()) { softMe(); if ($('#mxPosts')) loadFeed(false); } });
  Y.render();
})();

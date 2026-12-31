/* "Tôi muốn cho" và "Tôi cần": nơi cho đi điều mình có (đồ dùng, thời gian, kinh nghiệm sống) và nơi người cần tìm tới nhận.
   Máy chủ: /v1/social/give (give.service.ts). Người chưa đăng nhập vẫn xem được tin (give/open), không thấy ai đăng.
   Số điện thoại không nằm trong danh sách: người đăng bấm "Cho xem số" với từng người. Trò chuyện là nhóm chat hai người (tag give:<id>).
   Link chia sẻ trỏ vào máy chủ (give/share/<id>) để Facebook, Zalo hiện ảnh và tiêu đề, rồi chuyển về ?cho=<id>. */
(function () {
  var A = window.MXHAPI, Y = window.YK, X = window.MXH, M = window.MONAN;
  if (!A || !Y || !X || !M) return;
  var esc = Y.esc, toast = Y.toast, sheet = X.sheet;
  var EN = {
    'Ở xa hơn, món đồ có thể nhờ ship': 'Further away, items can be shipped', 'Giúp qua mạng, ở đâu cũng được': 'Online help, from anywhere', 'Quanh bạn': 'Near you', 'Quanh bạn chưa có món nào. Món đầu tiên có thể là của bạn.': 'Nothing near you yet. The first item could be yours.',
    'Quanh bạn chưa có ai cần gì.': 'No one near you needs anything yet.',
    'Giúp người đang cần': 'Help someone in need', 'Bấm vào một người, nhắn vài lời xem bạn giúp được gì.': 'Tap someone and write a few words about how you can help.',
    'Tôi muốn cho': 'I want to give', 'Tôi cần': 'I need', 'Đồ dùng': 'Things', 'Thời gian': 'Time', 'Kinh nghiệm sống': 'Life experience', 'Tất cả': 'All',
    'Cho đi là còn mãi': 'What you give lives on', 'Thứ bạn không dùng nữa, có người đang cần. Cho đi một món, bớt đi một túi rác.': 'What you no longer use, someone needs. One thing given, one less bag of rubbish.',
    'Cần gì cứ nói, có người đang muốn cho. Mọi thứ ở đây đều miễn phí.': 'Just ask, someone is glad to give. Everything here is free.',
    'Đã có chủ mới': 'Has a new home', 'Đã qua {n} nhà': 'Lived in {n} homes', 'Xem hành trình': 'See its journey', 'Hành trình món đồ': 'The journey of a thing', 'Bạn sẽ là nhà thứ {n}': 'Yours would be home number {n}',
    '“{x}” đã làm vui {n} nhà': '“{x}” has made {n} homes happy', '“{x}” đang chờ nhà tiếp theo': '“{x}” is waiting for its next home',
    'Món đồ này không bị vứt đi. Nhà này không dùng nữa thì trao cho nhà khác, mỗi nhà để lại một câu chuyện.': 'This was never thrown away. When one home no longer needs it, they hand it to the next, and each leaves a story.', 'Ai nhận món này sẽ là nhà thứ 2 và viết tiếp câu chuyện.': 'Whoever takes it becomes home number 2 and continues the story.',
    'Nơi bắt đầu': 'Where it began', 'Nhà thứ {n}': 'Home number {n}', 'Đang ở đây': 'It lives here now', 'Một nhà': 'A home', 'ở {x}': 'in {x}', 'Nhà này chưa kể chuyện.': 'No story from this home yet.',
    'Tiếp theo có thể là nhà bạn': 'Next could be your home', 'Món này đang tìm chủ mới, miễn phí.': 'Looking for a new home, for free.', 'Đang có người hẹn nhận.': 'Someone has arranged to collect it.', 'Xem và xin nhận': 'See it and ask',
    'Nhà bạn có món nào đang chờ chủ mới không?': 'Is something at your home waiting for a new owner?', 'Viết tiếp hành trình': 'Continue the story', 'Món đồ giờ ở nhà bạn. Để lại một câu và một tấm ảnh, người cho trước và người nhận sau đều đọc được.': 'It is yours now. Leave a line and a photo for those before and after you.',
    'Ví dụ: Bé nhà mình mê chiếc xe này, chiều nào cũng đòi đi': 'e.g. My daughter loves this bike and rides it every afternoon', 'Ai có link cũng đọc được phần này. Đừng để lộ số nhà hoặc mặt trẻ nhỏ.': 'Anyone with the link can read this. Avoid house numbers and children’s faces.',
    'Ghi thêm': 'Add details', 'Giờ có thể lấy, tình trạng món đồ, số điện thoại': 'Pick-up times, condition, phone number',
    'Tôi đã nhận': 'I got it', 'Tôi đã được giúp': 'I got the help', 'Món đồ đã tới tay bạn thì bấm nút này để người cho yên tâm.': 'Once it is in your hands, tap here so the giver knows.', 'Được giúp xong thì bấm nút này để người giúp yên tâm.': 'Once you have been helped, tap here so the helper knows.',
    'Người nhận đã xác nhận': 'The receiver confirmed', 'Đã báo cho người cho. Bạn gửi một lời cảm ơn nhé 💚': 'The giver has been told. Send a word of thanks 💚',
    'Tin này đang tạm ẩn vì chưa thấy bạn trả lời.': 'This post is hidden for now because we have not heard from you.', 'Món này còn không?': 'Is this still available?', 'Bạn còn cần món này không?': 'Do you still need this?', 'Vẫn còn': 'Still available', 'Vẫn cần': 'Still need it', 'Còn, hiện lại': 'Yes, show it again', 'Hết rồi, khép tin': 'Gone, close it', 'Không cần nữa': 'No longer needed',
    'Cảm ơn bạn, tin vẫn hiện cho mọi người': 'Thank you, your post stays visible', 'Đã khép tin': 'Post closed', 'Bạn xem lại giúp nhé': 'Please take a look',
    'Hiện tên tôi trong hành trình': 'Show my name in the journey', 'Lưu vào hành trình': 'Save to the journey', 'Đã viết vào hành trình 🧭': 'Added to the journey 🧭', 'Sửa chặng của tôi': 'Edit my part', 'Không dùng nữa? Trao tiếp': 'No longer need it? Pass it on', 'Trao tiếp món này': 'Pass this on', 'Xem tin trao tiếp của tôi': 'See my pass-on post',
    'Một câu về món này': 'One line about it', 'Ví dụ: Con tôi tập xe bằng chiếc này, nay bé lớn rồi, xin gửi bạn tiếp theo': 'e.g. My child learned to ride on this. Now it is for the next one', '🧭 Câu này mở đầu hành trình của món đồ, ai xem cũng đọc được.': '🧭 This opens the journey. Everyone can read it.', '🧭 Câu này là chặng của nhà bạn trong hành trình, ai xem cũng đọc được.': '🧭 This is your part of the journey. Everyone can read it.',
    'Chia sẻ hành trình': 'Share the journey', '🏡 Món đang ở nhà tôi': '🏡 Now at my home',
    'Dọn nhà cuối năm': 'Year-end clear-out', 'Chọn nhiều ảnh, đăng cả loạt một lượt': 'Pick many photos, post them all at once', 'Chụp mỗi món một tấm, chọn hết một lượt (tối đa {n} món).': 'One photo per thing, pick them all at once (up to {n}).', '📷 Chọn nhiều ảnh': '📷 Choose photos', 'Thêm ảnh': 'Add more', 'Món này là gì?': 'What is this?', 'Bỏ món này': 'Remove', 'Đăng {n} món': 'Post {n} things', 'Bạn ghi tên cho món này nhé': 'Name this one please', 'Bạn chọn ảnh trước nhé': 'Choose photos first', 'Tối đa {n} món một lượt': 'Up to {n} at once',
    'Đang đăng {i}/{n}…': 'Posting {i}/{n}…', 'Còn {n} món chưa đăng được, bạn bấm lại nhé': '{n} not posted yet, please try again', '💚 Đã đăng {n} món!': '💚 {n} things posted!', 'Gửi một link là người ta thấy hết các món này.': 'One link shows them all.', 'Dọn nhà, cho {n} món': 'Clear-out: {n} things to give', 'Các món này đã có chủ mới rồi.': 'These have all found new homes.', 'Bấm vào món bạn cần để xin nhận.': 'Tap what you need to ask for it.',
    '🔔 Báo tôi khi có': '🔔 Tell me when there is one', '🔔 Báo tôi khi có “{x}”': '🔔 Tell me when “{x}” appears', 'Chưa có “{x}”.': 'No “{x}” yet.', '🔔 Đăng rồi thì khi có người ở gần cho món hợp, app báo bạn ngay.': '🔔 Once posted, we tell you as soon as someone nearby gives a match.', '🔔 Bật thông báo để không lỡ': '🔔 Turn on notifications', 'Vì sao bạn cần món này?': 'Why do you need it?', 'Ví dụ: Con mình sắp vào lớp 1 mà chưa có xe. Chiều thứ Bảy mình qua lấy được.': 'e.g. My child starts school soon and has no bike. I can pick it up on Saturday afternoon.', '🌱 Lại thêm một món không thành rác.': '🌱 One more thing kept out of the bin.', 'Bạn viết vài lời để người cho hiểu nhé': 'Write a few words so the giver understands',
    'Cần gì cứ nói, có người đang muốn cho.': 'Just ask. Someone is glad to give.', 'Mọi thứ ở đây đều miễn phí.': 'Everything here is free.',
    'Quần áo, sách vở, đồ em bé, xe đạp…': 'Clothes, books, baby gear, a bike…', 'Trò chuyện với người già, trông giúp một buổi…': 'Chat with an elderly person, help out for a morning…', 'Điều bạn từng trải qua, ai cần thì hỏi': 'What you have lived through, for anyone who asks',
    'Bạn cho được gì hôm nay?': 'What can you give today?', '🙋 Có người đang cần': '🙋 People who need something', '🎁 Đang có người cho': '🎁 Being given away', '✍️ Đăng điều tôi cần': '✍️ Post what I need', '📋 Tin của tôi': '📋 My posts',
    'Chia sẻ lên': 'Share on', 'Zalo, tin nhắn': 'Zalo, messages', '+{n} Hạt vì bạn đã cho đi': '+{n} Seeds for giving', 'Món này đã mang về cho bạn {n} Hạt. Cảm ơn bạn!': 'This gift has earned you {n} Seeds. Thank you!',
    'Có {k} người mở link này, bạn được thêm <b>{n} Hạt</b>. Để chế độ Công khai thì nhiều người thấy hơn.': 'When {k} people open this link you get <b>{n} more Seeds</b>. More people see it if it is Public.', 'Trao xong, người nhận bấm "Tôi đã nhận" thì bạn được thêm <b>{n} Hạt</b>.': 'Once it is handed over and the receiver taps "I got it", you get <b>{n} more Seeds</b>.', 'Đăng món có ảnh, bạn được <b>{n} Hạt</b>. Bạn còn {k} món được mức này.': 'Post an item with a photo and get <b>{n} Seeds</b>. {k} of your first items still earn this much.', 'Đăng món có ảnh, bạn được <b>{n} Hạt</b>.': 'Post an item with a photo and get <b>{n} Seeds</b>.', 'Cả loạt được tính Hạt như một món.': 'The whole batch counts as one item for Seeds.',
    'Đã có {a}/{k} người mở': '{a} of {k} people so far',
    'Tìm món bạn cần…': 'Search…', 'Mọi nơi': 'Everywhere', '📍 Vị trí của tôi': '📍 Use my location', 'Gần': 'Near', 'Máy chủ đang thức dậy, chờ khoảng 1 phút nhé…': 'The server is waking up, about 1 minute…', 'Thử lại': 'Retry',
    'Chưa có ai cần gì ở mục này. Bạn cứ đăng món muốn cho, có người cần là app báo.': 'Nobody needs anything here yet. Post what you can give and we will tell you when someone needs it.', 'Chưa có món nào ở mục này. Bạn đăng điều mình cần, có người cho là app báo.': 'Nothing here yet. Post what you need and we will tell you when someone gives it.',
    'Biết ngay khi có người nhắn về món của bạn.': 'Know right away when someone writes about your post.', 'Qua mạng, ở đâu cũng được': 'Online, anywhere', 'Đang giữ cho một người': 'Reserved', 'Đã xong': 'Done', 'Đang mở': 'Open', 'Người đăng ẩn tên': 'Name hidden', 'Đăng nhập để biết ai đăng': 'Log in to see who posted', 'Bạn': 'You',
    'Tôi cho đồ dùng': 'I give a thing', 'Tôi cho thời gian': 'I give my time', 'Tôi cho kinh nghiệm sống': 'I share life experience', 'Tôi cần đồ dùng': 'I need a thing', 'Tôi cần người giúp': 'I need a hand', 'Tôi cần lời khuyên': 'I need advice',
    'Bạn cho món gì?': 'What are you giving?', 'Bạn giúp được việc gì?': 'How can you help?', 'Bạn có kinh nghiệm về điều gì?': 'What do you have experience with?', 'Bạn cần món gì?': 'What do you need?', 'Bạn cần giúp việc gì?': 'What help do you need?', 'Bạn muốn hỏi về điều gì?': 'What would you like to ask about?',
    'Ví dụ: Xe đạp trẻ em 5 đến 8 tuổi': 'e.g. Kids bike, age 5 to 8', 'Ví dụ: Trò chuyện với người già chiều Chủ nhật': 'e.g. Chat with an elderly person on Sundays', 'Ví dụ: Từng thất nghiệp 1 năm rồi đứng dậy': 'e.g. Got back up after a year without work',
    'Ví dụ: Bàn học cho cháu lớp 1': 'e.g. A desk for a first grader', 'Ví dụ: Nhờ trông mẹ tôi một buổi sáng': 'e.g. Someone to sit with my mother one morning', 'Ví dụ: Làm sao nói chuyện với con tuổi dậy thì': 'e.g. How to talk with a teenager',
    'Kể thêm một chút': 'Tell a little more', 'Còn tốt không, kích cỡ, màu gì…': 'Condition, size, colour…', 'Khi nào rảnh, giúp được bao lâu…': 'When you are free, for how long…', 'Viết vài dòng để người cần biết có nên hỏi bạn không…': 'A few lines so people know whether to ask you…', 'Hoàn cảnh, khi nào cần…': 'Your situation, when you need it…',
    '📷 Chụp hoặc chọn ảnh': '📷 Take or choose a photo', 'Đổi ảnh': 'Change photo', 'Có ảnh thì người ta dễ nhận hơn.': 'A photo helps people decide.', 'Bỏ ảnh': 'Remove photo', 'Ở đâu?': 'Where?', 'Chọn tỉnh, thành': 'Choose a city or province',
    'Phường, khu vực': 'Area', 'Chỉ ghi phường hoặc khu, đừng ghi số nhà': 'Neighbourhood only, not your street number', 'Số điện thoại (không bắt buộc)': 'Phone (optional)', '🔒 Không ai thấy số này cho tới khi bạn bấm "Cho xem số" với đúng người đó.': '🔒 Nobody sees it until you tap "Share number" for that person.',
    'Ẩn tên tôi cho tới khi tôi trả lời': 'Hide my name until I reply', 'Đăng để cho': 'Post it', 'Đăng điều tôi cần': 'Post my need', 'Lưu': 'Save', 'Bạn ghi ngắn gọn đó là gì nhé': 'Say briefly what it is', 'Bạn chọn tỉnh, thành để người ở gần tìm thấy nhé': 'Choose a place so people nearby can find it',
    'Đăng nhập để cho hoặc nhận. Chỉ mất một phút.': 'Log in to give or receive. It takes a minute.', '💚 Đã đăng rồi!': '💚 Posted!', 'Cảm ơn bạn. Tin cứ nằm đó tới khi có người cần tìm tới. Chia sẻ thì họ thấy nhanh hơn.': 'Thank you. Your post stays up until someone who needs it finds it. Sharing gets it there faster.', 'Giờ chia sẻ để người có thể giúp nhìn thấy nhé.': 'Now share it so someone who can help sees it.',
    'Có người đang cần đúng thứ này': 'People who need exactly this', 'Có người đang cho đúng thứ này': 'People giving exactly this', 'Xem tin của tôi': 'See my post', 'Chia sẻ Facebook': 'Share on Facebook', 'Gửi Zalo, tin nhắn': 'Send by message', 'Đã chép link, bạn dán vào Zalo nhé': 'Link copied, paste it anywhere', 'Chép link này': 'Copy this link',
    'Tôi muốn nhận': 'I would like it', 'Tôi cần bạn giúp': 'Please help me', 'Tôi muốn hỏi': 'I want to ask', 'Tôi giúp được': 'I can help', 'Viết vài lời cho người đăng': 'Write a few words', 'Gửi lời nhắn': 'Send',
    'Chào bạn, mình cần bạn giúp một việc.': 'Hi, I could use your help.', 'Chào bạn, mình muốn hỏi bạn một chuyện.': 'Hi, I would like to ask you something.', 'Chào bạn, mình giúp được việc này.': 'Hi, I can help with this.',
    '🛡️ Hẹn ở nơi đông người, lần đầu nên có người trong gia đình đi cùng. Không chuyển tiền, không đặt cọc cho ai.': '🛡️ Meet in a public place, and bring someone the first time. Never send money or a deposit.',
    'Đã gửi. Người đăng sẽ thấy ngay.': 'Sent. They will see it right away.', '⏳ Đã gửi, chờ người đăng trả lời.': '⏳ Sent, waiting for a reply.', '💬 Trò chuyện': '💬 Chat', 'Rút lại': 'Withdraw', 'Rút lại lời nhắn này? Cuộc trò chuyện cũng mất.': 'Withdraw? The chat is deleted too.', '🤝 Người đăng đã chọn bạn!': '🤝 You were chosen!', 'Người đăng đã chọn người khác.': 'They chose someone else.',
    '📞 Gọi {x}': '📞 Call {x}', '🙏 Gửi lời cảm ơn': '🙏 Say thank you', 'Viết lời cảm ơn, chỉ người đó đọc được': 'Write your thanks, only they can read it', 'Gửi lời cảm ơn': 'Send thanks', 'Đã gửi lời cảm ơn 💚': 'Thanks sent 💚', 'Bạn cũng cho tiếp một điều nhé?': 'Would you pass something on too?',
    'Người muốn nhận': 'People who asked', 'Người muốn giúp': 'People offering help', 'Chưa có ai nhắn. Chia sẻ tin để nhiều người thấy hơn nhé.': 'No one yet. Share it so more people see it.', '📞 Cho xem số': '📞 Share number', 'Thôi cho xem số': 'Hide number', '✅ Chọn người này': '✅ Choose', 'Bỏ chọn': 'Undo', '🤝 Đã trao xong': '🤝 Handed over', '🤝 Đã nhận xong': '🤝 Received', 'Từ chối': 'Decline',
    'Cho {x} xem số điện thoại của bạn?': 'Share your phone number with {x}?', 'Đã từ chối': 'Declined', 'Đã xong 💚': 'Done 💚', 'Sửa': 'Edit', 'Xóa tin': 'Delete', 'Khép tin lại': 'Close', 'Mở lại': 'Reopen', 'Xóa tin này?': 'Delete this post?', '🚩 Báo cáo': '🚩 Report', 'Báo cáo tin này là lừa đảo hoặc không phù hợp?': 'Report this as a scam or inappropriate?', 'Đã báo cáo, bạn sẽ không thấy tin này nữa': 'Reported. You will not see it again',
    'Tôi đang cho': 'I am giving', 'Tôi đang cần': 'I need', 'Tôi đã nhắn': 'I asked about', '💚 Những điều tôi đã cho': '💚 What I have given', 'Chưa có gì ở đây. Bắt đầu bằng một món bạn không dùng nữa nhé.': 'Nothing yet. Start with one thing you no longer use.', '{n} người nhắn': '{n} asked', 'Có lỗi, bạn thử lại nhé': 'Something went wrong, please try again',
    '🎁 Đang chờ chủ mới': '🎁 Waiting for a new home', 'Chưa có món nào đang chờ. Món đầu tiên có thể là của bạn.': 'Nothing is waiting yet. The first one could be yours.', '📷 Cho món đầu tiên': '📷 Give the first thing', 'Chưa tải được các món đang cho.': 'Could not load what people are giving.',
    'Thứ bạn không dùng nữa, có người đang cần.': 'What you no longer use, someone needs.', 'Cho và nhận trong 3 bước': 'Give and receive in 3 steps', 'Chụp món bạn không dùng nữa': 'Photograph something you no longer use', 'Đăng chưa tới một phút, không mất tiền.': 'Posting takes under a minute and is free.',
    'Người cần nhắn cho bạn': 'People who need it write to you', 'Họ kể vì sao cần, bạn chọn người nhận.': 'They say why, you choose who gets it.', 'Trao tay': 'Hand it over', 'Món đồ có chủ mới và bắt đầu một hành trình.': 'It finds a new home and starts a journey.',
    '🔒 Số điện thoại của bạn được giấu, chỉ người bạn đồng ý mới thấy.': '🔒 Your phone number stays hidden until you agree to share it.', 'Tạo tài khoản miễn phí': 'Create a free account', 'Xem thì không cần tài khoản.': 'No account needed to look around.',
    'Xem hết': 'See all', 'Đồ dùng, thời gian, kinh nghiệm sống': 'Things, time, life experience', 'Tìm thứ có người đang cho, miễn phí': 'Find what others are giving, free',
    'Cách bạn dưới 2 km': 'Less than 2 km away', 'Cách bạn khoảng {n} km': 'About {n} km away', '📍 Xem cách bạn bao xa': '📍 See how far it is', 'Đang lấy vị trí…': 'Finding you…',
    '📍 Dùng vị trí hiện tại': '📍 Use my current location', '✅ Đã có vị trí': '✅ Location added', 'Bỏ vị trí': 'Remove location', '🔒 Người xem chỉ thấy cách họ khoảng bao nhiêu km. App chỉ lưu vị trí ước chừng trong khoảng 1 km, không lưu số nhà.': '🔒 People only see roughly how many km away you are. We keep an approximate spot, within about 1 km, never your address.',
    'Tìm món đồ': 'Find things', 'Mọi khoảng cách': 'Any distance', 'Dưới {n} km': 'Within {n} km', 'Gần bạn nhất hiện trước.': 'Nearest first.', 'Chưa có món nào trong {n} km quanh bạn.': 'Nothing within {n} km of you yet.', 'Xem xa hơn': 'Look further',
    'Thời gian có thể lấy': 'When it can be collected', 'Ví dụ: Sau 18 giờ, cả ngày Chủ nhật': 'e.g. After 6 pm any day, or all day Sunday', 'Sau 18 giờ các ngày': 'After 6 pm any day', 'Cuối tuần': 'At the weekend', 'Trong giờ hành chính': 'In office hours', 'Lúc nào cũng được, nhắn trước': 'Any time, message first',
    'Bạn ghi thời gian có thể lấy cho người cần nhìn rõ nhé. Chưa biết thì bấm Đăng lần nữa.': 'Please say when it can be collected. Not sure yet? Tap Post again.', 'Người cho chưa ghi, bạn hỏi khi nhắn nhé.': 'Not stated yet, ask when you write.',
    'Tin cho nhận': 'Giving', 'Sửa tin': 'Edit post', 'Đã lưu': 'Saved', '📋 Xem tin này': '📋 See the post'
  };
  function lang() { return Y.S && Y.S.lang && Y.S.lang !== 'vi' ? 'en' : 'vi'; }
  function L(s, p) { var r = lang() === 'en' ? NGU.x(EN[s] || s) : s; for (var k in p || {}) r = r.split('{' + k + '}').join(p[k]); return r; }
  function $(s, r) { return (r || document).querySelector(s); }
  function err(e) { toast((e && e.message) || L('Có lỗi, bạn thử lại nhé')); }

  var KIND = {
    item: { ic: '📦', n: 'Đồ dùng', s: 'Quần áo, sách vở, đồ em bé, xe đạp…' },
    time: { ic: '⏰', n: 'Thời gian', s: 'Trò chuyện với người già, trông giúp một buổi…' },
    exp: { ic: '🌱', n: 'Kinh nghiệm sống', s: 'Điều bạn từng trải qua, ai cần thì hỏi' }
  };
  var FORM = {
    give: {
      item: ['Tôi cho đồ dùng', 'Bạn cho món gì?', 'Ví dụ: Xe đạp trẻ em 5 đến 8 tuổi', 'Còn tốt không, kích cỡ, màu gì…'],
      time: ['Tôi cho thời gian', 'Bạn giúp được việc gì?', 'Ví dụ: Trò chuyện với người già chiều Chủ nhật', 'Khi nào rảnh, giúp được bao lâu…'],
      exp: ['Tôi cho kinh nghiệm sống', 'Bạn có kinh nghiệm về điều gì?', 'Ví dụ: Từng thất nghiệp 1 năm rồi đứng dậy', 'Viết vài dòng để người cần biết có nên hỏi bạn không…']
    },
    need: {
      item: ['Tôi cần đồ dùng', 'Bạn cần món gì?', 'Ví dụ: Bàn học cho cháu lớp 1', 'Hoàn cảnh, khi nào cần…'],
      time: ['Tôi cần người giúp', 'Bạn cần giúp việc gì?', 'Ví dụ: Nhờ trông mẹ tôi một buổi sáng', 'Hoàn cảnh, khi nào cần…'],
      exp: ['Tôi cần lời khuyên', 'Bạn muốn hỏi về điều gì?', 'Ví dụ: Làm sao nói chuyện với con tuổi dậy thì', 'Hoàn cảnh, khi nào cần…']
    }
  };
  /* Nút trả lời một tin và lời nhắn soạn sẵn */
  function reply(p) {
    if (p.side === 'need') return ['Tôi giúp được', 'Chào bạn, mình giúp được việc này.'];
    return { item: ['Tôi muốn nhận', ''], time: ['Tôi cần bạn giúp', 'Chào bạn, mình cần bạn giúp một việc.'], exp: ['Tôi muốn hỏi', 'Chào bạn, mình muốn hỏi bạn một chuyện.'] }[p.kind];
  }
  var SAFE = '🛡️ Hẹn ở nơi đông người, lần đầu nên có người trong gia đình đi cùng. Không chuyển tiền, không đặt cọc cho ai.';

  /* ------------------------------------------------------------ nơi ở (dùng chung với "Ăn gì hôm nay") */
  function place() { var n = localStorage.getItem('ag-loc'); return NOIO.has(n) ? n : ''; }
  /* Vị trí ước chừng: làm tròn 2 số lẻ (khoảng 1 km) ngay trên máy, vị trí chính xác không rời khỏi điện thoại.
     Lưu kèm tên tỉnh, thành; người dùng chọn tỉnh, thành khác trong danh sách thì vị trí này thôi dùng. */
  function here() {
    try { var h = JSON.parse(localStorage.getItem('cn-pos')); return h && h.n === place() && typeof h.la === 'number' && typeof h.lo === 'number' ? h : null; } catch (e) { return null; }
  }
  function at() { var h = here(); return h ? '&lat=' + h.la + '&lng=' + h.lo : ''; }
  function r2(x) { return Math.round(x * 100) / 100; }
  /* quiet: không báo gì khi máy không cho; fail: gọi khi không lấy được */
  function locate(done, fail, quiet) {
    X.geo(function (g) {
      var la = g.coords.latitude, best = NOIO.near(la, g.coords.longitude);
      var h = { n: best, la: r2(la), lo: r2(g.coords.longitude), t: Date.now() };
      localStorage.setItem('ag-loc', best); localStorage.setItem('cn-pos', JSON.stringify(h)); topAt = 0; done(best, h); loadTop();
    }, fail, quiet);
  }
  function fresh(h) { return !!h && Date.now() - h.t < 36e5; }
  /* Đã cho phép từ trước thì cập nhật chỗ đứng khi mở lại app, không hiện câu hỏi nào */
  if (here() && !fresh(here()) && navigator.permissions) navigator.permissions.query({ name: 'geolocation' }).then(function (s) { if (s.state === 'granted') locate(function () {}, null, true); }).catch(function () {});
  /* Ô "Ở đâu?" của form đăng: d.area, d.la, d.lo; d.noPos = người dùng đã bỏ vị trí. */
  function posHtml(d, first) {
    return '<label>' + L('Ở đâu?') + NOIO.field('name="area"', d.area, L(first)) + '</label><div class="cn-pos"></div><p class="mx-mut mx-small">' + L('🔒 Người xem chỉ thấy cách họ khoảng bao nhiêu km. App chỉ lưu vị trí ước chừng trong khoảng 1 km, không lưu số nhà.') + '</p>';
  }
  function hasPos(d) { return typeof d.la === 'number' || !!d.pos; }
  function bindPos(f, d) {
    var el = $('.cn-pos', f), h0 = here();
    if (f.id === 'cnForm' ? d.isNew : !hasPos(d)) { d.isNew = false; if (!d.noPos && fresh(h0) && h0.n === d.area) { d.la = h0.la; d.lo = h0.lo; d.pos = true; } }
    function draw() {
      el.innerHTML = hasPos(d) ? '<span class="cn-ok">' + L('✅ Đã có vị trí') + '</span><button type="button" class="mx-lnk">' + L('Bỏ vị trí') + '</button>' : '<button type="button" class="mx-btn sm ghost">' + L('📍 Dùng vị trí hiện tại') + '</button>';
      $('button', el).onclick = function () {
        if (hasPos(d)) { drop(); d.noPos = true; return draw(); }
        var b = this; b.disabled = true; b.textContent = L('Đang lấy vị trí…');
        locate(function (n, h) { set(n, h); }, draw);
      };
    }
    function drop() { delete d.la; delete d.lo; d.pos = false; }
    function set(n, h) { d.area = n; d.la = h.la; d.lo = h.lo; d.pos = true; d.noPos = false; if (f.isConnected) { NOIO.put(f.area, n); draw(); } }
    f.area.addEventListener('change', function () { if (hasPos(d)) { drop(); draw(); } });
    draw();
    return {
      /* Bấm Đăng mà chưa có vị trí: hỏi máy một lần, không được thì vẫn đăng theo tỉnh, thành */
      ask: function () {
        return new Promise(function (ok) {
          if (hasPos(d) || d.noPos) return ok();
          var a = d.area;
          locate(function (n, h) { if (!a || a === n) set(n, h); else if (a) localStorage.setItem('ag-loc', a); ok(); }, function () { d.noPos = true; ok(); }, true);
        });
      },
      /* Gửi lên máy chủ: có tọa độ mới thì gửi, đã bỏ thì gửi null, còn lại (sửa tin, giữ nguyên) thì không gửi */
      body: function (o) { if (typeof d.la === 'number') { o.lat = d.la; o.lng = d.lo; } else if (!d.pos) o.lat = o.lng = null; return o; }
    };
  }

  /* ------------------------------------------------------------ thẻ một tin */
  function away(p) { return typeof p.km !== 'number' ? '' : p.km < 2 ? L('Cách bạn dưới 2 km') : L('Cách bạn khoảng {n} km', { n: p.km < 100 ? p.km : Math.round(p.km / 10) * 10 }); }
  function where(p) { var a = away(p); return spotOf(p) + (a ? ' · <span class="cn-km">' + a + '</span>' : ''); }
  function spotOf(p) { return p.area || p.spot ? '📍 ' + esc([p.spot, p.area].filter(Boolean).join(', ')) : '🌐 ' + L('Qua mạng, ở đâu cũng được'); }
  /* Thời gian có thể lấy: chỉ tin cho đồ dùng. gio = một dòng trên thẻ, gioForm = ô trong form đăng (có nút bấm nhanh) */
  var GIO = ['Sau 18 giờ các ngày', 'Cuối tuần', 'Trong giờ hành chính', 'Lúc nào cũng được, nhắn trước'];
  function gio(p) { return p.pickup && !p.homed && p.status !== 'done' ? '<span class="cn-gio">🕒 ' + esc(p.pickup) + '</span>' : ''; }
  function gioForm(v) {
    return '<label>' + L('Thời gian có thể lấy') + '<input name="pickup" maxlength="120" autocomplete="off" placeholder="' + esc(L('Ví dụ: Sau 18 giờ, cả ngày Chủ nhật')) + '" value="' + esc(v || '') + '"></label><div class="mx-filt cn-gios">' +
      GIO.map(function (g) { return '<button type="button" data-gio>' + L(g) + '</button>'; }).join('') + '</div>';
  }
  /* Trả về hàm: true = nên dừng để nhắc (chỉ nhắc một lần) */
  function bindGio(f) {
    var told = false;
    f.querySelectorAll('[data-gio]').forEach(function (x) { x.onclick = function () { f.pickup.value = x.textContent; f.pickup.dispatchEvent(new Event('input', { bubbles: true })); }; });
    return function () {
      if (told || f.pickup.value.trim()) return false;
      var mo = f.pickup.closest('details'); if (mo) mo.open = true;
      told = true; f.pickup.focus(); toast(L('Bạn ghi thời gian có thể lấy cho người cần nhìn rõ nhé. Chưa biết thì bấm Đăng lần nữa.')); return true;
    };
  }
  function stat(p) { return p.homed ? '<em class="cn-st done">' + L('Đã có chủ mới') + '</em>' : p.status === 'done' ? '<em class="cn-st done">' + L('Đã xong') + '</em>' : p.status === 'held' ? '<em class="cn-st">' + L('Đang giữ cho một người') + '</em>' : ''; }
  function card(p) {
    var n = p.asks ? p.asks.filter(function (a) { return a.status !== 'no'; }).length : 0;
    return '<button class="cn-card" data-cho="' + p.id + '">' + (p.image ? '<img src="' + esc(X.src(p.image)) + '" alt="" loading="lazy">' : '<span class="cn-ph">' + KIND[p.kind].ic + '</span>') +
      '<span class="cn-ct"><b>' + esc(p.title) + '</b><small>' + where(p) + '</small>' + (gio(p) ? '<small>' + gio(p) + '</small>' : '') + '<small>' + KIND[p.kind].ic + ' ' + L(KIND[p.kind].n) + ' · ' + X.ago(p.createdAt) + (n ? ' · <u>' + L('{n} người nhắn', { n: n }) + '</u>' : '') + '</small>' + (p.homes > 1 ? '<em class="cn-st jr">🧭 ' + L('Đã qua {n} nhà', { n: p.homes }) + '</em> ' : '') + stat(p) + '</span></button>';
  }
  /* Quanh bạn dưới 5 món thì chia ba phần: quanh bạn, ở xa có thể nhờ ship, giúp qua mạng (người dùng chốt 29/12/2026). Chưa biết người xem ở đâu hoặc quanh đây đủ món thì trả về null, danh sách giữ như cũ. */
  var NEAR = 5, NEAR_KM = 30;
  function split(list, km) {
    if (!place() && !here()) return null;
    var g = { near: [], far: [], net: [] };
    list.forEach(function (p) {
      var d = typeof p.km === 'number' ? p.km : null;
      (d !== null ? d <= (km || NEAR_KM) ? g.near : g.far : !p.area && !p.spot ? g.net : !km && p.area === place() ? g.near : g.far).push(p);
    });
    return g.near.length >= NEAR || !(g.far.length + g.net.length) ? null : g;
  }
  function parts(g, side, draw) {
    var h = function (t) { return '<h4 class="cn-part">' + L(t) + '</h4>'; };
    return (g.near.length ? h('Quanh bạn') + draw(g.near) : '<p class="cn-none">' + L(side === 'need' ? 'Quanh bạn chưa có ai cần gì.' : 'Quanh bạn chưa có món nào. Món đầu tiên có thể là của bạn.') + '</p>') +
      (g.far.length ? h('Ở xa hơn, món đồ có thể nhờ ship') + draw(g.far) : '') + (g.net.length ? h('Giúp qua mạng, ở đâu cũng được') + draw(g.net) : '');
  }
  function cards(list) { return '<div class="cn-list">' + list.map(card).join('') + '</div>'; }
  function hero(a, b) { return '<div class="cn-hero"><b>' + L(a) + '</b><span>' + L(b) + '</span></div>'; }

  /* ------------------------------------------------------------ hai màn chính */
  var F = { give: { kind: '', q: '', km: 0 }, need: { kind: '', q: '', km: 0 } }, seq = 0, KMS = [0, 5, 20, 50];
  /* side = nút người dùng bấm. "Tôi muốn cho" xem tin cần, "Tôi cần" xem tin cho. */
  function openSide(side, keep, find) {
    var f = F[side], giving = side === 'give';
    if (!here()) f.km = 0;
    var tiles = Object.keys(KIND).map(function (k) { return '<button class="cn-tile" data-cn-new="' + side + ':' + k + '"><i>' + KIND[k].ic + '</i><span><b>' + L(KIND[k].n) + '</b><small>' + L(KIND[k].s) + '</small></span></button>'; }).join('');
    var b = sheet((giving && find ? '<p>' + L('Bấm vào một người, nhắn vài lời xem bạn giúp được gì.') + '</p>' : giving
      ? hero('Cho đi là còn mãi', 'Thứ bạn không dùng nữa, có người đang cần. Cho đi một món, bớt đi một túi rác.') + '<h4 class="mx-h4">' + L('Bạn cho được gì hôm nay?') + '</h4><div class="cn-tiles">' + tiles + '<button class="cn-tile cn-bulk" data-cn-bulk><i>🧹</i><span><b>' + L('Dọn nhà cuối năm') + '</b><small>' + L('Chọn nhiều ảnh, đăng cả loạt một lượt') + '</small></span></button></div>'
      : (find ? '' : hero('Cho đi là còn mãi', 'Cần gì cứ nói, có người đang muốn cho. Mọi thứ ở đây đều miễn phí.') + '<button class="mx-btn cn-wide" data-cn-pick>' + L('✍️ Đăng điều tôi cần') + '</button><p class="mx-mut mx-small">' + L('🔔 Đăng rồi thì khi có người ở gần cho món hợp, app báo bạn ngay.') + '</p>')) +
      (A.token() && !find ? '<button class="mx-lnk" data-cn-mine>' + L('📋 Tin của tôi') + '</button>' : '') +
      '<h4 class="mx-h4">' + L(giving ? '🙋 Có người đang cần' : '🎁 Đang có người cho') + '</h4>' +
      '<input id="cnQ" class="cn-q" type="search" maxlength="60" placeholder="' + esc(L('Tìm món bạn cần…')) + '" value="' + esc(f.q) + '">' +
      '<div class="cn-loc">' + NOIO.field('id="cnLoc" aria-label="' + esc(L('Ở đâu?')) + '"', place(), L('Mọi nơi')) + '<button class="mx-btn sm ghost" id="cnGeo">' + L('📍 Vị trí của tôi') + '</button></div>' +
      '<div class="mx-filt" id="cnKm">' + KMS.map(function (k) { return '<button data-km="' + k + '">' + (k ? L('Dưới {n} km', { n: k }) : L('Mọi khoảng cách')) + '</button>'; }).join('') + '</div>' +
      '<div class="mx-filt">' + [''].concat(Object.keys(KIND)).map(function (k) { return '<button data-cn-k="' + k + '" class="' + (f.kind === k ? 'on' : '') + '">' + (k ? KIND[k].ic + ' ' + L(KIND[k].n) : L('Tất cả')) + '</button>'; }).join('') + '</div>' +
      '<div id="cnList"></div>', { title: L(find ? (giving ? 'Giúp người đang cần' : 'Tìm món đồ') : giving ? 'Tôi muốn cho' : 'Tôi cần'), id: find ? (giving ? 'cnhelp' : 'cnfind') : 'cn' + side, keep: keep });
    function load() { b.querySelectorAll('[data-km]').forEach(function (y) { y.classList.toggle('on', +y.dataset.km === f.km); }); loadList(b, side, load); }
    function geo(done) { locate(function (n) { if ($('#cnLoc', b)) { NOIO.put($('#cnLoc', b), n); if (done) done(); load(); } }); }
    $('#cnLoc', b).onchange = function () { if (this.value) localStorage.setItem('ag-loc', this.value); else localStorage.removeItem('ag-loc'); if (!here()) f.km = 0; load(); };
    $('#cnGeo', b).onclick = function () { geo(); };
    b.querySelectorAll('[data-km]').forEach(function (x) { x.onclick = function () { var k = +x.dataset.km, go = function () { f.km = k; }; if (k && !here()) geo(go); else { go(); load(); } }; });
    b.querySelectorAll('[data-cn-k]').forEach(function (x) { x.onclick = function () { f.kind = x.dataset.cnK; b.querySelectorAll('[data-cn-k]').forEach(function (y) { y.classList.toggle('on', y === x); }); load(); }; });
    var q = $('#cnQ', b), qt = 0; if (q) q.oninput = function () { f.q = q.value.trim(); clearTimeout(qt); qt = setTimeout(load, 350); };
    var pk = $('[data-cn-pick]', b); if (pk) pk.onclick = function () { openPick(); };
    load();
  }
  async function loadList(b, side, again) {
    var el = $('#cnList', b), f = F[side], my = ++seq;
    el.innerHTML = '<p class="mx-mut">' + L('Đang tải…') + '</p>';
    var slow = setTimeout(function () { if (my === seq && el.isConnected) el.innerHTML = '<p class="mx-mut">⏳ ' + L('Máy chủ đang thức dậy, chờ khoảng 1 phút nhé…') + '</p>'; }, 3500);
    try {
      var r = await A.get('/give' + (A.token() ? '' : '/open') + '?side=' + (side === 'give' ? 'need' : 'give') + '&kind=' + f.kind + '&area=' + encodeURIComponent(place()) + '&q=' + encodeURIComponent(f.q || '') + at() + (f.km ? '&km=' + f.km : ''));
      var list = r.items.filter(function (p) { return !p.mine; }), g = null;
      if (f.km && list.length < NEAR) {
        /* Lọc theo km mà ít quá: lấy thêm món ở xa, đỡ thấy trống */
        var far = (await A.get('/give' + (A.token() ? '' : '/open') + '?side=' + (side === 'give' ? 'need' : 'give') + '&kind=' + f.kind + '&area=' + encodeURIComponent(place()) + '&q=' + encodeURIComponent(f.q || '') + at())).items.filter(function (p) { return !p.mine; });
        g = split(far, f.km);
      } else g = split(list);
      var ask = side === 'need' && f.q ? '<div class="mx-empty">' + (list.length ? '' : L('Chưa có “{x}”.', { x: esc(f.q) }) + '<br>') + '<button class="mx-btn sm" data-cn-want="' + esc(f.q) + '">' + L('🔔 Báo tôi khi có “{x}”', { x: esc(f.q) }) + '</button></div>' : '';
      if (my !== seq || !el.isConnected) return clearTimeout(slow);
      var tip = list.length > 1 && here() ? '<p class="mx-mut mx-small">' + L('Gần bạn nhất hiện trước.') + '</p>' : '';
      if (g) el.innerHTML = parts(g, side === 'give' ? 'need' : 'give', cards) + ask;
      else if (f.km && !list.length) {
        el.innerHTML = '<div class="mx-empty">' + L('Chưa có món nào trong {n} km quanh bạn.', { n: f.km }) + '<br><button class="mx-btn sm" data-far>' + L('Xem xa hơn') + '</button></div>' + ask;
        $('[data-far]', el).onclick = function () { f.km = KMS[KMS.indexOf(f.km) + 1] || 0; again(); };
      } else el.innerHTML = list.length || ask ? tip + cards(list) + ask : '<div class="mx-empty">' + L(side === 'give' ? 'Chưa có ai cần gì ở mục này. Bạn cứ đăng món muốn cho, có người cần là app báo.' : 'Chưa có món nào ở mục này. Bạn đăng điều mình cần, có người cho là app báo.') + '</div>';
    } catch (x) {
      if (my === seq && el.isConnected) { el.innerHTML = '<div class="mx-empty">😕 ' + esc(x.message) + '<br><button class="mx-btn sm">' + L('Thử lại') + '</button></div>'; $('button', el).onclick = again; }
    }
    clearTimeout(slow);
  }
  /* Tìm món đang cho: chỉ ô tìm, khoảng cách và danh sách */
  function openFind(keep) { openSide('need', keep, true); }
  function openPick() {
    sheet('<div class="cn-tiles">' + Object.keys(KIND).map(function (k) { return '<button class="cn-tile" data-cn-new="need:' + k + '"><i>' + KIND[k].ic + '</i><span><b>' + L(FORM.need[k][0]) + '</b><small>' + L(FORM.need[k][2]) + '</small></span></button>'; }).join('') + '</div>', { title: L('Đăng điều tôi cần'), id: 'cnpick', keep: X.sheetId() === 'cnpick' });
  }

  /* ------------------------------------------------------------ đăng tin, sửa tin */
  var drafts = {}, pend = null;
  /* Chưa đăng nhập: mở khung đăng nhập, xong thì quay lại đúng chỗ đang làm */
  function login(then) {
    if (A.token()) return false;
    pend = then; X.needLogin(L('Đăng nhập để cho hoặc nhận. Chỉ mất một phút.'));
    return true;
  }
  A.on(function () {
    if (!A.token() || !pend) return;
    var go = pend, n = 0; pend = null;
    var t = setInterval(function () { if (n++ > 600) return clearInterval(t); if (n < 3 || X.sheetId()) return; clearInterval(t); go(); }, 400);
  });
  /* pass = tin mình đã nhận, nay trao tiếp: nối vào hành trình cũ */
  function openForm(side, kind, old, pass) {
    var key = pass ? 'pass:' + pass.id : side + ':' + kind;
    if (login(function () { openForm(side, kind, old, pass); })) return;
    if (pass && !drafts[key]) { var ms = pass.my.stop || {}; drafts[key] = { title: pass.title, image: ms.image || pass.image, story: ms.story, named: ms.named, anon: false }; }
    var tells = side === 'give' && kind === 'item' && !(old && old.homes > 1);
    var d = old ? Object.assign({}, old) : drafts[key] = drafts[key] || { anon: side === 'need' }, T = FORM[side][kind], item = kind === 'item', lay = item && side === 'give';
    if (d.area === undefined) { d.area = place(); d.isNew = item; }
    var pos = posHtml(d, item ? 'Chọn tỉnh, thành' : 'Qua mạng, ở đâu cũng được'),
      note = '<label>' + L('Kể thêm một chút') + '<textarea name="note" rows="3" maxlength="1000" placeholder="' + esc(L(T[3])) + '">' + esc(d.note || '') + '</textarea></label>';
    /* Cho đồ chỉ hỏi ảnh, tên món, ở đâu; các ô khác nằm trong "Ghi thêm" (người dùng chốt 29/12/2026) */
    var b = sheet('<form class="mx-form" id="cnForm">' +
      (item || d.image || d.img ? '<div id="cnPic"></div><label class="mx-btn ghost mx-file"><span id="cnPicT"></span><input type="file" accept="image/*" id="cnFile" hidden></label>' + (side === 'give' ? '<p class="mx-mut mx-small' + (lay && !old ? ' cn-off' : '') + '">' + L('Có ảnh thì người ta dễ nhận hơn.') + '</p>' : '') : '') +
      '<label>' + L(T[1]) + '<input name="title" maxlength="120" placeholder="' + esc(L(T[2])) + '" value="' + esc(d.title || '') + '" autocomplete="off"></label>' +
      (tells && (pass || d.story) ? '<label>' + L('Một câu về món này') + '<textarea name="story" rows="2" maxlength="300" placeholder="' + esc(L('Ví dụ: Con tôi tập xe bằng chiếc này, nay bé lớn rồi, xin gửi bạn tiếp theo')) + '">' + esc(d.story || '') + '</textarea></label><p class="mx-mut mx-small">' + L(pass ? '🧭 Câu này là chặng của nhà bạn trong hành trình, ai xem cũng đọc được.' : '🧭 Câu này mở đầu hành trình của món đồ, ai xem cũng đọc được.') + '</p>' : '') +
      (lay ? pos + '<details class="cn-more"' + (d.pickup || d.note || d.spot || d.phone || d.anon || d.named ? ' open' : '') + '><summary><b>' + L('Ghi thêm') + '</b><small>' + L('Giờ có thể lấy, tình trạng món đồ, số điện thoại') + '</small></summary>' + gioForm(d.pickup) + note : note + pos) +
      '<label>' + L('Phường, khu vực') + '<input name="spot" maxlength="80" placeholder="' + esc(L('Chỉ ghi phường hoặc khu, đừng ghi số nhà')) + '" value="' + esc(d.spot || '') + '"></label>' +
      '<label>' + L('Số điện thoại (không bắt buộc)') + '<input name="phone" type="tel" inputmode="tel" maxlength="20" autocomplete="tel" value="' + esc(d.phone || '') + '"></label><p class="mx-mut mx-small">' + L('🔒 Không ai thấy số này cho tới khi bạn bấm "Cho xem số" với đúng người đó.') + '</p>' +
      (tells ? '<label class="cn-chk"><input type="checkbox" name="named"' + (d.named ? ' checked' : '') + '><span>' + L('Hiện tên tôi trong hành trình') + '</span></label>' : '') +
      '<label class="cn-chk"><input type="checkbox" name="anon"' + (d.anon ? ' checked' : '') + '><span>' + L('Ẩn tên tôi cho tới khi tôi trả lời') + '</span></label>' + (lay ? '</details>' : '') +
      '<button class="mx-btn" type="submit">' + L(old ? 'Lưu' : side === 'give' ? 'Đăng để cho' : 'Đăng điều tôi cần') + '</button></form>', { title: L(old ? 'Sửa tin' : pass ? 'Trao tiếp món này' : T[0]), id: old ? 'cnedit:' + old.id : pass ? 'cnpass:' + pass.id : 'cnform:' + side + '-' + kind, keep: /^cn(form|edit|pass)/.test(X.sheetId()) });
    var f = $('#cnForm', b); offer(b);
    function grab() { ['title', 'note', 'area', 'spot', 'phone'].forEach(function (k) { d[k] = f[k].value.trim(); }); if (lay) d.pickup = f.pickup.value.trim(); d.anon = f.anon.checked; if (f.story) d.story = f.story.value.trim(); if (tells) d.named = f.named.checked; }
    f.oninput = f.onchange = grab;
    var ps = bindPos(f, d), noGio = lay && bindGio(f);
    function pic() {
      var el = $('#cnPic', b); if (!el) return;
      var u = d.img || (d.image && X.src(d.image));
      el.innerHTML = u ? '<div class="mx-prev"><img src="' + esc(u) + '" alt="">' + (d.img ? '<button type="button" aria-label="' + esc(L('Bỏ ảnh')) + '">✕</button>' : '') + '</div>' : '';
      $('#cnPicT', b).textContent = L(u ? 'Đổi ảnh' : '📷 Chụp hoặc chọn ảnh');
      var x = $('button', el); if (x) x.onclick = function () { d.img = null; pic(); };
    }
    pic();
    var fi = $('#cnFile', b); if (fi) fi.onchange = async function () { var file = this.files[0]; this.value = ''; if (!file) return; try { d.img = await A.shrink(file, 1280, 0.78); pic(); } catch (x) { err(x); } };
    f.onsubmit = async function (e) {
      e.preventDefault(); grab();
      if (d.title.length < 2) { f.title.focus(); return toast(L('Bạn ghi ngắn gọn đó là gì nhé')); }
      if (lay && !old && noGio()) return;
      var bt = $('[type=submit]', f); X.busy(bt, true);
      if (item && !old) await ps.ask();
      if (item && !d.area) { X.busy(bt, false); f.area.focus(); return toast(L('Bạn chọn tỉnh, thành để người ở gần tìm thấy nhé')); }
      var body = ps.body({ side: side, kind: kind, title: d.title, note: d.note, area: d.area, spot: d.spot, pickup: lay ? d.pickup || '' : undefined, phone: d.phone, anon: d.anon, image: d.img || undefined, story: tells ? d.story || '' : undefined, named: tells ? !!d.named : undefined, from: pass ? pass.my.id : undefined });
      try {
        if (old) { await A.patch('/give/' + old.id, body); toast(L('Đã lưu')); X.back(); return; }
        var r = await A.post('/give', body); delete drafts[key];
        if (d.area) localStorage.setItem('ag-loc', d.area);
        if (toTree(side, r.hat ? r.hat.post : 0, function () { openPosted(r); })) wallet(); else openPosted(r);
      } catch (x) { err(x); X.busy(bt, false); }
    };
  }
  /* ------------------------------------------------------------ chia sẻ */
  function shareUrl(p) { return A.gt(A.share + '/give/share/' + p.id + (p.k ? '?k=' + p.k : '') + (lang() === 'en' ? (p.k ? '&' : '?') + 'l=en' : ''), 'cho'); }
  function shareBar(p) { SHARE[p.id] = p; return '<p class="mx-lbl">' + L('Chia sẻ lên') + '</p><div class="mx-row"><button class="mx-btn cn-fb" data-cn-fb="' + p.id + '">' + L('Facebook') + '</button><button class="mx-btn cn-x" data-cn-x="' + p.id + '">' + L('X') + '</button><button class="mx-btn ghost" data-cn-sh="' + p.id + '">' + L('Zalo, tin nhắn') + '</button></div>' + hatRow(p.hat); }
  /* Hạt cho người cho đồ, mức do máy chủ trả về (GIVE_HAT ở wallet.data.ts). Chỉ thưởng khi có người mở link,
     không hứa Hạt cho việc bấm chia sẻ: Meta không cho đổi thưởng lấy bài đăng. */
  function hatRow(h) {
    if (!h) return '';
    var l = [], n = h.post + (h.paid ? h.seen : 0) + (h.gotPaid ? h.got : 0);
    if (h.paid || h.gotPaid) l.push(L('Món này đã mang về cho bạn {n} Hạt. Cảm ơn bạn!', { n: n }));
    if (h.got && !h.gotPaid) l.push(L('Trao xong, người nhận bấm "Tôi đã nhận" thì bạn được thêm <b>{n} Hạt</b>.', { n: h.got }));
    if (!h.paid && h.seen) l.push(L('Có {k} người mở link này, bạn được thêm <b>{n} Hạt</b>. Để chế độ Công khai thì nhiều người thấy hơn.', { k: h.need, n: h.seen }) + '<br><small>' + L('Đã có {a}/{k} người mở', { a: h.opens, k: h.need }) + '</small>');
    return l.length ? '<div class="mx-note cn-hat">' + l.map(function (x) { return '<div>🌱 ' + x + '</div>'; }).join('') + '</div>' : '';
  }
  /* Ghi số Hạt ngay trên form đăng. Không hỏi được máy chủ thì để nguyên câu cũ. */
  function offer(b) {
    var el = $('.cn-off', b); if (!el) return;
    A.get('/give/hat').then(function (h) {
      if (!el.isConnected || !h.got) return;
      el.innerHTML = '🌱 ' + (h.post ? L(h.left ? 'Đăng món có ảnh, bạn được <b>{n} Hạt</b>. Bạn còn {k} món được mức này.' : 'Đăng món có ảnh, bạn được <b>{n} Hạt</b>.', { n: h.post, k: h.left }) + ' ' : '') +
        L('Trao xong, người nhận bấm "Tôi đã nhận" thì bạn được thêm <b>{n} Hạt</b>.', { n: h.got });
    }).catch(function () {});
  }
  function wallet() { try { X.topWin().nvdWallet(); } catch (e) {} }
  function hatGot(n) { return n ? '<p class="cn-got">' + L('+{n} Hạt vì bạn đã cho đi', { n: n }) + '</p>' : ''; }
  var SHARE = {}, wrote = {};
  function textOf(p) { return (p.k ? '' : p.side === 'give' ? '🎁 ' : '🙋 ') + p.title; }
  async function shareAny(p) {
    var url = shareUrl(p), text = textOf(p);
    if (navigator.share) { try { await navigator.share({ title: 'Zoyume', text: text, url: url }); return; } catch (e) { if (e && e.name === 'AbortError') return; } }
    try { await navigator.clipboard.writeText(text + ' ' + url); toast(L('Đã chép link, bạn dán vào Zalo nhé')); } catch (e) { prompt(L('Chép link này'), url); }
  }
  /* Cho đồ mở từ Cây Gia Đình thì đăng xong về lại cây, chia sẻ là nút ở đó (cay.js) */
  function toTree(side, hat, share) { return !!(side === 'give' && window.CAY && window.CAY.done('give', { hat: hat, share: share })); }
  function openPosted(r) {
    var p = r.item, got = r.hat ? r.hat.post : 0; p.hat = r.hat; if (got) wallet();
    sheet('<div class="mx-center"><h2>' + L('💚 Đã đăng rồi!') + '</h2><p>' + L(p.side === 'give' ? 'Cảm ơn bạn. Tin cứ nằm đó tới khi có người cần tìm tới. Chia sẻ thì họ thấy nhanh hơn.' : 'Giờ chia sẻ để người có thể giúp nhìn thấy nhé.') + '</p>' + hatGot(got) + '</div>' + card(p) + shareBar(p) + (localStorage.getItem('mxh-push') !== '1' ? '<button class="mx-btn ghost cn-wide" data-mx="notifs">' + L('🔔 Bật thông báo để không lỡ') + '</button>' : '') +
      (r.matches.length ? '<h4 class="mx-h4">' + L(p.side === 'give' ? 'Có người đang cần đúng thứ này' : 'Có người đang cho đúng thứ này') + '</h4>' + cards(r.matches) : ''), { title: L('Tin cho nhận'), id: 'cnok:' + p.id, keep: true });
  }

  /* ------------------------------------------------------------ xem một tin */
  var KM = {}; /* các lệnh sau (xin, chọn...) trả tin không kèm km, nên nhớ lại ở đây */
  async function openItem(id, keep) {
    var b = sheet('<p class="mx-mut">' + L('Đang tải…') + '</p>', { title: L('Tin cho nhận'), id: 'cn1:' + id, keep: keep || X.sheetId() === 'cn1:' + id });
    try { var p = await A.get((A.token() ? '/give/' + id : '/give/open/' + id) + at().replace('&', '?')); KM[id] = p.km; paint(b, p); } catch (x) { b.innerHTML = '<div class="mx-empty">' + esc(x.message) + '</div>'; }
  }
  function paint(b, p) {
    if (X.sheetId() !== 'cn1:' + p.id) return;
    if (typeof p.km !== 'number' && !p.mine) p.km = KM[p.id];
    var u = p.user, who = p.mine ? L('Bạn') : u ? esc(u.name) : L(A.token() ? 'Người đăng ẩn tên' : 'Đăng nhập để biết ai đăng');
    var lay = p.side === 'give' && p.kind === 'item' && !p.homed && p.status !== 'done' ? '<div class="cn-lay"><i>🕒</i><span><small>' + L('Thời gian có thể lấy') + '</small>' + (p.pickup ? '<b>' + esc(p.pickup) + '</b>' : '<span class="mx-mut">' + L('Người cho chưa ghi, bạn hỏi khi nhắn nhé.') + '</span>') + '</span></div>' : '';
    var h = (p.image ? '<img class="cn-big" src="' + esc(X.src(p.image)) + '" alt="' + esc(p.title) + '">' : '') +
      '<p class="cn-tag">' + (p.side === 'give' ? '🎁 ' : '🙋 ') + L(FORM[p.side][p.kind][0]).replace(/^Tôi (cho|cần) /, function (_, w) { return w === 'cho' ? 'Cho ' : 'Cần '; }) + ' ' + stat(p) + '</p><h2 class="cn-h">' + esc(p.title) + '</h2>' +
      (p.note ? '<p class="mx-txt">' + esc(p.note) + '</p>' : '') + lay + '<p>' + where(p) + (p.pos && !p.mine && !away(p) ? ' <button class="mx-lnk" data-cn-far="' + p.id + '">' + L('📍 Xem cách bạn bao xa') + '</button>' : '') + '</p><p class="cn-who"' + (u && !p.mine ? ' data-mxu="' + u.id + '"' : '') + '>' + (u ? X.av(u, 34) : '<span class="cn-an">🙂</span>') + ' <b>' + who + '</b> <span class="mx-mut">· ' + X.ago(p.createdAt) + '</span></p>';
    if (p.homes > 1) h += '<button class="cn-jrow" data-cn-jr="' + p.id + '"><i>🧭</i><span><b>' + L('Đã qua {n} nhà', { n: p.homes }) + '</b><small>' + L('Xem hành trình') + '</small></span><em>›</em></button>';
    else if (p.story) h += '<div class="cn-story">“' + esc(p.story) + '”</div>';
    b.innerHTML = h + (p.mine ? ownerHtml(p) : guestHtml(p)) + '<h4 class="mx-h4"></h4>' + shareBar(p) +
      (p.mine ? '<div class="cn-own"><button class="mx-lnk" data-o="edit">' + L('Sửa') + '</button><button class="mx-lnk" data-o="' + (p.status === 'done' ? 'open' : 'done') + '"' + (p.homed ? ' hidden' : '') + '>' + L(p.status === 'done' ? 'Mở lại' : 'Khép tin lại') + '</button><button class="mx-lnk danger" data-o="del">' + L('Xóa tin') + '</button></div>'
        : A.token() ? '<button class="mx-lnk danger" data-o="report">' + L('🚩 Báo cáo') + '</button>' : '');
    if (window.DONGTIN) window.DONGTIN.attach(b, p);
    b.querySelectorAll('[data-o]').forEach(function (x) { x.onclick = function () { own(b, p, x); }; });
    b.querySelectorAll('[data-ask]').forEach(function (x) { x.onclick = function () { act(b, p, x); }; });
    var g = $('#cnAsk', b);
    if (g) g.onsubmit = async function (e) {
      e.preventDefault(); wrote[p.id] = g.t.value; if (login(function () { openItem(p.id); })) return;
      if (!g.t.value.trim()) { g.t.focus(); return toast(L('Bạn viết vài lời để người cho hiểu nhé')); }
      var bt = $('button', g); X.busy(bt, true);
      try { var r = await A.post('/give/' + p.id + '/ask', { text: g.t.value }); toast(L('Đã gửi. Người đăng sẽ thấy ngay.')); if (r.my && r.my.groupId) { paint(b, r); X.openGroup(r.my.groupId); } else paint(b, r); } catch (x) { err(x); X.busy(bt, false); }
    };
    if (window.SHIP) SHIP.attach(b, p);
    var sf = $('#cnStop', b); if (sf) bindStop(b, p, sf);
    var ps = $('[data-cn-pass]', b); if (ps) ps.onclick = function () { openForm('give', 'item', null, p); };
    var th = $('#cnThank', b);
    if (th) th.onsubmit = async function (e) {
      e.preventDefault(); var bt = $('button', th); X.busy(bt, true);
      try { var r = await A.post('/give/ask/' + th.dataset.id, { op: 'thanks', text: th.t.value }); toast(L('Đã gửi lời cảm ơn 💚')); paint(b, r); } catch (x) { err(x); X.busy(bt, false); }
    };
  }
  function thankHtml(id, done) {
    return done ? '<div class="mx-note">🙏 ' + esc(done) + '</div><p>' + L('Bạn cũng cho tiếp một điều nhé?') + '</p><button class="mx-btn" data-cn="give">🎁 ' + L('Tôi muốn cho') + '</button>'
      : '<form class="mx-form" id="cnThank" data-id="' + id + '"><label>' + L('🙏 Gửi lời cảm ơn') + '<textarea name="t" rows="2" maxlength="500" required placeholder="' + esc(L('Viết lời cảm ơn, chỉ người đó đọc được')) + '"></textarea></label><button class="mx-btn">' + L('Gửi lời cảm ơn') + '</button></form>';
  }
  function guestHtml(p) {
    var m = p.my, R = reply(p), safe = '<p class="cn-safe">' + L(SAFE) + '</p>';
    if (!m) return p.status === 'done' ? '' : (p.homes > 1 ? '<p class="mx-mut">' + L('Bạn sẽ là nhà thứ {n}', { n: p.homes + 1 }) + '</p>' : '') + '<form class="mx-form" id="cnAsk"><label>' + L(R[1] ? 'Viết vài lời cho người đăng' : 'Vì sao bạn cần món này?') + '<textarea name="t" rows="3" maxlength="500"' + (R[1] ? '' : ' placeholder="' + esc(L('Ví dụ: Con mình sắp vào lớp 1 mà chưa có xe. Chiều thứ Bảy mình qua lấy được.')) + '"') + '>' + esc(wrote[p.id] || (R[1] && L(R[1]))) + '</textarea></label><button class="mx-btn">' + L(R[0]) + '</button></form>' + safe;
    var chat = m.groupId && m.status !== 'no' ? '<button class="mx-btn" data-cn-chat="' + m.groupId + '">' + L('💬 Trò chuyện') + '</button>' : '';
    var call = p.phone ? '<a class="mx-btn" href="tel:' + esc(p.phone) + '">' + L('📞 Gọi {x}', { x: esc(p.phone) }) + '</a>' : '';
    var give = p.side === 'give', got = give && !m.got && (m.status === 'pick' || m.status === 'done') ? '<div class="cn-got2"><p>' + L(p.kind === 'item' ? 'Món đồ đã tới tay bạn thì bấm nút này để người cho yên tâm.' : 'Được giúp xong thì bấm nút này để người giúp yên tâm.') + '</p><button class="mx-btn cn-go" data-ask="' + m.id + ':got">✅ ' + L(p.kind === 'item' ? 'Tôi đã nhận' : 'Tôi đã được giúp') + '</button></div>' : '';
    if (m.status === 'done' && m.stop) return got + '<div class="mx-row">' + chat + (m.next ? '<button class="mx-btn" data-cho="' + m.next + '">' + L('Xem tin trao tiếp của tôi') + '</button>' : '<button class="mx-btn cn-go" data-cn-pass>🎁 ' + L('Không dùng nữa? Trao tiếp') + '</button>') + '</div>' +
      (m.thanks ? '<div class="mx-note">🙏 ' + esc(m.thanks) + '</div>' : thankHtml(m.id)) + stopHtml(m);
    if (m.status === 'done') return got + '<div class="mx-row">' + chat + '</div>' + (p.side === 'give' ? thankHtml(m.id, m.thanks) : '<div class="mx-note">' + L('Đã xong 💚') + (m.thanks ? '<br>🙏 ' + esc(m.thanks) : '') + '</div>');
    return (m.status === 'pick' ? '<div class="mx-note"><b>' + L('🤝 Người đăng đã chọn bạn!') + '</b></div>' + got : p.status === 'held' || p.status === 'done' || m.status === 'no' ? '<div class="mx-note">' + L('Người đăng đã chọn người khác.') + '</div>' : m.groupId ? '' : '<div class="mx-note">' + L('⏳ Đã gửi, chờ người đăng trả lời.') + '</div>') +
      '<div class="mx-row">' + chat + call + '</div>' + safe + (m.status === 'new' || m.status === 'chat' ? '<button class="mx-lnk" data-ask="' + m.id + ':cancel">' + L('Rút lại') + '</button>' : '');
  }
  /* Người nhận viết chặng của nhà mình */
  function stopHtml(m) {
    var s = m.stop, has = s.story || s.image;
    return '<details class="cn-stop"' + (has ? '' : ' open') + '><summary>🧭 ' + L(has ? 'Sửa chặng của tôi' : 'Viết tiếp hành trình') + '</summary><form class="mx-form" id="cnStop"><p class="mx-mut">' + L('Món đồ giờ ở nhà bạn. Để lại một câu và một tấm ảnh, người cho trước và người nhận sau đều đọc được.') + '</p>' +
      '<textarea name="t" rows="2" maxlength="300" placeholder="' + esc(L('Ví dụ: Bé nhà mình mê chiếc xe này, chiều nào cũng đòi đi')) + '">' + esc(s.story) + '</textarea><div class="cn-sp">' + (s.image ? '<div class="mx-prev"><img src="' + esc(X.src(s.image)) + '" alt=""></div>' : '') + '</div>' +
      '<label class="mx-btn ghost mx-file"><span>' + L(s.image ? 'Đổi ảnh' : '📷 Chụp hoặc chọn ảnh') + '</span><input type="file" accept="image/*" hidden></label><label>' + L('Ở đâu?') + NOIO.field('name="area"', s.area || place(), L('Chọn tỉnh, thành')) + '</label>' +
      '<label class="cn-chk"><input type="checkbox" name="named"' + (s.named ? ' checked' : '') + '><span>' + L('Hiện tên tôi trong hành trình') + '</span></label><p class="mx-mut mx-small">' + L('Ai có link cũng đọc được phần này. Đừng để lộ số nhà hoặc mặt trẻ nhỏ.') + '</p><button class="mx-btn">' + L('Lưu vào hành trình') + '</button></form></details>';
  }
  function bindStop(b, p, f) {
    var img = null;
    $('input[type=file]', f).onchange = async function () { var x = this.files[0]; this.value = ''; if (!x) return; try { img = await A.shrink(x, 1280, 0.78); $('.cn-sp', f).innerHTML = '<div class="mx-prev"><img src="' + img + '" alt=""></div>'; } catch (e) { err(e); } };
    f.onsubmit = async function (e) {
      e.preventDefault(); var bt = $('button', f); X.busy(bt, true);
      try { await A.post('/give/ask/' + p.my.id, { op: 'stop', text: f.t.value, area: f.area.value, named: f.named.checked, image: img || undefined }); toast(L('Đã viết vào hành trình 🧭')); await openItem(p.id, true); openJourney(p.id); } catch (x) { err(x); X.busy(bt, false); }
    };
  }

  /* ------------------------------------------------------------ hành trình món đồ (ai có link cũng xem được) */
  async function openJourney(id, keep) {
    var b = sheet('<p class="mx-mut">' + L('Đang tải…') + '</p>', { title: L('Hành trình món đồ'), id: 'cnjr:' + id, keep: keep });
    try {
      var j = await A.req('GET', '/give/open/' + id + '/journey'), n = j.stops.length; if (X.sheetId() !== 'cnjr:' + id) return;
      var sh = { id: j.id, k: 'j', title: '🧭 ' + L(n > 1 ? '“{x}” đã làm vui {n} nhà' : '“{x}” đang chờ nhà tiếp theo', { x: j.title, n: n }) + '. ' + L('Cho đi là còn mãi') };
      b.innerHTML = '<div class="cn-hero cn-jh"><small>' + L('Cho đi là còn mãi') + '</small><b>' + esc(L(n > 1 ? '“{x}” đã làm vui {n} nhà' : '“{x}” đang chờ nhà tiếp theo', { x: j.title, n: n })) + '</b><span>' + L(n > 1 ? 'Món đồ này không bị vứt đi. Nhà này không dùng nữa thì trao cho nhà khác, mỗi nhà để lại một câu chuyện.' : 'Ai nhận món này sẽ là nhà thứ 2 và viết tiếp câu chuyện.') + '</span></div><ol class="cn-tl">' +
        j.stops.map(function (s, i) {
          var here = i === n - 1 && !j.waiting, d = new Date(s.at);
          return '<li' + (here ? ' class="here"' : '') + '><i>' + (i + 1) + '</i><div><small>' + (i ? L('Nhà thứ {n}', { n: i + 1 }) : L('Nơi bắt đầu')) + ' · ' + (d.getMonth() + 1) + '/' + d.getFullYear() + (here ? ' <em class="cn-st done">' + L('Đang ở đây') + '</em>' : '') + '</small><b>' + esc(s.name || L('Một nhà')) + (s.area ? ' ' + esc(L('ở {x}', { x: s.area })) : '') + '</b>' +
            (s.image ? '<img src="' + esc(X.src(s.image)) + '" alt="" loading="lazy">' : '') + (s.text ? '<p>“' + esc(s.text) + '”</p>' : i ? '<p class="mx-mut">' + L('Nhà này chưa kể chuyện.') + '</p>' : '') + '</div></li>';
        }).join('') +
        (j.waiting ? '<li class="next"><i>?</i><div><b>' + L('Tiếp theo có thể là nhà bạn') + '</b><p>' + L(j.waiting.status === 'held' ? 'Đang có người hẹn nhận.' : 'Món này đang tìm chủ mới, miễn phí.') + '</p><button class="mx-btn cn-go" data-cho="' + j.waiting.id + '">' + L('Xem và xin nhận') + '</button></div></li>' : '') + '</ol>' +
        '<h4 class="mx-h4">' + L('Chia sẻ hành trình') + '</h4>' + shareBar(sh) +
        '<div class="cn-hero cn-end"><b>' + L('Nhà bạn có món nào đang chờ chủ mới không?') + '</b><button class="mx-btn cn-go" data-cn="give">🎁 ' + L('Tôi muốn cho') + '</button></div>';
    } catch (x) { b.innerHTML = '<div class="mx-empty">' + esc(x.message) + '</div>'; }
  }

  /* ------------------------------------------------------------ dọn nhà: chọn nhiều ảnh, đăng cả loạt */
  var MAXB = 12, bulk = null;
  function openBulk(keep) {
    if (login(function () { openBulk(); })) return;
    bulk = bulk || { list: [], area: place(), spot: '', pickup: '', phone: '', batch: '' };
    var b = sheet('<form class="mx-form" id="cnBulk"><p>' + L('Chụp mỗi món một tấm, chọn hết một lượt (tối đa {n} món).', { n: MAXB }) + '</p><p class="mx-mut mx-small">' + L('Cả loạt được tính Hạt như một món.') + '</p><div id="cnRows"></div><label class="mx-btn ghost mx-file"><span id="cnBt"></span><input type="file" accept="image/*" multiple id="cnFiles" hidden></label>' +
      posHtml(bulk, 'Chọn tỉnh, thành') + '<label>' + L('Phường, khu vực') + '<input name="spot" maxlength="80" placeholder="' + esc(L('Chỉ ghi phường hoặc khu, đừng ghi số nhà')) + '" value="' + esc(bulk.spot) + '"></label>' +
      gioForm(bulk.pickup) + '<label>' + L('Số điện thoại (không bắt buộc)') + '<input name="phone" type="tel" maxlength="20" autocomplete="tel" value="' + esc(bulk.phone) + '"></label><p class="mx-mut mx-small">' + L('🔒 Không ai thấy số này cho tới khi bạn bấm "Cho xem số" với đúng người đó.') + '</p><button class="mx-btn" type="submit"></button></form>', { title: L('Dọn nhà cuối năm'), id: 'cnbulk', keep: keep || X.sheetId() === 'cnbulk' });
    var f = $('#cnBulk', b), go = $('[type=submit]', f), ps = bindPos(f, bulk), noGio = bindGio(f);
    f.oninput = f.onchange = function (e) { var i = e.target.dataset.i; if (i !== undefined) bulk.list[i].title = e.target.value; else if (/^(area|spot|pickup|phone)$/.test(e.target.name)) bulk[e.target.name] = e.target.value.trim(); };
    function rows() {
      $('#cnRows', b).innerHTML = bulk.list.map(function (x, i) { return '<div class="cn-br"><img src="' + x.img + '" alt=""><input data-i="' + i + '" maxlength="120" aria-label="' + esc(L('Món này là gì?')) + '" placeholder="' + esc(L('Món này là gì?')) + '" value="' + esc(x.title) + '"' + (x.id ? ' disabled' : '') + '>' + (x.id ? '<em>✅</em>' : '<button type="button" data-x="' + i + '" aria-label="' + esc(L('Bỏ món này')) + '">✕</button>') + '</div>'; }).join('');
      $('#cnBt', b).textContent = L(bulk.list.length ? 'Thêm ảnh' : '📷 Chọn nhiều ảnh'); go.textContent = L('Đăng {n} món', { n: bulk.list.filter(function (x) { return !x.id; }).length });
      b.querySelectorAll('[data-x]').forEach(function (x) { x.onclick = function () { bulk.list.splice(+x.dataset.x, 1); rows(); }; });
    }
    rows();
    $('#cnFiles', b).onchange = async function () {
      var fs = [].slice.call(this.files); this.value = '';
      if (bulk.list.length + fs.length > MAXB) { toast(L('Tối đa {n} món một lượt', { n: MAXB })); fs = fs.slice(0, MAXB - bulk.list.length); }
      for (var i = 0; i < fs.length; i++) { try { bulk.list.push({ img: await A.shrink(fs[i], 1080, 0.74), title: '' }); if (f.isConnected) rows(); } catch (x) { err(x); } }
    };
    f.onsubmit = async function (e) {
      e.preventDefault(); var L0 = bulk.list, todo = L0.filter(function (x) { return !x.id; });
      if (!L0.length) return toast(L('Bạn chọn ảnh trước nhé'));
      var bad = L0.findIndex(function (x) { return !x.id && x.title.trim().length < 2; });
      if (bad >= 0) { $('[data-i="' + bad + '"]', b).focus(); return toast(L('Bạn ghi tên cho món này nhé')); }
      if (noGio()) return;
      go.disabled = true; await ps.ask(); go.disabled = false;
      if (!bulk.area) { f.area.focus(); return toast(L('Bạn chọn tỉnh, thành để người ở gần tìm thấy nhé')); }
      if (!bulk.batch) bulk.batch = '10000000-1000-4000-8000-100000000000'.replace(/[018]/g, function (c) { return (+c ^ crypto.getRandomValues(new Uint8Array(1))[0] & 15 >> +c / 4).toString(16); });
      go.disabled = true; var fail = null, hat = null;
      for (var i = 0; i < todo.length; i++) {
        go.textContent = L('Đang đăng {i}/{n}…', { i: i + 1, n: todo.length });
        try { var r = await A.post('/give', ps.body({ side: 'give', kind: 'item', title: todo[i].title.trim(), area: bulk.area, spot: bulk.spot, pickup: bulk.pickup, phone: bulk.phone, image: todo[i].img, batch: bulk.batch })); hat = r.hat && r.hat.post || !hat ? r.hat : hat; todo[i].id = r.item.id; } catch (x) { fail = fail || x; }
      }
      go.disabled = false; localStorage.setItem('ag-loc', bulk.area);
      if (fail) { if (f.isConnected) rows(); return toast(L('Còn {n} món chưa đăng được, bạn bấm lại nhé', { n: L0.filter(function (x) { return !x.id; }).length }) + ': ' + fail.message); }
      var id = bulk.batch; bulk = null; if (toTree('give', hat ? hat.post : 0, function () { openBatch(id, false, true, hat); })) wallet(); else if (f.isConnected) openBatch(id, true, true, hat);
    };
  }
  async function openBatch(id, keep, fresh, hat) {
    var b = sheet('<p class="mx-mut">' + L('Đang tải…') + '</p>', { title: L('Cho đi là còn mãi'), id: 'cnlo:' + id, keep: keep });
    try {
      var r = await A.get('/give' + (A.token() ? '' : '/open') + '?side=give&batch=' + id + at()), n = r.items.length; if (X.sheetId() !== 'cnlo:' + id) return;
      var sh = { id: id, k: 'b', title: '🧹 ' + L('Dọn nhà, cho {n} món', { n: n }) + '. ' + L('Cho đi là còn mãi'), hat: hat }; if (hat && hat.post) wallet();
      b.innerHTML = n ? '<div class="cn-hero"><b>' + (fresh ? L('💚 Đã đăng {n} món!', { n: n }) : '🧹 ' + L('Dọn nhà, cho {n} món', { n: n })) + '</b><span>' + L(fresh ? 'Gửi một link là người ta thấy hết các món này.' : 'Bấm vào món bạn cần để xin nhận.') + '</span></div>' + (hat ? '<div class="mx-center">' + hatGot(hat.post) + '</div>' : '') + shareBar(sh) + '<h4 class="mx-h4"></h4>' + cards(r.items)
        : '<div class="mx-empty">' + L('Các món này đã có chủ mới rồi.') + '<br><button class="mx-btn sm" data-cn="need">🙋 ' + L('Tôi cần') + '</button></div>';
    } catch (x) { b.innerHTML = '<div class="mx-empty">' + esc(x.message) + '</div>'; }
  }

  /* Tin nằm đã lâu: máy chủ hỏi "còn không?" (give.service.ts askStill), hai lần không trả lời thì tạm ẩn */
  function stillHtml(p) {
    if (!p.still) return '';
    var give = p.side === 'give', rest = p.still === 'rest';
    return '<div class="cn-still"><p>' + (rest ? '🌙 ' + L('Tin này đang tạm ẩn vì chưa thấy bạn trả lời.') + ' ' : '') + '<b>' + L(give ? 'Món này còn không?' : 'Bạn còn cần món này không?') + '</b></p><div class="mx-row"><button class="mx-btn sm cn-go" data-cn-still="' + p.id + ':open">' + L(rest ? 'Còn, hiện lại' : give ? 'Vẫn còn' : 'Vẫn cần') + '</button><button class="mx-btn sm ghost" data-cn-still="' + p.id + ':done">' + L(give ? 'Hết rồi, khép tin' : 'Không cần nữa') + '</button></div></div>';
  }
  async function stillAct(x) {
    var i = x.dataset.cnStill.split(':'); X.busy(x, true);
    try {
      await A.patch('/give/' + i[0], { status: i[1] }); toast(L(i[1] === 'open' ? 'Cảm ơn bạn, tin vẫn hiện cho mọi người' : 'Đã khép tin'));
      if (X.sheetId() === 'cnmine') openMine(true); else openItem(i[0], true);
    } catch (e) { err(e); X.busy(x, false); }
  }
  function ownerHtml(p) {
    var as = p.asks || [];
    return stillHtml(p) + '<h4 class="mx-h4">' + L(p.side === 'give' ? 'Người muốn nhận' : 'Người muốn giúp') + '</h4>' + (as.length ? as.map(function (a) {
      var bt = function (op, t, c) { return '<button class="mx-btn sm ' + (c || 'ghost') + '" data-ask="' + a.id + ':' + op + '">' + L(t) + '</button>'; }, acts = '';
      if (a.status !== 'done' && a.status !== 'no') {
        acts = (a.status === 'pick' ? bt('done', p.side === 'give' ? '🤝 Đã trao xong' : '🤝 Đã nhận xong', 'go') : '') + bt('chat', '💬 Trò chuyện', a.status === 'pick' ? '' : 'go') + (p.phone ? bt(a.phoneOk ? 'unphone' : 'phone', a.phoneOk ? 'Thôi cho xem số' : '📞 Cho xem số') : '') +
          (a.status === 'pick' ? bt('unpick', 'Bỏ chọn') : (p.status === 'open' ? bt('pick', '✅ Chọn người này') : '') + bt('no', 'Từ chối'));
      }
      return '<div class="cn-ask' + (a.status === 'pick' ? ' on' : '') + '"><p data-mxu="' + a.user.id + '">' + X.av(a.user, 34) + ' <b>' + esc(a.user.name) + '</b> <span class="mx-mut mx-small">' + X.ago(a.createdAt) + '</span></p><p>' + esc(a.text) + '</p>' +
        (a.status === 'done' ? '<p><b>' + L('Đã xong 💚') + '</b>' + (p.kind === 'item' ? ' ' + L('🌱 Lại thêm một món không thành rác.') : '') + '</p>' + (a.got ? '<p class="cn-got">✅ ' + L('Người nhận đã xác nhận') + '</p>' : '') + (p.side === 'need' ? thankHtml(a.id, a.thanks) : a.thanks ? '<div class="mx-note">🙏 ' + esc(a.thanks) + '</div>' : '') : a.status === 'no' ? '<p class="mx-mut">' + L('Đã từ chối') + '</p>' + bt('chat', '💬 Trò chuyện') : '<div class="cn-acts">' + acts + '</div>') + '</div>';
    }).join('') + '<p class="cn-safe">' + L(SAFE) + '</p>' : '<p class="mx-mut">' + L('Chưa có ai nhắn. Chia sẻ tin để nhiều người thấy hơn nhé.') + '</p>');
  }
  async function act(b, p, x) {
    var i = x.dataset.ask.split(':'), op = i[1], a = (p.asks || []).filter(function (y) { return y.id === i[0]; })[0];
    if (op === 'chat' && a.groupId && a.status !== 'no') return X.openGroup(a.groupId);
    if (op === 'phone' && !confirm(L('Cho {x} xem số điện thoại của bạn?', { x: a.user.name }))) return;
    if (op === 'cancel' && !confirm(L('Rút lại lời nhắn này? Cuộc trò chuyện cũng mất.'))) return;
    X.busy(x, true);
    try {
      var r = await A.post('/give/ask/' + i[0], { op: op }); paint(b, r);
      if (op === 'got') toast(L('Đã báo cho người cho. Bạn gửi một lời cảm ơn nhé 💚'));
      if (op === 'chat') X.openGroup(r.asks.filter(function (y) { return y.id === i[0]; })[0].groupId);
    } catch (e) { err(e); X.busy(x, false); }
  }
  async function own(b, p, x) {
    var o = x.dataset.o;
    try {
      if (o === 'edit') return openForm(p.side, p.kind, p);
      if (o === 'del') { if (!confirm(L('Xóa tin này?'))) return; await A.del('/give/' + p.id); return X.back(); }
      if (o === 'report') { if (!confirm(L('Báo cáo tin này là lừa đảo hoặc không phù hợp?'))) return; await A.post('/give/' + p.id + '/report', {}); toast(L('Đã báo cáo, bạn sẽ không thấy tin này nữa')); return X.back(); }
      paint(b, await A.patch('/give/' + p.id, { status: o }));
    } catch (e) { err(e); }
  }

  /* ------------------------------------------------------------ tin của tôi */
  async function openMine(keep) {
    if (login(function () { openMine(); })) return;
    var b = sheet('<p class="mx-mut">' + L('Đang tải…') + '</p>', { title: L('📋 Tin của tôi'), id: 'cnmine', keep: keep });
    try {
      var r = await A.get('/give/mine'); if (X.sheetId() !== 'cnmine') return;
      var gave = r.posts.filter(function (p) { return p.side === 'give' && p.asks.some(function (a) { return a.status === 'done'; }); }).concat(r.joined.filter(function (p) { return p.side === 'need' && p.my.status === 'done'; }));
      var home = r.joined.filter(function (p) { return p.homed && p.my.status === 'done' && !p.my.next; });
      var sec = function (t, l) { return l.length ? '<h4 class="mx-h4">' + L(t) + '</h4>' + cards(l) : ''; };
      var old = r.posts.filter(function (p) { return p.still; });
      var live = function (s) { return r.posts.filter(function (p) { return p.side === s && gave.indexOf(p) < 0 && old.indexOf(p) < 0; }); };
      b.innerHTML = (r.posts.length ? X.pushNote(L('Biết ngay khi có người nhắn về món của bạn.')) : '') + (old.length ? '<h4 class="mx-h4">' + L('Bạn xem lại giúp nhé') + '</h4>' + old.map(function (p) { return card(p) + stillHtml(p); }).join('') : '') + (sec('Tôi đang cho', live('give')) + sec('Tôi đang cần', live('need')) + sec('🏡 Món đang ở nhà tôi', home) + sec('Tôi đã nhắn', r.joined.filter(function (p) { return gave.indexOf(p) < 0 && home.indexOf(p) < 0 && !(p.my && p.my.next); })) +
        (gave.length ? '<h4 class="mx-h4">' + L('💚 Những điều tôi đã cho') + '</h4>' + gave.map(function (p) {
          var th = (p.asks ? p.asks.map(function (a) { return a.thanks; }) : [p.my.thanks]).filter(Boolean);
          return card(p) + th.map(function (t) { return '<div class="cn-th">🙏 ' + esc(t) + '</div>'; }).join('');
        }).join('') : '')) || '<div class="mx-empty">' + L('Chưa có gì ở đây. Bắt đầu bằng một món bạn không dùng nữa nhé.') + '<br><button class="mx-btn sm" data-cn="give">🎁 ' + L('Tôi muốn cho') + '</button></div>';
    } catch (x) { b.innerHTML = '<p class="mx-mut">' + esc(x.message) + '</p>'; }
  }

  /* ------------------------------------------------------------ đầu trang chủ (người dùng chốt 24/12): hai nút to, dưới là vài món đang chờ chủ mới */
  var topL = null, needL = null, topAt = 0, topBusy = false, topSt = 'load';
  /* Người mới: chưa đăng nhập và chưa ghi gì trên máy. Trang chủ của họ chỉ nói về cho và nhận, không có bảng tin trống. */
  function isNew() { return !A.token() && !!Y.isNew && Y.isNew(); }
  function mini(p) {
    return '<button class="cn-mini" data-cho="' + p.id + '">' + (p.image ? '<img src="' + esc(X.src(p.image)) + '" alt="" loading="lazy">' : '<span class="cn-ph">' + KIND[p.kind].ic + '</span>') + '<b>' + esc(p.title) + '</b><small>' + (away(p) ? '<span class="cn-km">' + away(p) + '</span>' : spotOf(p)) + '</small></button>';
  }
  function topItems() {
    var nw = Y.view === 'home' && isNew(), full = nw || Y.view === 'chonhan', head = '<div class="cn-th2"><b>' + L(nw ? '🎁 Đang chờ chủ mới' : '🎁 Đang có người cho') + '</b>', h = '';
    if (topL && topL.length) h = head + '<button class="mx-lnk" data-cn="need">' + L('Xem hết') + '</button></div><div class="cn-strip' + (nw ? ' cn-grid' : '') + '">' + topL.slice(0, nw ? 6 : 8).map(mini).join('') + '</div>';
    else if (full) h = head + '</div><div class="mx-empty">' + (topL ? L('Chưa có món nào đang chờ. Món đầu tiên có thể là của bạn.') + '<br><button class="mx-btn sm" data-cn-new="give:item">' + L('📷 Cho món đầu tiên') + '</button>'
      : topSt === 'err' ? L('Chưa tải được các món đang cho.') + '<br><button class="mx-btn sm" data-cn-retop>' + L('Thử lại') + '</button>' : L(topSt === 'slow' ? 'Máy chủ đang thức dậy, chờ khoảng 1 phút nhé…' : 'Đang tải…')) + '</div>';
    if (full && needL && needL.length) h += '<div class="cn-th2"><b>' + L('🙋 Có người đang cần') + '</b><button class="mx-lnk" data-cn="give">' + L('Xem hết') + '</button></div>' + cards(needL.slice(0, 3));
    return h;
  }
  function paintTop() { var el = $('#cnTop'); if (el) el.innerHTML = topItems(); }
  function topHtml() {
    return '<section class="cn-top" aria-label="' + esc(L('Cho đi là còn mãi')) + '"><h2>' + L('Cho đi là còn mãi') + '</h2>' + (Y.view === 'home' && isNew() ? '<p class="cn-lead">' + L('Thứ bạn không dùng nữa, có người đang cần.').split(', ').map(function (x) { return '<span>' + x + '</span>'; }).join(', ') + '</p>' + langLink() : '') + '<div class="cn-two">' +
      '<button class="give" data-cn="give"><i>🎁</i><b>' + L('Tôi muốn cho') + '</b><small>' + L('Đồ dùng, thời gian, kinh nghiệm sống') + '</small></button>' +
      '<button class="need" data-cn="need"><i>🙋</i><b>' + L('Tôi cần') + '</b><small>' + L('Tìm thứ có người đang cho, miễn phí') + '</small></button></div><div id="cnTop">' + topItems() + '</div></section>';
  }
  function newHtml() {
    var st = [['📷', 'Chụp món bạn không dùng nữa', 'Đăng chưa tới một phút, không mất tiền.'], ['💬', 'Người cần nhắn cho bạn', 'Họ kể vì sao cần, bạn chọn người nhận.'], ['🤝', 'Trao tay', 'Món đồ có chủ mới và bắt đầu một hành trình.']];
    return '<section class="cn-how"><h2>' + L('Cho và nhận trong 3 bước') + '</h2><ol>' + st.map(function (x) { return '<li><i>' + x[0] + '</i><span><b>' + L(x[1]) + '</b><small>' + L(x[2]) + '</small></span></li>'; }).join('') + '</ol>' +
      '<p class="cn-safe">' + L('🔒 Số điện thoại của bạn được giấu, chỉ người bạn đồng ý mới thấy.') + '</p>' +
      '<button class="mx-btn cn-wide" data-mx="login">' + L('Tạo tài khoản miễn phí') + '</button><p class="mx-mut mx-small" style="text-align:center">' + L('Xem thì không cần tài khoản.') + '</p></section>';
  }
  async function loadTop() {
    if (topBusy || Date.now() - topAt < 60000) return;
    topBusy = true; if (!topL) topSt = 'load';
    var slow = setTimeout(function () { if (!topL) { topSt = 'slow'; paintTop(); } }, 3500);
    try {
      var get = async function (side, area) { return (await A.get('/give' + (A.token() ? '' : '/open') + '?side=' + side + '&kind=&area=' + encodeURIComponent(area) + '&q=' + at())).items.filter(function (p) { return !p.mine && p.status === 'open'; }).slice(0, 8); };
      var both = await Promise.all([get('give', place()), get('need', place()).catch(function () { return null; })]), near = both[0];
      topL = near.length || !place() ? near : await get('give', ''); needL = both[1];
    } catch (e) { topSt = 'err'; }
    clearTimeout(slow); topAt = topL ? Date.now() : 0; topBusy = false; paintTop();
  }
  document.addEventListener('click', function (e) { if (e.target.closest('[data-cn-retop]')) { topAt = 0; topSt = 'load'; paintTop(); loadTop(); } });
  var hadTk = !!A.token();
  A.on(function () { topAt = 0; if (hadTk !== !!A.token()) { hadTk = !hadTk; topL = needL = null; if (Y.view === 'home') Y.render(); } });
  var _home = Y.V.home;
  Y.V.home = function () {
    var nw = isNew(); document.documentElement.classList.toggle('cn-new', nw);
    setTimeout(function () { if ($('#cnTop')) loadTop(); }, 0); return topHtml() + (nw ? newHtml() : _home());
  };
  var _cn = Y.V.chonhan;
  if (_cn) Y.V.chonhan = function () { setTimeout(loadTop, 0); return topHtml() + _cn(); };
  /* Hai nút nổi chỉ hiện khi khối đầu trang và nút Tạo tài khoản của người mới đều không còn trên màn */
  var watched = [], inView = [];
  function attop() { document.documentElement.classList.toggle('cn-attop', inView.length > 0); }
  var seen = window.IntersectionObserver && new IntersectionObserver(function (es) {
    es.forEach(function (e) { inView = inView.filter(function (x) { return x !== e.target; }); if (e.isIntersecting) inView.push(e.target); });
    attop();
  });
  function watchTop() {
    var els = [].slice.call(document.querySelectorAll('.cn-top .cn-two,.cn-how .cn-wide'));
    if (!seen || els.length === watched.length && els.every(function (el, k) { return el === watched[k]; })) return;
    seen.disconnect(); watched = els; inView = els.slice(0, 1); attop();
    els.forEach(function (el) { seen.observe(el); });
  }
  new MutationObserver(watchTop).observe(document.body, { childList: true, subtree: true });
  document.head.insertAdjacentHTML('beforeend', '<style>html.cn-attop #mxFab{display:none}.cn-part{margin:18px 0 6px;font-size:17px;font-weight:800}.cn-none{margin:12px 0 0;color:var(--mut);font-size:15.5px}' +
    '.cn-more{border:1px solid var(--line);border-radius:14px;padding:0 14px;margin:14px 0}.cn-more[open]{padding-bottom:12px}.cn-more summary{cursor:pointer;padding:13px 0;min-height:44px}.cn-more summary small{display:block;color:var(--mut);font-size:14px;margin:2px 0 0 18px}.cn-still,.cn-got2{background:var(--bg2);border-radius:14px;padding:12px 14px;margin:8px 0 16px}.cn-still p,.cn-got2 p{margin:0 0 8px}.cn-still .mx-btn,.cn-got2 .mx-btn{margin-bottom:0}' +
    '.cn-top{margin:4px 0 18px}.cn-top h2{margin:0 0 10px;text-align:center;font-size:22px;color:#2f7a4a}' +
    '.cn-two{display:grid;grid-template-columns:1fr 1fr;gap:10px}.cn-two button{border:0;border-radius:18px;color:#fff;background:#2f7a4a;padding:14px 10px;min-height:116px;font:inherit;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;text-align:center}.cn-two .need{background:#c2410c}' +
    '.cn-two i{font-style:normal;font-size:30px;line-height:1}.cn-two b{font-size:18px}.cn-two small{font-size:13px;line-height:1.35;color:#fff}html.cn-new[data-ring=h] #main>.sid{display:none}.cn-lead{text-align:center;margin:-6px 0 12px}.cn-lead span{display:inline-block}.cn-strip.cn-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));overflow:visible}.cn-strip.cn-grid .cn-mini{width:auto}.cn-strip.cn-grid .cn-mini img,.cn-strip.cn-grid .cn-mini .cn-ph{height:120px}' +
    '.cn-how{margin:20px 0}.cn-how ol{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:10px}.cn-how li{display:flex;gap:12px;align-items:center;background:var(--bg2);border-radius:14px;padding:12px}.cn-how li i{font-style:normal;font-size:28px}.cn-how li small{display:block;color:var(--mut);font-size:14px;margin-top:2px}' +
    '@media (max-width:359px){.cn-two{gap:8px}.cn-two button{padding:12px 6px}.cn-two b{font-size:16px}}' +
    '.cn-th2{display:flex;align-items:center;justify-content:space-between;margin-top:10px}.cn-strip{display:flex;gap:10px;overflow-x:auto;padding-bottom:4px;scrollbar-width:none}.cn-strip::-webkit-scrollbar{display:none}' +
    '.cn-mini{flex:none;width:128px;border:1px solid var(--line);border-radius:14px;background:var(--bg);color:var(--ink);padding:0 0 8px;font:inherit;text-align:left;cursor:pointer;overflow:hidden}.cn-mini img,.cn-mini .cn-ph{display:flex;align-items:center;justify-content:center;width:100%;height:92px;object-fit:cover;border-radius:0;font-size:34px;background:var(--bg2)}' +
    '.cn-mini b,.cn-mini small{display:block;padding:0 8px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cn-mini b{font-size:14px;margin-top:6px}.cn-mini small{font-size:12px;color:var(--mut)}</style>');
  watchTop(); if (Y.view === 'home' || Y.view === 'chonhan') Y.render();

  X.backTo.cngive = function () { openSide('give', true); };
  X.backTo.cnfind = function () { openFind(true); };
  X.backTo.cnhelp = function () { openSide('give', true, true); };
  X.backTo.cnneed = function () { openSide('need', true); };
  X.backTo.cnpick = openPick;
  X.backTo.cnform = function (x) { var k = x.split('-'); sheet('', { id: 'cnform:' + x, keep: true }); openForm(k[0], k[1]); };
  X.backTo.cnok = X.backTo.cn1 = function (id) { openItem(id, true); };
  X.backTo.cnjr = function (id) { openJourney(id, true); };
  X.backTo.cnlo = function (id) { openBatch(id, true); };
  X.backTo.cnbulk = function () { openBulk(true); };
  X.backTo.cnpass = function (id) { openItem(id, true); };
  X.backTo.cnmine = function () { openMine(true); };
  document.addEventListener('click', function (e) {
    var x = e.target.closest('[data-cho],[data-cn],[data-cn-new],[data-cn-mine],[data-cn-chat],[data-cn-fb],[data-cn-x],[data-cn-sh],[data-cn-jr],[data-cn-bulk],[data-cn-want],[data-cn-far],[data-cn-find],[data-cn-still]'); if (!x) return;
    var d = x.dataset;
    if (d.cnStill) return stillAct(x);
    if (d.cho) return openItem(d.cho);
    if (d.cn) return openSide(d.cn);
    if (d.cnFind !== undefined) return openFind();
    if (d.cnFar) { x.disabled = true; return locate(function () { openItem(d.cnFar, true); }, function () { x.disabled = false; }); }
    if (d.cnJr) return openJourney(d.cnJr);
    if (d.cnBulk !== undefined) return openBulk();
    if (d.cnWant) { drafts['need:item'] = Object.assign({ anon: true }, drafts['need:item'], { title: d.cnWant }); return openForm('need', 'item'); }
    if (d.cnNew) { var k = d.cnNew.split(':'); return openForm(k[0], k[1]); }
    if (d.cnChat) return X.openGroup(d.cnChat);
    if (d.cnFb) return void window.open('https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(shareUrl(SHARE[d.cnFb])), '_blank', 'noopener');
    if (d.cnX) { var s = SHARE[d.cnX]; return void window.open('https://x.com/intent/post?text=' + encodeURIComponent(textOf(s)) + '&url=' + encodeURIComponent(shareUrl(s)), '_blank', 'noopener'); }
    if (d.cnSh) return void shareAny(SHARE[d.cnSh]);
    openMine();
  });
  function link(k, id) { return k === 'hanhtrinh' ? openJourney(id) : k === 'lo' ? openBatch(id) : openItem(id); }
  /* Người mới thấy ngay chỗ đổi ngôn ngữ, viết bằng chính thứ tiếng kia */
  function langLink() { return '<p class="cn-lg" style="justify-content:center">🌐 ' + NGU.pick() + '</p>'; }
  window.CHONHAN = { langLink: langLink, where: where, gio: gio, away: away, at: at, here: here, locate: locate, find: openFind, link: link, L: L, open: openSide, item: openItem, mine: openMine, form: openForm, help: function () { openSide('give', false, true); } };
  /* cho dòng tin (dong-tin.js) */
  window.CHONHAN.split = split; window.CHONHAN.parts = parts; window.CHONHAN.stat = stat; window.CHONHAN.share = shareAny; window.CHONHAN.pass = function (p) { openForm('give', 'item', null, p); };

  /* Link ?cho=, ?hanhtrinh=, ?lo= từ Facebook, Zalo: trang ngoài (index.html) đọc rồi gọi MXH.open(tên, id). Mở thẳng trang Zoyume thì tự đọc. */
  if (window.top === window) {
    ['cho', 'hanhtrinh', 'lo'].forEach(function (k) {
      var id = new URLSearchParams(location.search).get(k);
      if (id && /^[0-9a-f-]{36}$/i.test(id)) setTimeout(function () { link(k, id); }, 300);
    });
  }
})();

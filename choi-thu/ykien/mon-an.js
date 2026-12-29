/* Danh sách món cho mục "Trưa nay / Tối nay ăn gì?" (an-gi.js).
   Mỗi dòng: tên | tiếng Anh | vùng | trời | nguyên liệu | tháng có rau ngon (chỉ tính ở miền Bắc, bỏ trống = quanh năm)
   Vùng: b Bắc, t Trung, g Tây Nguyên, n Nam, x nấu được ở nước ngoài (nguyên liệu có ở chợ châu Á).
   Trời: l lạnh (dưới 20 độ), m mát (20 đến 27), h nóng (trên 27), r hợp ngày mưa.
   Sửa món: thêm, bớt dòng ở đây là đủ, không phải sửa chỗ khác. */
(function () {
  var D = {
    /* món mặn ăn với cơm */
    man: [
      'Thịt kho trứng|Braised pork and eggs|btgnx|lmr|thịt ba chỉ, trứng, nước dừa',
      'Thịt kho tiêu|Peppery braised pork|tgnx|lmr|thịt ba chỉ, tiêu, hành',
      'Thịt rang cháy cạnh|Crispy pan-fried pork|btgnx|lmr|thịt ba chỉ, hành',
      'Thịt luộc chấm mắm|Boiled pork with fish sauce|btgnx|mh|thịt ba chỉ, rau thơm, chanh',
      'Thịt đông|Jellied pork|b|l|chân giò, bì lợn, mộc nhĩ, nấm hương',
      'Giả cầy|Pork trotters in galangal|b|lr|chân giò, riềng, mẻ, mắm tôm',
      'Thịt viên sốt cà chua|Meatballs in tomato sauce|btgnx|lm|thịt băm, cà chua, hành',
      'Chả lá lốt|Pork in lolot leaves|btgn|lmr|thịt băm, lá lốt, hành',
      'Sườn xào chua ngọt|Sweet and sour ribs|btgnx|mh|sườn, cà chua, dứa',
      'Sườn ram mặn|Caramelised salty ribs|tgnx|lmr|sườn, tỏi, tiêu',
      'Đậu phụ sốt cà chua|Tofu in tomato sauce|btgnx|lmh|đậu phụ, cà chua, hành',
      'Đậu phụ nhồi thịt|Stuffed tofu|btgnx|lm|đậu phụ, thịt băm, cà chua',
      'Trứng đúc thịt|Omelette with minced pork|btgnx|lmhr|trứng, thịt băm, hành',
      'Trứng hấp nấm|Steamed eggs with mushrooms|btgnx|lmh|trứng, nấm hương, hành',
      'Gà rang gừng|Ginger chicken|btgnx|lr|gà, gừng, hành',
      'Gà kho sả ớt|Lemongrass chilli chicken|tgnx|lmr|gà, sả, ớt',
      'Gà luộc lá chanh|Poached chicken with lime leaves|btgnx|mh|gà, lá chanh, gừng',
      'Vịt om sấu|Duck braised with dracontomelon|b|mh|vịt, sấu, khoai sọ, sả|5,6,7,8',
      'Vịt kho gừng|Ginger braised duck|tgn|lr|vịt, gừng, hành',
      'Bò xào cần tỏi|Beef with celery and leek|btgnx|lm|thịt bò, cần tây, tỏi tây',
      'Bò xào dưa cải|Beef with pickled mustard|btgnx|mh|thịt bò, dưa cải, tỏi',
      'Bò kho gừng|Ginger braised beef|btgnx|lr|thịt bò, gừng, quế',
      'Cá kho riềng|Fish braised with galangal|b|lr|cá trắm, riềng, thịt ba chỉ',
      'Cá kho tộ|Clay pot caramel fish|nx|lmr|cá basa, nước màu, tiêu, ớt',
      'Cá nục kho cà|Mackerel scad in tomato|t|lmr|cá nục, cà chua, ớt',
      'Cá ngừ kho dứa|Tuna braised with pineapple|tgx|mh|cá ngừ, dứa, ớt',
      'Cá thu sốt cà chua|Mackerel in tomato sauce|btgnx|lmh|cá thu, cà chua, hành',
      'Cá rô phi chiên chấm mắm gừng|Fried tilapia, ginger fish sauce|btgnx|lmr|cá rô phi, gừng, chanh',
      'Cá hấp gừng hành|Steamed fish with ginger|btgnx|mh|cá, gừng, hành',
      'Cá lóc kho tiêu|Peppery snakehead fish|n|lmr|cá lóc, tiêu, nước màu',
      'Cá bống kho nghệ|Goby with turmeric|t|lmr|cá bống, nghệ, ớt',
      'Tôm rang thịt|Shrimp and pork|btgnx|lm|tôm, thịt ba chỉ, hành',
      'Tôm rim mặn ngọt|Caramelised shrimp|tgnx|mh|tôm, tỏi, nước mắm',
      'Mực xào dứa cần|Squid with pineapple and celery|btgnx|mh|mực, dứa, cần tây',
      'Mực nhồi thịt|Stuffed squid|tnx|m|mực, thịt băm, mộc nhĩ',
      'Ruốc và lạc rang|Pork floss and peanuts|btgnx|h|ruốc, lạc',
      'Heo quay kho dưa cải|Roast pork with pickled mustard|nx|lmr|heo quay, dưa cải',
      'Mắm chưng thịt trứng|Steamed fermented fish with pork|n|mr|mắm cá, thịt băm, trứng'
    ],
    canh: [
      'Canh chua cá lóc|Sour snakehead soup|n|mh|cá lóc, me, cà chua, dứa, bạc hà, giá',
      'Canh chua cá|Sour fish soup|btgx|mh|cá, me, cà chua, dứa, thì là',
      'Canh cua rau đay mồng tơi|Crab soup with jute leaves|b|h|cua đồng, rau đay, mồng tơi, mướp|4,5,6,7,8,9',
      'Canh rau ngót thịt băm|Katuk leaf soup with pork|btgn|mh|rau ngót, thịt băm',
      'Canh bí xanh tôm|Winter melon soup with shrimp|btgnx|mh|bí xanh, tôm',
      'Canh bí đỏ thịt băm|Pumpkin soup with pork|btgnx|lmr|bí đỏ, thịt băm, hành',
      'Canh khoai sọ sườn|Taro and rib soup|b|l|khoai sọ, sườn, rau rút|9,10,11,12,1,2',
      'Canh sườn khoai tây cà rốt|Rib, potato and carrot soup|btgnx|lmr|sườn, khoai tây, cà rốt',
      'Canh cải xanh cá rô|Mustard greens with perch|b|lm|cải xanh, cá rô, gừng|10,11,12,1,2,3',
      'Canh cải nấu gừng|Mustard greens with ginger|btgnx|lr|cải xanh, gừng, thịt băm',
      'Canh cải cúc thịt băm|Chrysanthemum greens soup|btgnx|lr|cải cúc, thịt băm|10,11,12,1,2,3',
      'Canh bắp cải cuốn thịt|Cabbage roll soup|btgnx|l|bắp cải, thịt băm, hành|11,12,1,2,3',
      'Canh dưa chua nấu sườn|Pickled mustard and rib soup|btgnx|lmr|dưa cải, sườn, cà chua',
      'Canh trứng cà chua|Tomato egg soup|btgnx|lmhr|trứng, cà chua, hành',
      'Canh đậu phụ hẹ|Tofu and chive soup|tgnx|lmr|đậu phụ, hẹ, thịt băm',
      'Canh mướp nấu tôm|Loofah and shrimp soup|btgnx|h|mướp, tôm, mồng tơi|5,6,7,8,9',
      'Canh ngao nấu chua|Sour clam soup|btx|mh|ngao, cà chua, dứa, thì là',
      'Canh bầu nấu tôm|Bottle gourd soup|tgnx|h|bầu, tôm, hành',
      'Canh khổ qua dồn thịt|Stuffed bitter melon soup|tgnx|h|khổ qua, thịt băm, mộc nhĩ',
      'Canh rong biển thịt bò|Seaweed and beef soup|btgnx|lm|rong biển, thịt bò, tỏi',
      'Canh mít non nấu tôm|Young jackfruit soup|tg|m|mít non, tôm, lá lốt',
      'Canh lá giang nấu gà|Chicken with sour leaves|n|mr|gà, lá giang, ớt',
      'Canh khoai mỡ|Purple yam soup|nx|mr|khoai mỡ, tôm, ngò gai',
      'Canh măng nấu sườn|Bamboo shoot and rib soup|btgnx|lr|măng, sườn, hành',
      'Canh rau tập tàng|Mixed garden greens soup|tgn|mh|rau dền, rau ngót, mồng tơi, tôm'
    ],
    rau: [
      'Rau muống xào tỏi|Stir-fried morning glory|btgnx|mh|rau muống, tỏi|4,5,6,7,8,9,10',
      'Rau muống luộc|Boiled morning glory|btgnx|h|rau muống, chanh|4,5,6,7,8,9,10',
      'Cải ngồng xào tỏi|Garlic choy sum|btgnx|lm|cải ngồng, tỏi|10,11,12,1,2,3',
      'Su hào xào trứng|Kohlrabi with egg|bx|lm|su hào, trứng|10,11,12,1,2,3',
      'Bắp cải luộc chấm trứng|Boiled cabbage, egg dip|btgnx|lm|bắp cải, trứng|11,12,1,2,3,4',
      'Súp lơ xào thịt|Cauliflower with pork|btgnx|lm|súp lơ, thịt ba chỉ, cà rốt|11,12,1,2,3',
      'Ngọn su su xào tỏi|Chayote shoots with garlic|btgn|lm|ngọn su su, tỏi',
      'Su su cà rốt luộc|Boiled chayote and carrot|btgnx|lmh|su su, cà rốt',
      'Bí ngòi xào tỏi|Garlic courgette|bgnx|mh|bí ngòi, tỏi',
      'Đậu que xào thịt bò|Green beans with beef|btgnx|lmh|đậu que, thịt bò, tỏi',
      'Đậu bắp luộc|Boiled okra|tgnx|h|đậu bắp',
      'Rau lang luộc|Boiled sweet potato leaves|btgnx|h|rau lang|4,5,6,7,8,9,10',
      'Rau dền luộc|Boiled amaranth|btgnx|h|rau dền|4,5,6,7,8,9',
      'Giá xào hẹ|Bean sprouts with chives|tgnx|mh|giá, hẹ, đậu phụ',
      'Mướp xào giá|Loofah with bean sprouts|btgnx|h|mướp, giá, tỏi|5,6,7,8,9',
      'Cà tím nướng mỡ hành|Grilled aubergine, scallion oil|tgnx|mr|cà tím, hành',
      'Cà pháo và rau sống|Pickled aubergine and herbs|bt|h|cà pháo, rau sống',
      'Dưa chuột cà chua trộn|Cucumber tomato salad|btgnx|h|dưa chuột, cà chua, chanh',
      'Khoai tây xào|Stir-fried potatoes|btgnx|lr|khoai tây, tỏi, cà chua',
      'Nấm xào rau cải|Mushrooms with greens|btgnx|lmr|nấm, cải thìa, tỏi',
      'Rau củ luộc kho quẹt|Boiled vegetables, caramel dip|nx|mr|đậu bắp, cà rốt, su su, tôm khô, tóp mỡ',
      'Gỏi đu đủ|Green papaya salad|tgnx|h|đu đủ xanh, cà rốt, lạc, tôm khô'
    ],
    /* một món là đủ bữa, nấu ở nhà */
    to: [
      'Lẩu gà lá é|Chicken hotpot with lemon basil|tg|lr|gà, lá é, nấm, bún, ớt',
      'Lẩu riêu cua bắp bò|Crab and beef hotpot|b|lr|cua đồng, bắp bò, đậu phụ, cà chua, bún',
      'Lẩu nấm gà|Chicken mushroom hotpot|btgnx|lr|gà, nấm, rau cải, mì',
      'Lẩu mắm|Fermented fish hotpot|n|mr|mắm cá, cà tím, tôm, mực, rau, bún',
      'Lẩu Thái hải sản|Thai seafood hotpot|btgnx|lmr|tôm, mực, nấm, sả, rau muống, mì',
      'Cháo gà|Chicken congee|btgnx|lr|gà, gạo, hành, tía tô',
      'Cháo cá|Fish congee|btgnx|lr|cá, gạo, thì là, gừng',
      'Cháo sườn|Rib congee|btgnx|l|sườn, gạo, hành',
      'Cháo đậu xanh cà muối|Mung bean congee|bt|h|đậu xanh, gạo, cà pháo',
      'Bún riêu cua|Crab and tomato noodles|btgn|mr|cua đồng, cà chua, đậu phụ, bún, rau sống',
      'Bún chả nhà làm|Grilled pork with noodles|bx|mh|thịt ba chỉ, thịt băm, bún, đu đủ xanh, rau sống',
      'Bún đậu nhà làm|Noodles and fried tofu|b|h|bún, đậu phụ, thịt chân giò, rau thơm, chanh',
      'Bún thịt xào|Noodles with stir-fried pork|tgnx|h|bún, thịt nạc, sả, giá, rau thơm, lạc',
      'Bún bò Huế|Hue spicy beef noodles|tgnx|lr|bắp bò, chân giò, sả, mắm ruốc, bún',
      'Mì Quảng|Quang noodles|tgx|lmh|mì Quảng, tôm, thịt ba chỉ, trứng cút, lạc, rau sống',
      'Bún cá|Fish noodle soup|btgn|mr|cá, bún, cà chua, thì là',
      'Miến gà|Chicken glass noodles|btgnx|lr|gà, miến, măng khô, hành',
      'Phở gà nhà nấu|Home-made chicken pho|btgnx|lmr|gà, bánh phở, gừng, hành',
      'Hủ tiếu nhà nấu|Home-made hu tieu|nx|mr|hủ tiếu, xương heo, tôm, thịt băm, giá, hẹ',
      'Bò kho bánh mì|Beef stew with bread|btgnx|lr|thịt bò, cà rốt, sả, quế, bánh mì',
      'Cà ri gà|Chicken curry|tgnx|lr|gà, khoai lang, nước cốt dừa, sả, bánh mì',
      'Bánh xèo|Sizzling pancakes|tgnx|lmr|bột bánh xèo, tôm, thịt ba chỉ, giá, rau sống',
      'Gỏi cuốn tôm thịt|Fresh spring rolls|btgnx|h|bánh tráng, tôm, thịt ba chỉ, bún, rau sống',
      'Nem rán và bún|Fried spring rolls and noodles|btgnx|lm|thịt băm, miến, mộc nhĩ, bánh đa nem, bún, rau sống',
      'Bò nhúng giấm cuốn bánh tráng|Beef in vinegar broth, rolls|tgnx|mh|thịt bò, giấm, bánh tráng, rau sống, dứa',
      'Cá cuốn bánh tráng|Fish rice paper rolls|btgnx|h|cá, bánh tráng, rau sống, bún, dứa',
      'Cơm rang dưa bò|Fried rice, beef and pickles|btgnx|lm|cơm nguội, thịt bò, dưa cải, trứng',
      'Cơm gà xé|Shredded chicken rice|tgnx|mh|gà, gạo, nghệ, rau răm, hành tây',
      'Mì xào bò rau cải|Stir-fried noodles with beef|btgnx|lm|mì, thịt bò, cải ngọt, tỏi',
      'Cơm hến|Clam rice|t|mh|hến, cơm nguội, rau sống, lạc, ớt',
      'Bánh đa cua|Crab noodles from Hai Phong|b|lmr|bánh đa đỏ, cua đồng, chả lá lốt, rau muống',
      'Bánh canh cá lóc|Thick noodles with snakehead|tn|mr|bánh canh, cá lóc, hành, tiêu'
    ],
    /* ăn quán, cho bạn bè và đồng nghiệp */
    quan: [
      'Phở bò|Beef pho|btgnx|lmr|bánh phở, thịt bò',
      'Phở gà|Chicken pho|btgnx|lmr|bánh phở, gà',
      'Phở cuốn|Fresh pho rolls|b|mh|bánh phở, thịt bò, rau sống',
      'Bún chả|Grilled pork and noodles|bx|mh|bún, thịt ba chỉ, rau sống',
      'Bún đậu mắm tôm|Noodles, tofu, shrimp paste|btgnx|mh|bún, đậu phụ, mắm tôm, thịt chân giò',
      'Bún riêu|Crab noodle soup|btgnx|lmr|bún, cua đồng, cà chua',
      'Bún bò Huế|Hue spicy beef noodles|btgnx|lmr|bún, bắp bò, chân giò, sả',
      'Bún thịt nướng|Grilled pork vermicelli|tgnx|h|bún, thịt nướng, rau sống, lạc',
      'Bún mắm|Fermented fish noodle soup|n|mr|bún, mắm cá, tôm, mực',
      'Bún chả cá|Fish cake noodle soup|tg|lmhr|bún, chả cá, cà chua',
      'Bún cá|Fish noodle soup|btn|lmr|bún, cá, thì là',
      'Mì Quảng|Quang noodles|tgn|lmh|mì Quảng, tôm, thịt, lạc',
      'Cao lầu|Cao lau noodles|t|lmh|mì, thịt xá xíu, rau sống',
      'Hủ tiếu Nam Vang|Phnom Penh noodles|gnx|lmhr|hủ tiếu, tôm, thịt băm',
      'Cơm tấm sườn bì|Broken rice with ribs|tgnx|lmhr|gạo tấm, sườn, bì, trứng',
      'Cơm gà|Chicken rice|btgnx|lmh|gà, gạo',
      'Cơm văn phòng tự chọn|Mixed rice canteen|btgnx|lmhr|cơm',
      'Cơm niêu|Clay pot rice|btgnx|lmr|gạo, thịt, cá, rau',
      'Cơm chay|Vegetarian rice|btgnx|lmh|đậu phụ, nấm, rau',
      'Bánh mì kẹp|Banh mi|btgnx|lmh|bánh mì, chả, dưa chuột',
      'Bánh xèo|Sizzling pancakes|tgnx|lmr|tôm, thịt, giá, rau sống',
      'Bánh cuốn|Steamed rice rolls|btgnx|lmr|bánh cuốn, thịt băm, mộc nhĩ',
      'Bánh canh cua|Crab thick noodles|gnx|lmr|bánh canh, cua, tôm',
      'Nem nướng cuốn|Grilled pork rolls|tgn|mh|nem nướng, bánh tráng, rau sống',
      'Bò né|Sizzling beef steak and eggs|tgnx|lmr|thịt bò, trứng, bánh mì',
      'Miến lươn|Eel glass noodles|b|lr|miến, lươn',
      'Lẩu riêu cua|Crab hotpot|btgn|lr|cua đồng, thịt bò, đậu phụ',
      'Lẩu Thái|Thai hotpot|btgnx|lmr|tôm, mực, nấm',
      'Lẩu bò|Beef hotpot|btgnx|lr|thịt bò, nấm, rau',
      'Lẩu gà lá é|Chicken hotpot with lemon basil|tgn|lr|gà, lá é, nấm',
      'Đồ nướng|Barbecue|btgnx|lmr|thịt bò, thịt ba chỉ, rau',
      'Gỏi cuốn|Fresh spring rolls|btgnx|h|tôm, thịt, rau sống',
      'Hải sản bình dân|Casual seafood|btnx|mh|tôm, ngao, ốc, mực',
      'Ốc các món|Snails and shellfish|btgn|lmr|ốc',
      'Mì cay|Spicy noodles|btgnx|lr|mì, thịt bò, ớt, kim chi',
      'Sushi, cơm cuộn|Sushi rolls|btgnx|mh|cá, rong biển, gạo',
      'Pizza, mì Ý|Pizza and pasta|btgnx|lmhr|phô mai, thịt, cà chua',
      'Xôi mặn|Savoury sticky rice|btgnx|l|xôi, chả, ruốc, trứng'
    ]
  };
  function parse(s, k) {
    var a = s.split('|');
    return { x: a[0], en: a[1], r: a[2], w: a[3], i: a[4].split(', '), mo: a[5] ? a[5].split(',').map(Number) : null, k: k };
  }
  var out = {};
  Object.keys(D).forEach(function (k) { out[k] = D[k].map(function (s) { return parse(s, k); }); });

  /* 34 tỉnh, thành (từ 1/7/2025) và vài nơi đông người Việt: tên | vĩ độ | kinh độ | vùng */
  out.places = ('Hà Nội|21.0|105.8|b;Hải Phòng|20.9|106.7|b;Quảng Ninh|21.0|107.1|b;Bắc Ninh|21.2|106.1|b;Hưng Yên|20.7|106.1|b;Ninh Bình|20.3|106.0|b;Phú Thọ|21.3|105.4|b;Thái Nguyên|21.6|105.8|b;' +
    'Tuyên Quang|21.8|105.2|b;Lào Cai|21.7|104.9|b;Cao Bằng|22.7|106.3|b;Lạng Sơn|21.9|106.8|b;Lai Châu|22.4|103.5|b;Điện Biên|21.4|103.0|b;Sơn La|21.3|103.9|b;' +
    'Thanh Hóa|19.8|105.8|b;Nghệ An|18.7|105.7|t;Hà Tĩnh|18.3|105.9|t;Quảng Trị|17.5|106.6|t;Huế|16.5|107.6|t;Đà Nẵng|16.1|108.2|t;Quảng Ngãi|15.1|108.8|t;Khánh Hòa|12.2|109.2|t;' +
    'Gia Lai|14.0|108.0|g;Đắk Lắk|12.7|108.0|g;Lâm Đồng|11.9|108.4|g;' +
    'TP. Hồ Chí Minh|10.8|106.7|n;Đồng Nai|11.0|106.8|n;Tây Ninh|11.3|106.1|n;Đồng Tháp|10.4|106.3|n;Vĩnh Long|10.2|106.0|n;Cần Thơ|10.0|105.8|n;An Giang|10.0|105.1|n;Cà Mau|9.2|105.2|n;' +
    'Tokyo|35.7|139.7|x;Osaka|34.7|135.5|x;Seoul|37.6|127.0|x;Đài Bắc|25.0|121.5|x;Singapore|1.3|103.8|x;Sydney|-33.9|151.2|x;Melbourne|-37.8|145.0|x;Berlin|52.5|13.4|x;Praha|50.1|14.4|x;Warsaw|52.2|21.0|x;Paris|48.9|2.4|x;London|51.5|-0.1|x;Moscow|55.8|37.6|x;' +
    'California (Little Saigon)|33.7|-118.0|x;Houston|29.8|-95.4|x;Washington DC|38.9|-77.0|x;Toronto|43.7|-79.4|x').split(';').map(function (s) {
    var a = s.split('|'); return { n: a[0], la: +a[1], lo: +a[2], r: a[3] };
  });
  window.MONAN = out;
})();

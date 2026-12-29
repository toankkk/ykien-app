/* Nơi ở trên toàn thế giới: chọn nước trước, rồi chọn thành phố. Dùng cho form cho nhận, lọc tin và "Ăn gì hôm nay".
   Tỉnh, thành Việt Nam và vài thành phố đông người Việt nằm sẵn trong mon-an.js; tệp này thêm các thành phố khác vào cùng danh sách (MONAN.places).
   Tên lưu lên máy chủ luôn là một thứ ("Nairobi, Kenya"), dù người đăng dùng tiếng Việt hay tiếng Anh, để hai bên tìm thấy nhau.
   Nước nào chưa có thành phố của bạn thì chọn "Nơi khác" ở cuối, máy lưu tên nước ("Kenya"). */
(function () {
  var M = window.MONAN, NG = window.NGU;
  /* Mã nước: thành phố|vĩ độ|kinh độ */
  var T = 'US:New York|40.7|-74.0;Los Angeles|34.1|-118.2;Chicago|41.9|-87.6;Phoenix|33.4|-112.1;Philadelphia|40.0|-75.2;San Antonio|29.4|-98.5;San Diego|32.7|-117.2;Dallas|32.8|-96.8;Austin|30.3|-97.7;San Jose|37.3|-121.9;San Francisco|37.8|-122.4;Seattle|47.6|-122.3;Portland|45.5|-122.7;Denver|39.7|-105.0;Boston|42.4|-71.1;Atlanta|33.7|-84.4;Miami|25.8|-80.2;Orlando|28.5|-81.4;Tampa|27.9|-82.5;Charlotte|35.2|-80.8;Nashville|36.2|-86.8;Detroit|42.3|-83.0;Minneapolis|45.0|-93.3;St. Louis|38.6|-90.2;Kansas City|39.1|-94.6;New Orleans|30.0|-90.1;Las Vegas|36.2|-115.1;Salt Lake City|40.8|-111.9;Honolulu|21.3|-157.9;Anchorage|61.2|-149.9' +
    '/CA:Vancouver|49.3|-123.1;Montreal|45.5|-73.6;Calgary|51.0|-114.1;Edmonton|53.5|-113.5;Ottawa|45.4|-75.7;Winnipeg|49.9|-97.1;Halifax|44.6|-63.6/MX:Mexico City|19.4|-99.1;Guadalajara|20.7|-103.3;Monterrey|25.7|-100.3;Tijuana|32.5|-117.0;Mérida|21.0|-89.6' +
    '/GB:Birmingham|52.5|-1.9;Manchester|53.5|-2.2;Leeds|53.8|-1.5;Liverpool|53.4|-3.0;Bristol|51.5|-2.6;Edinburgh|55.9|-3.2;Glasgow|55.9|-4.3;Cardiff|51.5|-3.2;Belfast|54.6|-5.9/IE:Dublin|53.3|-6.3;Cork|51.9|-8.5' +
    '/AU:Brisbane|-27.5|153.0;Perth|-32.0|115.9;Adelaide|-34.9|138.6;Canberra|-35.3|149.1;Hobart|-42.9|147.3;Darwin|-12.5|130.8/NZ:Auckland|-36.8|174.8;Wellington|-41.3|174.8;Christchurch|-43.5|172.6' +
    '/FR:Lyon|45.8|4.8;Marseille|43.3|5.4;Toulouse|43.6|1.4;Bordeaux|44.8|-0.6;Lille|50.6|3.1;Nice|43.7|7.3/DE:Hamburg|53.6|10.0;Munich|48.1|11.6;Cologne|50.9|7.0;Frankfurt|50.1|8.7;Stuttgart|48.8|9.2;Leipzig|51.3|12.4;Dresden|51.1|13.7' +
    '/ES:Madrid|40.4|-3.7;Barcelona|41.4|2.2;Valencia|39.5|-0.4;Seville|37.4|-6.0/PT:Lisbon|38.7|-9.1;Porto|41.1|-8.6/IT:Rome|41.9|12.5;Milan|45.5|9.2;Naples|40.9|14.3;Turin|45.1|7.7;Palermo|38.1|13.4' +
    '/NL:Amsterdam|52.4|4.9;Rotterdam|51.9|4.5;The Hague|52.1|4.3/BE:Brussels|50.9|4.4;Antwerp|51.2|4.4/CH:Zurich|47.4|8.5;Geneva|46.2|6.1/AT:Vienna|48.2|16.4;Graz|47.1|15.4/SE:Stockholm|59.3|18.1;Gothenburg|57.7|12.0;Malmö|55.6|13.0/NO:Oslo|59.9|10.8;Bergen|60.4|5.3/DK:Copenhagen|55.7|12.6;Aarhus|56.2|10.2/FI:Helsinki|60.2|24.9;Tampere|61.5|23.8/IS:Reykjavik|64.1|-21.9' +
    '/PL:Kraków|50.1|19.9;Gdańsk|54.4|18.6;Wrocław|51.1|17.0;Poznań|52.4|16.9/CZ:Brno|49.2|16.6;Ostrava|49.8|18.3/SK:Bratislava|48.1|17.1/HU:Budapest|47.5|19.0/RO:Bucharest|44.4|26.1;Cluj-Napoca|46.8|23.6/BG:Sofia|42.7|23.3/GR:Athens|38.0|23.7;Thessaloniki|40.6|22.9/RS:Belgrade|44.8|20.5/HR:Zagreb|45.8|16.0/UA:Kyiv|50.5|30.5;Lviv|49.8|24.0;Odesa|46.5|30.7/RU:Saint Petersburg|59.9|30.3;Novosibirsk|55.0|82.9;Yekaterinburg|56.8|60.6;Vladivostok|43.1|131.9/LT:Vilnius|54.7|25.3/LV:Riga|56.9|24.1/EE:Tallinn|59.4|24.8' +
    '/TR:Istanbul|41.0|29.0;Ankara|39.9|32.9;Izmir|38.4|27.1/IL:Tel Aviv|32.1|34.8;Jerusalem|31.8|35.2/AE:Dubai|25.2|55.3;Abu Dhabi|24.5|54.4/SA:Riyadh|24.7|46.7;Jeddah|21.5|39.2/QA:Doha|25.3|51.5/KW:Kuwait City|29.4|48.0/JO:Amman|31.9|35.9/LB:Beirut|33.9|35.5/IQ:Baghdad|33.3|44.4/IR:Tehran|35.7|51.4/GE:Tbilisi|41.7|44.8/AZ:Baku|40.4|49.9/KZ:Almaty|43.2|76.9;Astana|51.2|71.4/UZ:Tashkent|41.3|69.3' +
    '/IN:Mumbai|19.1|72.9;Delhi|28.6|77.2;Bengaluru|13.0|77.6;Hyderabad|17.4|78.5;Chennai|13.1|80.3;Kolkata|22.6|88.4;Pune|18.5|73.9;Ahmedabad|23.0|72.6;Jaipur|26.9|75.8;Lucknow|26.8|80.9;Kochi|10.0|76.3/PK:Karachi|24.9|67.0;Lahore|31.5|74.3;Islamabad|33.7|73.0/BD:Dhaka|23.8|90.4;Chittagong|22.4|91.8/LK:Colombo|6.9|79.9/NP:Kathmandu|27.7|85.3' +
    '/PH:Manila|14.6|121.0;Quezon City|14.7|121.0;Cebu|10.3|123.9;Davao|7.1|125.6;Iloilo|10.7|122.6;Baguio|16.4|120.6;Cagayan de Oro|8.5|124.6;Zamboanga|6.9|122.1/ID:Jakarta|-6.2|106.8;Surabaya|-7.3|112.7;Bandung|-6.9|107.6;Medan|3.6|98.7;Yogyakarta|-7.8|110.4;Denpasar|-8.7|115.2;Makassar|-5.1|119.4/MY:Kuala Lumpur|3.1|101.7;Penang|5.4|100.3;Johor Bahru|1.5|103.8;Kota Kinabalu|6.0|116.1;Kuching|1.6|110.3' +
    '/TH:Bangkok|13.8|100.5;Chiang Mai|18.8|99.0;Phuket|7.9|98.4;Udon Thani|17.4|102.8;Khon Kaen|16.4|102.8/LA:Vientiane|18.0|102.6;Luang Prabang|19.9|102.1;Pakse|15.1|105.8/KH:Phnom Penh|11.6|104.9;Siem Reap|13.4|103.9/MM:Yangon|16.8|96.2;Mandalay|22.0|96.1/BN:Bandar Seri Begawan|4.9|114.9' +
    '/JP:Nagoya|35.2|136.9;Fukuoka|33.6|130.4;Sapporo|43.1|141.4;Kobe|34.7|135.2;Kyoto|35.0|135.8;Hiroshima|34.4|132.5;Sendai|38.3|140.9/KR:Busan|35.2|129.1;Incheon|37.5|126.7;Daegu|35.9|128.6;Daejeon|36.4|127.4;Gwangju|35.2|126.9/CN:Beijing|39.9|116.4;Shanghai|31.2|121.5;Guangzhou|23.1|113.3;Shenzhen|22.5|114.1;Chengdu|30.7|104.1;Wuhan|30.6|114.3;Nanning|22.8|108.4;Kunming|25.0|102.7/HK:Hong Kong|22.3|114.2/MO:Macau|22.2|113.5/TW:Kaohsiung|22.6|120.3;Taichung|24.1|120.7;Tainan|23.0|120.2/MN:Ulaanbaatar|47.9|106.9' +
    '/BR:São Paulo|-23.6|-46.6;Rio de Janeiro|-22.9|-43.2;Brasília|-15.8|-47.9;Salvador|-13.0|-38.5;Fortaleza|-3.7|-38.5;Belo Horizonte|-19.9|-43.9;Curitiba|-25.4|-49.3;Recife|-8.1|-34.9;Porto Alegre|-30.0|-51.2;Manaus|-3.1|-60.0/AR:Buenos Aires|-34.6|-58.4;Córdoba|-31.4|-64.2;Rosario|-32.9|-60.7/CL:Santiago|-33.4|-70.7;Valparaíso|-33.0|-71.6/CO:Bogotá|4.7|-74.1;Medellín|6.2|-75.6;Cali|3.4|-76.5/PE:Lima|-12.0|-77.0;Arequipa|-16.4|-71.5/EC:Quito|-0.2|-78.5;Guayaquil|-2.2|-79.9/VE:Caracas|10.5|-66.9/BO:La Paz|-16.5|-68.1;Santa Cruz|-17.8|-63.2/UY:Montevideo|-34.9|-56.2/PY:Asunción|-25.3|-57.6' +
    '/CR:San José|9.9|-84.1/PA:Panama City|9.0|-79.5/GT:Guatemala City|14.6|-90.5/CU:Havana|23.1|-82.4/DO:Santo Domingo|18.5|-69.9/JM:Kingston|18.0|-76.8/PR:San Juan|18.5|-66.1' +
    '/ZA:Johannesburg|-26.2|28.0;Cape Town|-33.9|18.4;Durban|-29.9|31.0;Pretoria|-25.7|28.2/NG:Lagos|6.5|3.4;Abuja|9.1|7.4;Kano|12.0|8.5;Port Harcourt|4.8|7.0/KE:Nairobi|-1.3|36.8;Mombasa|-4.0|39.7;Kisumu|-0.1|34.8/GH:Accra|5.6|-0.2;Kumasi|6.7|-1.6/EG:Cairo|30.0|31.2;Alexandria|31.2|29.9/MA:Casablanca|33.6|-7.6;Rabat|34.0|-6.8;Marrakesh|31.6|-8.0/DZ:Algiers|36.8|3.1/TN:Tunis|36.8|10.2/ET:Addis Ababa|9.0|38.7/TZ:Dar es Salaam|-6.8|39.3;Arusha|-3.4|36.7/UG:Kampala|0.3|32.6/RW:Kigali|-1.9|30.1/ZM:Lusaka|-15.4|28.3/ZW:Harare|-17.8|31.0/MZ:Maputo|-26.0|32.6/AO:Luanda|-8.8|13.2/CM:Douala|4.1|9.7;Yaoundé|3.9|11.5/CI:Abidjan|5.3|-4.0/SN:Dakar|14.7|-17.5/CD:Kinshasa|-4.3|15.3/FJ:Suva|-18.1|178.4';
  var ALL = 'AF AL DZ AD AO AG AR AM AU AT AZ BS BH BD BB BY BE BZ BJ BT BO BA BW BR BN BG BF BI KH CM CA CV CF TD CL CN CO KM CG CD CR CI HR CU CY CZ DK DJ DM DO EC EG SV GQ ER EE SZ ET FJ FI FR GA GM GE DE GH GR GD GT GN GW GY HT HN HK HU IS IN ID IR IQ IE IL IT JM JP JO KZ KE KI KW KG LA LV LB LS LR LY LI LT LU MO MG MW MY MV ML MT MH MR MU MX FM MD MC MN ME MA MZ MM NA NR NP NL NZ NI NE NG KP MK NO OM PK PW PS PA PG PY PE PH PL PT PR QA RO RU RW KN LC VC WS SM ST SA SN RS SC SL SG SK SI SB SO ZA KR SS ES LK SD SR SE CH SY TW TJ TZ TH TL TG TO TT TN TR TM TV UG UA AE GB US UY UZ VU VA VE VN YE ZM ZW'.split(' ');
  /* Thành phố ngoài Việt Nam có sẵn trong mon-an.js, giữ tên cũ vì đã có tin đăng theo tên đó */
  var OLD = { Tokyo: 'JP', Osaka: 'JP', Seoul: 'KR', 'Đài Bắc': 'TW', Singapore: 'SG', Sydney: 'AU', Melbourne: 'AU', Berlin: 'DE', Praha: 'CZ', Warsaw: 'PL', Paris: 'FR', London: 'GB', Moscow: 'RU', 'California (Little Saigon)': 'US', Houston: 'US', 'Washington DC': 'US', Toronto: 'CA' };
  var EXO = { 'Đài Bắc': 'Taipei', Praha: 'Prague' };
  function names(l) { try { var d = new Intl.DisplayNames([l], { type: 'region' }); return function (c) { return d.of(c) || c; }; } catch (e) { return function (c) { return c; }; } }
  var en = names('en'), my = names(NG.loc), BY = {}, NAT = {};
  M.places.forEach(function (p) { p.c = p.r === 'x' ? OLD[p.n] || '' : 'VN'; p.s = p.n; });
  T.split('/').forEach(function (g) {
    var c = g.slice(0, 2); g.slice(3).split(';').forEach(function (s) { var a = s.split('|'), city = a[0] === en(c); M.places.push({ n: city || c === 'HK' || c === 'MO' ? a[0] : a[0] + ', ' + en(c), s: a[0], la: +a[1], lo: +a[2], r: 'x', c: c }); });
  });
  M.places.forEach(function (p) { (BY[p.c] = BY[p.c] || []).push(p); });
  ALL.forEach(function (c) { NAT[en(c)] = c; });
  var LIST = ALL.slice().sort(function (a, b) { return my(a).localeCompare(my(b), NG.loc); });
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function L(v, e) { return NG.get() === 'en' ? NG.x(e) : v; }
  function find(n) { return M.places.filter(function (p) { return p.n === n; })[0]; }
  function of(n) { var p = find(n); return p ? p.c : NAT[n] || ''; }
  /* Đoán nước đang ở theo múi giờ của máy, rồi tới vùng trong ngôn ngữ máy */
  function guess() {
    var z = ''; try { z = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
    if (/Ho_Chi_Minh|Saigon/.test(z)) return 'VN';
    var t = z.split('/').pop().replace(/_/g, ' '), p = t && BY && M.places.filter(function (x) { return x.r === 'x' && x.s === t; })[0];
    if (p) return p.c;
    var m = /-([A-Z]{2})\b/.exec(navigator.language || ''); return m && ALL.indexOf(m[1]) >= 0 ? m[1] : NG.get() === 'vi' ? 'VN' : '';
  }
  /* Các lựa chọn của ô thành phố. Giá trị lạ (tin cũ) vẫn giữ để sửa tin không mất nơi ở. */
  function cities(c, sel, first) {
    var h = '<option value="">' + esc(first) + '</option>', seen = !sel;
    (BY[c] || []).forEach(function (p) { if (p.n === sel) seen = true; h += '<option value="' + esc(p.n) + '"' + (p.n === sel ? ' selected' : '') + '>' + esc(NG.get() === 'en' && EXO[p.s] || p.s) + '</option>'; });
    if (c && c !== 'VN') { var n = en(c); if (n === sel) seen = true; if (!(BY[c] || []).some(function (p) { return p.n === n; })) h += '<option value="' + esc(n) + '"' + (n === sel ? ' selected' : '') + '>' + esc(BY[c] ? L('Nơi khác ở ', 'Elsewhere in ') + my(c) : L('Ở ', 'In ') + my(c)) + '</option>'; }
    return seen ? h : h + '<option value="' + esc(sel) + '" selected>' + esc(sel) + '</option>';
  }
  function nats(c) { return '<option value="">' + L('Chọn nước', 'Choose a country') + '</option>' + LIST.map(function (k) { return '<option value="' + k + '"' + (k === c ? ' selected' : '') + '>' + esc(my(k)) + '</option>'; }).join(''); }
  /* Hai ô liền nhau: nước, thành phố. attr: thuộc tính của ô thành phố (name="area", id=...) */
  function field(attr, sel, first) {
    var c = of(sel) || guess();
    return '<span class="no-w"><select class="no-c" aria-label="' + L('Nước', 'Country') + '">' + nats(c) + '</select><select class="no-t" ' + attr + ' data-first="' + esc(first) + '">' + cities(c, sel, first) + '</select></span>';
  }
  /* Đặt nơi ở vào ô có sẵn (lúc lấy vị trí): đổi cả nước lẫn thành phố */
  function put(t, n) { var c = t.parentNode.querySelector('.no-c'), k = of(n); if (c) { c.value = k; t.innerHTML = cities(k, n, t.dataset.first); } else t.value = n; }
  document.addEventListener('change', function (e) {
    var c = e.target; if (!c.classList || !c.classList.contains('no-c')) return;
    e.stopPropagation(); var t = c.parentNode.querySelector('.no-t'); t.innerHTML = cities(c.value, '', t.dataset.first); t.dispatchEvent(new Event('change', { bubbles: true }));
  }, true);
  /* Nơi gần nhất. Ngoài Việt Nam mà thành phố gần nhất cách hơn 120 km thì chỉ ghi tên nước. */
  function near(la, lo) {
    var best = null, bd = 1e9, r = Math.PI / 180;
    M.places.forEach(function (p) { var h = Math.pow(Math.sin((p.la - la) * r / 2), 2) + Math.cos(la * r) * Math.cos(p.la * r) * Math.pow(Math.sin((p.lo - lo) * r / 2), 2), d = 12742 * Math.asin(Math.sqrt(h)); if (d < bd) { bd = d; best = p; } });
    return best.r === 'x' && bd > 120 ? en(best.c) : best.n;
  }
  /* Nhóm theo nước cho danh sách của "Ăn gì hôm nay" */
  function groups(sel) {
    return LIST.filter(function (c) { return c !== 'VN' && BY[c]; }).map(function (c) { return '<optgroup label="' + esc(my(c)) + '">' + BY[c].map(function (p) { return '<option value="' + esc(p.n) + '"' + (p.n === sel ? ' selected' : '') + '>' + esc(NG.get() === 'en' && EXO[p.s] || p.s) + '</option>'; }).join('') + '</optgroup>'; }).join('');
  }
  window.NOIO = { field: field, put: put, near: near, groups: groups, has: function (n) { return !!n && !!of(n); }, label: function (n) { return NG.get() === 'en' && EXO[n] || n; } };
  var st = document.createElement('style'); st.textContent = '.no-w{display:grid;grid-template-columns:minmax(0,2fr) minmax(0,3fr);gap:8px;flex:1 1 240px;min-width:0}.no-w select{width:100%;min-width:0}'; document.head.appendChild(st);
})();

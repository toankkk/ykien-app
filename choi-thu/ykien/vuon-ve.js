/* Nét vẽ khu vườn quanh cây (SVG): đồ trang trí, bạn nhỏ, ao cá, chuồng gà, bãi cừu, khung. Không đụng tới dữ liệu và chữ.
   Hai cây (cay-toi-ve.js, cay-ve.js) gọi VUONVE.layers để lấy các lớp đặt trước, sau cây; cửa hàng (vuon.js) gọi VUONVE.icon.
   Gốc mỗi món ở (0,0) là chân món. KHÔNG vẽ đồ bán giống dấu của lòng tốt trên cây: hoa, đèn vàng, đom đóm, tổ chim, bướm, chuông gió, xích đu, ghế gỗ. */
(function () {
'use strict';
const C=(x,y,r,f,e='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`,P=(d,f,e='')=>`<path d="${d}" fill="${f}" ${e}/>`,S=(d,s,w,e='')=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${e}/>`,R=(x,y,w,h,r,f,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${e}/>`,E=(x,y,a,b,f,e='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${e}/>`;
const sh=(w)=>E(0,2,w,w*.13,'#0d3b33','opacity=".28"');
const eye=(x,y,r=2.6)=>C(x,y,r,'#2a1a10')+C(x+r*.3,y-r*.35,r*.35,'#fff');
const I={};
I.meo=sh(34)+S('M22 -10C46 -8 44 -34 34 -40','#e58a2f',9)+P('M-24 0C-28 -34 -14 -46 2 -46C22 -46 30 -28 28 0z','#f5a04a')+P('M-10 0C-12 -20 -4 -28 2 -28C10 -28 16 -18 14 0z','#fff1dc')+P('M-28 -78L-22 -54H20L26 -78L10 -70H-12z','#f5a04a')+P('M-24 -72L-20 -62L-14 -68zM22 -72L18 -62L12 -68z','#ffb8b0')+E(-1,-56,26,21,'#f5a04a')+E(-1,-48,13,9,'#fff1dc')+S('M-1 -76V-68M-9 -75V-69M7 -75V-69','#d9772a',3)+eye(-11,-58,3.4)+eye(9,-58,3.4)+P('M-4 -52H2L-1 -49z','#e8596a')+S('M-1 -49Q-5 -44 -8 -47M-1 -49Q3 -44 6 -47','#7a4a24',1.8);
I.tho=sh(28)+C(22,-14,8,'#fff')+E(0,-20,23,21,'#f4ede6')+E(0,-14,12,13,'#fff')+E(-10,-78,7,22,'#f4ede6','transform="rotate(-8 -10 -78)"')+E(10,-78,7,22,'#f4ede6','transform="rotate(10 10 -78)"')+E(-10,-76,3.4,15,'#ffb9c4','transform="rotate(-8 -10 -78)"')+E(10,-76,3.4,15,'#ffb9c4','transform="rotate(10 10 -78)"')+C(0,-48,19,'#f4ede6')+C(-11,-42,4,'#ffc9cf')+C(11,-42,4,'#ffc9cf')+eye(-7,-50,3)+eye(7,-50,3)+P('M-3 -44H3L0 -41z','#ff7a8a')+E(-9,-1,8,5,'#fff')+E(9,-1,8,5,'#fff');
I.cao=sh(34)+P('M18 -8C52 -2 56 -34 40 -46C42 -30 30 -24 18 -22z','#ee7a34')+P('M40 -46C52 -38 52 -24 46 -18C44 -28 40 -34 40 -46z','#fff4e6')+P('M-20 0C-22 -30 -10 -42 2 -42C18 -42 24 -24 22 0z','#ee7a34')+P('M-8 0C-10 -20 -4 -32 2 -32C10 -32 12 -18 12 0z','#fff4e6')+P('M-26 -80L-24 -52H22L26 -80L8 -68H-10z','#ee7a34')+P('M-23 -73L-20 -62L-14 -67zM23 -73L20 -62L14 -67z','#5a2f1c')+P('M-26 -58C-20 -74 20 -74 26 -58C18 -40 6 -34 0 -34C-6 -34 -18 -40 -26 -58z','#ee7a34')+P('M-25 -56C-16 -54 -6 -50 0 -40C6 -50 16 -54 25 -56C18 -40 6 -34 0 -34C-6 -34 -18 -40 -25 -56z','#fff4e6')+eye(-10,-57,3)+eye(10,-57,3)+C(0,-37,3.4,'#2a1a10');
I.canh=sh(26)+E(0,-32,26,32,'#33405e')+E(0,-27,18,25,'#fff')+E(-26,-30,6,17,'#33405e','transform="rotate(18 -26 -30)"')+E(26,-30,6,17,'#33405e','transform="rotate(-18 26 -30)"')+eye(-8,-46,3)+eye(8,-46,3)+P('M-5 -41H5L0 -35z','#ffa02c')+E(-9,-1,9,4,'#ffa02c')+E(9,-1,9,4,'#ffa02c')+R(-23,-36,46,8,4,'#e23d4f')+R(8,-32,9,19,3,'#c92c40');
I.chum=sh(34)+P('M-22 -52C-40 -34 -34 -8 -20 0H20C34 -8 40 -34 22 -52z','#8a4b2c')+P('M-22 -52C-40 -34 -34 -8 -20 0H-8C-22 -10 -24 -34 -12 -52z','#a8623c')+E(0,-52,24,7,'#6d381f')+E(0,-52,19,4.6,'#6cc4e8')+S('M-31 -26Q0 -18 31 -26','#6d381f',2.4)+S('M10 -52L30 -82','#caa06a',4)+P('M-2 -58Q8 -66 16 -58L12 -50H2z','#7a5530');
I.chong=sh(66)+[-52,48].map(x=>R(x,-26,6,28,2,'#a87836')).join('')+R(-60,-34,120,10,4,'#d9ab5c')+[-48,-32,-16,0,16,32,48].map(x=>S(`M${x} -33V-25`,'#a87836',1.6)).join('')+R(-22,-39,44,5,2,'#8a4b2c')+E(-4,-47,10,8,'#3f7f8f')+S('M6 -50L13 -54','#3f7f8f',4)+S('M-13 -52Q-20 -47 -13 -43','#3f7f8f',3)+R(-7,-57,6,3,1,'#2c5f6c')+R(12,-45,7,6,2,'#fff')+S('M-4 -62Q-8 -68 -3 -72','#fff',2.4,'opacity=".7"')+E(40,-36,12,3,'#fff')+C(36,-41,5,'#7ec850')+C(44,-41,5,'#ff9f4a');
I.raoTre=[-3,-2,-1,0,1,2,3].map(i=>R(i*22-4,-44-(i&1?5:0),8,46+(i&1?5:0),3,i&1?'#c79a4e':'#d9b067')).join('')+S('M-74 -32H74M-74 -14H74','#a87836',5);
I.dieu=P('M0 -46L34 0L0 46L-34 0z','#ff5d6c')+P('M0 -46L34 0H0z','#ffd23f')+P('M0 46L-34 0H0z','#43a7ee')+S('M0 -46V46M-34 0H34','#fff',2)+S('M0 46Q22 66 4 84T16 122','#7a6a5a',2)+P('M4 70l10-6v12zM4 70l-10-6v12z','#ff5d6c')+P('M8 100l10-6v12zM8 100l-10-6v12z','#ffd23f');
I.leu=sh(82)+P('M0 -100L78 0H-78z','#ff8a4c')+P('M0 -100L-78 0H-26z','#ffa76f')+P('M0 -78L30 0H-30z','#5a3049')+P('M0 -78L-30 0H-46z','#ffd9a8')+P('M0 -78L30 0H44z','#ffd9a8')+E(0,-3,22,5,'#ffce6a')+S('M0 -100V-112','#8a5a2b',4)+P('M0 -112L22 -105L0 -98z','#3fc1a0');
I.bupSach=sh(30)+R(-28,-14,56,14,3,'#3f6fd8')+R(-24,-11,50,8,1,'#fff')+R(-24,-28,50,14,3,'#e2554f')+R(-20,-25,45,8,1,'#fff')+R(-27,-42,52,14,3,'#38a86b')+R(-23,-39,47,8,1,'#fff');
I.khan=P('M-86 -4L-58 -32H70L92 -4z','#fff')+[0,1,2,3,4,5].map(i=>i%2?'':P(`M${-86+i*29.7} -4L${-58+i*21.3} -32H${-58+(i+1)*21.3}L${-86+(i+1)*29.7} -4z`,'#ff7d8a')).join('')+P('M-72 -18H81L73 -26H-64z','#ff7d8a','opacity=".45"')+
`<g transform="translate(-22 -16)">`+S('M-20 -16C-20 -46 20 -46 20 -16','#8a5a2b',5)+P('M-26 -20H26L20 4H-20z','#c98a4b')+S('M-24 -12H24M-22 -4H22','#a86c34',2.4)+P('M-26 -20Q0 -30 26 -20L22 -12H-22z','#fff')+'</g>'+E(40,-16,15,5,'#fff')+P('M30 -18L52 -18L41 -31z','#e2404f')+P('M29 -19H53L51 -15H31z','#4fbf62');
I.khiCau=P('M-44 -20C-44 -84 44 -84 44 -20C44 8 18 28 12 40H-12C-18 28 -44 8 -44 -20z','#ff6f61')+P('M-22 -20C-22 -84 22 -84 22 -20C22 8 8 28 6 40H-6C-8 28 -22 8 -22 -20z','#ffd23f')+P('M-7 -68C-9 -40 -9 -10 -3 40H3C9 -10 9 -40 7 -68z','#43a7ee')+S('M-11 40L-8 56M11 40L8 56','#8a5a2b',2)+R(-11,55,22,15,3,'#b87a3e');
I.cauVong=['#ff6b6b','#ffa94d','#ffe066','#69db7c','#4dabf7','#9775fa'].map((c,i)=>`<circle cx="0" cy="0" r="${285-i*13}" fill="none" stroke="${c}" stroke-width="13.5"/>`).join('');
I.tuyetNhan=sh(38)+C(0,-26,30,'#fff')+C(0,-26,30,'#cfe3f5','opacity=".35"')+C(-3,-28,27,'#fff')+C(0,-70,21,'#fff')+S('M-27 -36L-52 -56M-44 -50L-50 -40M27 -36L50 -50','#7a4a2a',4)+C(-7,-74,2.6,'#2a1a10')+C(8,-74,2.6,'#2a1a10')+P('M0 -69L20 -64L0 -63z','#ff8a2c')+S('M-6 -59Q1 -55 8 -60','#2a1a10',2)+R(-20,-55,40,8,4,'#2f9d6a')+R(8,-52,9,22,3,'#268a5b')+R(-21,-91,42,6,3,'#33405e')+R(-13,-114,26,25,4,'#33405e')+R(-13,-97,26,6,0,'#e23d4f')+C(0,-34,3,'#33405e')+C(0,-20,3,'#33405e');
I.hopQua=(c,d,z)=>`<g transform="scale(${z})">`+R(-20,-30,40,30,3,c)+R(-23,-38,46,11,3,c)+R(-5,-38,10,38,0,d)+P('M0 -38C-22 -56 -24 -38 0 -38C22 -56 24 -38 0 -38z',d)+'</g>';
I.nhaCay=S('M-34 0V-56M-18 0V-56','#8a5a2b',4)+[8,20,32,44].map(y=>S(`M-34 ${-y}H-18`,'#8a5a2b',3.4)).join('')+R(-44,-62,88,9,3,'#8a5a2b')+R(-34,-112,68,52,3,'#d99a56')+S('M-34 -98H34M-34 -86H34M-34 -74H34','#b97b3c',1.6)+P('M-46 -108L0 -146L46 -108z','#e2554f')+P('M-46 -108L0 -146L-6 -108z','#f07a6c')+R(-24,-98,20,36,9,'#5a3420')+R(8,-98,18,18,3,'#ffe58a')+S('M17 -98V-80M8 -89H26','#8a5a2b',2);
I.bang=sh(44)+R(-46,-24,92,9,3,'#b9c0cc')+R(-36,-16,12,18,2,'#929bab')+R(24,-16,12,18,2,'#929bab');
I.xe=sh(52)+C(-30,-18,17,'none','stroke="#33405e" stroke-width="4"')+C(30,-18,17,'none','stroke="#33405e" stroke-width="4"')+S('M-30 -18L-14 -46H16L30 -18M-14 -46L2 -18L16 -46M-30 -18H2M16 -46L12 -60H22M-14 -46L-17 -54','#38b2a0',4.5)+R(-27,-58,20,6,3,'#7a4a2a')+P('M20 -56H46L42 -38H25z','#c98a4b')+C(27,-60,6,'#ff7fae')+C(35,-63,6,'#ffd23f')+C(42,-59,6,'#fff');
I.loa=sh(26)+R(-3,-26,6,26,2,'#5a6478')+R(-28,-52,56,30,8,'#ff8a5c')+C(-13,-37,9,'#33405e')+C(-13,-37,4,'#8d96a8')+R(3,-46,18,8,2,'#fff3d0')+C(8,-31,3,'#fff')+C(17,-31,3,'#fff')+S('M16 -52L28 -72','#8d96a8',2.6);
I.cayNeu=S('M0 0C-2 -120 -6 -180 26 -214','#6fae45',6)+[40,80,120,160].map(y=>S(`M-4 ${-y}h6`,'#4c8430',2)).join('')+P('M26 -214l-18 8 14 6-10 12 18-8 6 14 4-20z','#4c9a3c')+S('M22 -204V-176','#7a5a2a',2)+E(22,-164,13,11,'#e8283c')+R(16,-178,12,4,1,'#ffd23f')+R(16,-154,12,4,1,'#ffd23f')+S('M18 -150V-138M22 -150V-136M26 -150V-138','#ffd23f',2);
I.banhChung=sh(40)+R(-36,-26,36,26,3,'#3f8f3e')+R(-1,-26,36,26,3,'#3f8f3e')+R(-19,-52,36,26,3,'#4aa348')+S('M-18 -26V0M-36 -13H0M17 -26V0M-1 -13H35M-1 -52V-26M-19 -39H17','#f3d98a',2.6);
I.khanLen=(w,y)=>P(`M${-w-4} ${y}Q0 ${y+9} ${w+4} ${y}L${w+4} ${y+20}Q0 ${y+30} ${-w-4} ${y+20}z`,'#e23d4f')+S(`M${-w-1} ${y+10}Q0 ${y+19} ${w+1} ${y+10}`,'#fff',4)+P(`M${w-6} ${y+16}L${w+12} ${y+18}L${w+16} ${y+62}L${w} ${y+62}z`,'#c92c40')+S(`M${w+2} ${y+48}H${w+13}`,'#fff',4);
I.denThan=(w,y0,y1)=>{let o='',b='',c=['#7be0ff','#ff9ad5','#b8a1ff','#8dffb8'];for(let i=0;i<6;i++){let y=y0+(y1-y0)*i/6;o+=S(`M${-w-2} ${y}Q0 ${y+16} ${w+2} ${y+12}`,'#33405e',1.6);for(let j=0;j<3;j++){let x=-w+4+j*(w-3);b+=C(x,y+8+j*2.4,8,c[(i+j)%4],'opacity=".35"')+C(x,y+8+j*2.4,3.4,c[(i+j)%4])}}return o+b};
I.coDay=(x0,y0,x1,y1)=>{let c=['#ff5d6c','#ffd23f','#43a7ee','#69db7c','#b083f0'],o=S(`M${x0} ${y0}Q${(x0+x1)/2} ${(y0+y1)/2+40} ${x1} ${y1}`,'#8a6a4a',2.4);for(let i=0;i<8;i++){let t=(i+.6)/8.2,a=1-t,x=a*a*x0+2*a*t*(x0+x1)/2+t*t*x1,y=a*a*y0+2*a*t*((y0+y1)/2+40)+t*t*y1;o+=P(`M${x-9} ${y-1}h18l-9 19z`,c[i%5])}return o};
I.daGoc=(w,cs)=>{let o='';for(let i=0;i<=12;i++){let a=Math.PI*i/12;o+=E(Math.cos(a)*w,10+Math.sin(a)*w*.2,9,7,cs[i%cs.length])}return o};
I.hoaGoc=(w)=>{let o='',c=['#ff7fae','#ffd23f','#b083f0','#ff8a5c'];for(let i=0;i<=12;i++){let a=Math.PI*i/12,x=Math.cos(a)*w,y=10+Math.sin(a)*w*.2;o+=S(`M${x} ${y+6}V${y-10}`,'#2f8f45',3)+C(x-4,y-12,4.6,c[i%4])+C(x+4,y-12,4.6,c[i%4])+C(x,y-17,4.6,c[i%4])+C(x,y-8,4.6,c[i%4])+C(x,y-12.5,3,'#fff6c9')}return o};
I.de=sh(34)+[-18,-8,8,18].map(x=>R(x-3,-18,6,18,2,'#d8cfc4')).join('')+E(0,-28,28,17,'#fbf6ee')+[-20,-8,5,17].map(x=>C(x,-38,8,'#fff')).join('')+P('M-28 -34q-10 -4 -8 -12q6 0 12 6z','#fff')+E(26,-54,12,15,'#fbf6ee','transform="rotate(-24 26 -54)"')+S('M20 -66Q14 -84 4 -76M29 -68Q28 -86 16 -84','#a8804c',4.5)+E(13,-58,8,3.6,'#f3c9bd','transform="rotate(20 13 -58)"')+eye(26,-58,2.8)+P('M34 -44l3 3-5 1z','#ff8a94')+P('M27 -40q0 12 6 14q3 -8 1 -15z','#e6ddd0')+R(12,-44,16,6,3,'#e23d4f')+C(17,-35,5,'#ffd23f');
I.nga=E(0,3,44,6,'#fff','opacity=".45"')+P('M-34 -6C-34 -30 0 -36 22 -26C34 -22 46 -26 50 -34C52 -8 34 4 4 4C-20 4 -34 4 -34 -6z','#fff')+P('M-8 -16C6 -30 30 -26 44 -26C36 -6 8 0 -8 -16z','#dfe8f2')+S('M-26 -12C-44 -34 -14 -48 -24 -66','#fff',10)+C(-26,-69,9,'#fff')+P('M-33 -72L-48 -65L-33 -63z','#ff9a2c')+P('M-34 -73q4 -5 6 0l-1 6z','#2a1a10')+C(-27,-71,1.8,'#2a1a10');
I.ca=(c,z,f)=>`<g transform="scale(${f?-z:z} ${z})">`+P('M18 0L36 -11Q31 0 36 11z',c,'opacity=".85"')+E(0,0,24,10,c)+P('M-4 -9Q6 -17 12 -8z',c)+P('M-10 -8Q0 -2 -2 8Q-12 8 -18 3Q-16 -5 -10 -8z','#fff','opacity=".85"')+C(-16,-2,1.9,'#22303c')+'</g>';
I.cuu=(m='#fff',d='#4a4350')=>sh(38)+[-18,-8,10,20].map(x=>R(x-3,-20,6,20,2,d)).join('')+[[-22,-34,13],[-8,-44,14],[10,-45,14],[24,-35,13],[14,-26,14],[-12,-25,14],[0,-34,18]].map(a=>C(...a,m)).join('')+E(-34,-42,11,14,d,'transform="rotate(18 -34 -42)"')+E(-22,-46,8,4,d,'transform="rotate(20 -22 -46)"')+C(-31,-54,8,m)+C(-24,-55,6,m)+C(-37,-44,2.3,'#fff')+C(-37.4,-43.6,1.2,'#111');
I.chuong=sh(70)+R(-46,-20,5,20,1,'#7a4a2a')+R(41,-20,5,20,1,'#7a4a2a')+R(-52,-74,104,56,4,'#d9884f')+S('M-52 -60H52M-52 -46H52M-52 -32H52','#b96c38',1.8)+P('M-64 -70L0 -112L64 -70z','#a8352c')+P('M-64 -70L0 -112L6 -108L-50 -70z','#c94a3e')+R(-17,-56,34,38,16,'#4a2a1c')+P('M-14 -18H14L22 2H-22z','#c98a4b')+S('M-17 -11H17M-20 -4H20','#8a5a2b',2)+R(28,-56,16,14,2,'#ffe58a');
I.trong=sh(26)+S('M-5 0V-12M7 0V-12','#e8842a',4)+P('M30 -40C28 -16 18 -9 0 -9C-18 -9 -24 -24 -22 -48L-12 -38C0 -30 18 -32 30 -40z','#b8402c')+P('M24 -36C30 -66 50 -64 52 -46C46 -52 42 -44 42 -34C36 -42 32 -30 24 -30z','#22604f')+P('M-8 -38C-4 -62 -12 -72 -20 -72C-30 -72 -30 -56 -24 -44z','#f0a02c')+P('M-14 -72C-12 -86 -18 -82 -20 -77C-24 -85 -30 -82 -27 -72z','#e23d4f')+P('M-29 -64L-39 -60L-29 -57z','#ffd23f')+C(-22,-64,2.3,'#2a1a10')+P('M-26 -56q-3 10 3 8z','#e23d4f');
I.bac=sh(26)+R(-12,-26,9,26,3,'#3b5a8c')+R(3,-26,9,26,3,'#3b5a8c')+R(-15,-58,30,36,9,'#f2f5fa')+R(-15,-36,30,14,4,'#3b5a8c')+C(0,-70,12,'#f0bd92')+E(0,-77,24,5,'#e3b95a')+P('M-13 -78Q0 -98 13 -78z','#f0cd78')+C(-4,-69,1.6,'#2a1a10')+C(5,-69,1.6,'#2a1a10')+S('M-3 -64Q1 -61 5 -64','#8a4b2c',1.6)+S('M12 -50L32 -36','#f2f5fa',8)+S('M22 -62L48 -4','#8a5a2b',4)+P('M42 -8L56 -14L60 6Q52 12 48 6z','#9aa5b5');
I.xo=P('M-13 -22H13L9 0H-9z','#8fa3b8')+E(0,-22,13,3.6,'#58b9ea')+S('M-13 -22Q0 -44 13 -22','#5a6478',2.4);
I.mang=R(-26,-12,52,12,3,'#a86c34')+E(0,-12,25,5,'#f3d06b')+[-14,-5,4,13].map(x=>C(x,-14,2.6,'#e0a93a')).join('');

I.lua=C(0,-20,62,'#ffb547','opacity=".16"')+C(0,-20,42,'#ffb547','opacity=".22"')+sh(34)+S('M-26 -4L24 -14M26 -4L-24 -14','#7a4a2a',11)+'<g class="vg-fire">'+P('M0 -66C20 -44 26 -30 18 -16C10 -6 -10 -6 -18 -16C-26 -32 -8 -38 0 -66z','#ff7a2c')+P('M2 -46C14 -32 14 -20 8 -14C2 -10 -8 -12 -10 -18C-13 -28 -2 -32 2 -46z','#ffd23f')+'</g>'+[-30,-16,0,16,30].map(x=>E(x,2,9,6,'#8d96a8')).join('');
I.bep=sh(52)+S('M-34 -4L30 -12M34 -4L-30 -12','#7a4a2a',10)+'<g class="vg-fire">'+P('M-14 -34C-2 -24 0 -14 -6 -8H-24C-30 -18 -18 -22 -14 -34zM14 -36C28 -24 28 -14 22 -8H4C0 -20 10 -24 14 -36z','#ff7a2c')+P('M-14 -20q6 6 2 12h-8q-2 -6 6 -12zM14 -21q6 7 2 13h-8q-2 -6 6 -13z','#ffd23f')+'</g>'+S('M-38 0L-30 -34M38 0L30 -34','#4a5162',5)+P('M-36 -78H36V-40Q36 -28 24 -28H-24Q-36 -28 -36 -40z','#5b6578')+P('M-36 -78H-18V-28H-24Q-36 -28 -36 -40z','#7b879c')+E(0,-78,36,8,'#434b5c')+R(-20,-92,18,15,2,'#3f8f3e')+R(2,-90,18,14,2,'#4aa348')+S('M-11 -92V-78M-20 -85H-2M11 -90V-77M2 -83H20','#f3d98a',2)+S('M-44 -64H-36M44 -64H36','#434b5c',5)+'<g class="vg-steam">'+S('M-10 -102Q-18 -112 -10 -122T-10 -140M12 -100Q4 -110 12 -120T12 -138','#fff',4,'opacity=".75"')+'</g>';
I.trang=C(0,0,64,'#fff6c9','opacity=".14"')+C(0,0,50,'#fff6c9','opacity=".16"')+P('M12 -38A40 40 0 1 0 38 16A34 34 0 1 1 12 -38z','#fff1b0');
I.cauVong=['#ff6b6b','#ffa94d','#ffe066','#69db7c','#4dabf7','#9775fa'].map((c,i)=>`<path d="M${i*13-285} 0A${285-i*13} ${285-i*13} 0 0 1 ${285-i*13} 0" fill="none" stroke="${c}" stroke-width="13.5"/>`).join('');
I.gacon=S('M-3 0V-5M3 0V-5','#e8842a',2)+C(0,-12,10,'#ffe066')+P('M9 -14L15 -11L9 -9z','#ff8a2c')+C(4,-15,1.6,'#2a1a10')+E(-3,-11,5,4,'#f5c838');
I.ga=sh(30)+S('M-6 0V-12M6 0V-12','#e8842a',4)+P('M-34 -44C-30 -20 -20 -10 0 -10C22 -10 28 -26 26 -48L16 -38C2 -30 -14 -30 -34 -44z','#c9622d')+P('M-34 -44C-44 -58 -34 -70 -26 -66C-30 -56 -24 -46 -16 -38z','#2f6f5a')+P('M10 -40C8 -60 14 -70 22 -70C32 -70 32 -56 26 -44z','#e58a3a')+P('M14 -70C12 -80 18 -78 20 -74C22 -82 28 -80 27 -71z','#e23d4f')+P('M31 -62L41 -58L31 -55z','#ffb020')+C(24,-62,2.4,'#2a1a10')+P('M28 -54Q30 -45 25 -46z','#e23d4f')+P('M-18 -34C-8 -24 6 -24 12 -34C8 -16 -10 -16 -18 -34z','#a84a1f');
/* Vịt con vàng, lớn thì trắng */
I.vit=(a)=>E(0,2,20,4,'#fff','opacity=".4"')+P('M-20 -8C-18 6 18 8 22 -14C14 -10 8 -14 0 -14z',a?'#fff':'#ffd23f')+C(-10,-20,11,a?'#2f8f6a':'#ffd23f')+(a?S('M-17 -11Q-10 -7 -2 -12','#fff',3):'')+P('M-20 -20L-29 -16L-20 -14z','#ff8a2c')+eye(-13,-22,2)+P('M0 -9C8 -10 14 -8 16 -4C10 2 2 0 0 -9z',a?'#c8d3df':'#f2b71c');
I.vang=I.ca('#ff9a2c',1);
I.koi=P('M20 0L40 -12Q34 0 40 12z','#ffe9df')+E(0,0,27,10,'#fffaf5')+P('M-4 -9Q8 -18 14 -8z','#ffe9df')+P('M-22 -4Q-14 -11 -6 -9Q-6 -2 -16 0zM2 -10Q14 -9 17 -3Q8 4 0 -1zM-6 8Q2 4 10 8Q4 11 -6 8z','#ee4b2b')+C(-19,-1,1.9,'#22303c');
I.rua=E(0,3,30,6,'#fff','opacity=".35"')+P('M12 -2L28 6L14 6zM-10 0L-20 9L-4 6z','#7fb35a')+C(-27,-7,8,'#8fc466')+P('M-24 2C-22 -26 20 -26 24 2Q0 9 -24 2z','#4f8a3c')+P('M-10 -16L4 -18L12 -8L2 0L-12 -3z','#76b252')+S('M-10 -16L-18 -8M4 -18L10 -20M12 -8L22 -5M2 0L4 4M-12 -3L-18 2','#3a6b2b',2)+C(-30,-9,1.8,'#22303c');
I.trung=P('M-18 -4Q0 6 18 -4L15 6Q0 12 -15 6z','#c98a4b')+E(-7,-7,6,7.5,'#fff')+E(6,-7,6,7.5,'#fff1dc')+E(0,-9,6,7.5,'#fffaf0')+S('M-18 -3Q0 7 18 -3','#8a5a2b',2.4);
I.len=C(0,-12,13,'#e23d4f')+S('M-11 -16Q0 -26 11 -16M-12 -10Q0 -20 12 -10M-9 -3Q0 -12 10 -5','#ff8a94',2.4)+S('M10 -4Q22 4 30 -2','#e23d4f',2.6);
I.hat=(c,c2)=>P('M-24 -46Q0 -54 24 -46L28 -4Q0 6 -28 -4z',c)+P('M-24 -46Q0 -40 24 -46L22 -56Q0 -62 -22 -56z',c2)+S('M-23 -46Q0 -39 23 -46','#8a5a2b',3)+C(0,-22,13,'#fff')+`<g transform="translate(2 -22) scale(.42)">${I.vang}</g>`;
I.nuoc=I.xo;
I.gau=(w)=>E(0,0,w,w*.3,'#7a4f33')+E(0,w*.05,w*.88,w*.23,'#5f3b26');
const G=(x,y,z,s,f)=>`<g transform="translate(${+x.toFixed(1)} ${+y.toFixed(1)}) scale(${+(f?-z:z).toFixed(3)} ${+z.toFixed(3)})">${s}</g>`;

/* ------------------------------------------------------------ khung: một ảnh 600x640, CSS border-image cắt viền 60 rồi ghép quanh hình cỡ nào cũng vừa */
const edge=(nx,ny,f)=>{let o='',i=0,x,y;for(x=0;x<nx;x++)o+=f(22+(x+.5)*556/nx,22,i++);for(y=0;y<ny;y++)o+=f(578,22+(y+.5)*596/ny,i++);for(x=nx-1;x>=0;x--)o+=f(22+(x+.5)*556/nx,618,i++);for(y=ny-1;y>=0;y--)o+=f(22,22+(y+.5)*596/ny,i++);return o};
const fl=(x,y,r,c,m)=>[0,72,144,216,288].map(a=>C((x+Math.cos(a/57.3)*r*.62).toFixed(1),(y+Math.sin(a/57.3)*r*.62).toFixed(1),(r*.5).toFixed(1),c)).join('')+C(x.toFixed(1),y.toFixed(1),(r*.32).toFixed(1),m);
const bar=(w,c,c2)=>`<rect x="${w/2}" y="${w/2}" width="${600-w}" height="${640-w}" rx="8" fill="none" stroke="${c}" stroke-width="${w}"/>`+(c2?`<rect x="${w+3}" y="${w+3}" width="${594-2*w}" height="${634-2*w}" rx="14" fill="none" stroke="${c2}" stroke-width="5"/>`:'');
const FR={
'k-tre':()=>{const v=x=>R(x-13,0,26,640,12,'#8bbf4a')+R(x-8,0,6,640,3,'#b9dd7c')+[90,210,330,450,570].map(y=>R(x-15,y,30,6,3,'#5f8f2e')).join(''),h=y=>R(0,y-13,600,26,12,'#8bbf4a')+R(0,y-8,600,6,3,'#b9dd7c')+[110,240,370,500].map(x=>R(x,y-15,6,30,3,'#5f8f2e')).join('');return h(18)+h(622)+v(18)+v(582)+[[18,18],[582,18],[18,622],[582,622]].map(p=>S(`M${p[0]-15} ${p[1]-15}l30 30M${p[0]+15} ${p[1]-15}l-30 30`,'#c99a56',7)).join('')},
'k-tet':()=>bar(20,'#b3202c','#ffd98a')+edge(9,10,(x,y,i)=>fl(x,y,i%2?21:16,i%2?'#ffd23f':'#ff8fb8',i%2?'#e8842a':'#d2205f')),
'k-sen':()=>bar(18,'#2f8f6a','#bfe8d2')+edge(5,5,(x,y)=>G(x,y+9,1.4,E(0,0,19,6,'#3fa04c')+P('M-10 -3C-14 -16 -5 -19 -2 -11C0 -22 7 -19 6 -11C11 -17 17 -12 11 -3z','#ff8fb8'))),
'k-may':()=>bar(20,'#fff')+edge(13,14,(x,y,i)=>C(x.toFixed(1),y.toFixed(1),28+(i*7%9),'#fff')+C((x+6).toFixed(1),(y+5).toFixed(1),19,'#e4f1ff')),
'k-gom':()=>bar(34,'#f7fafc','#2b5fb0')+edge(10,11,(x,y,i)=>i%2?C(x.toFixed(1),y.toFixed(1),6,'#2b5fb0'):[45,135,225,315].map(a=>`<ellipse cx="0" cy="-8" rx="5" ry="8" fill="#2b5fb0" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a})"/>`).join('')),
'k-dong':()=>bar(20,'#2f7d5a')+edge(14,15,(x,y,i)=>C(x.toFixed(1),y.toFixed(1),15,i%2?'#3f9a68':'#2a6f50')+(i%4==1?C(x.toFixed(1),y.toFixed(1),8,'#e23d4f'):''))+[[60,24],[540,24]].map(p=>G(p[0],p[1]+6,1.4,P('M0 0L-24 -14V14zM0 0L24 -14V14z','#e23d4f')+C(0,0,6,'#ffd23f'))).join('')};
const frC={};
function frame(k,px){if(!FR[k])return '';const u=frC[k]||(frC[k]=encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="600" height="640" viewBox="0 0 600 640">${FR[k]()}</svg>`).replace(/'/g,'%27').replace(/\(/g,'%28').replace(/\)/g,'%29'));return `<i class="vg-fr" aria-hidden="true" style="border-width:${px||36}px;border-image:url('data:image/svg+xml,${u}') 60 / ${px||36}px round"></i>`}

/* ------------------------------------------------------------ hình trong cửa hàng */
const fishy=k=>k==='ca'?I.vang:k==='vit'?I.vit(1):k==='cuu'?I.cuu():typeof I[k]==='function'?I[k]():I[k];
I.qua=G(-14,0,1,I.hopQua('#e23d4f','#ffd23f',1))+G(26,3,.7,I.hopQua('#3f8fe0','#fff',1));
const one=k=>({ghe:I.bang,neu:I.cayNeu,banh:I.banhChung,tuyet:I.tuyetNhan,sach:I.bupSach,rao:I.raoTre,khicau:I.khiCau,cauvong:'<g transform="scale(.4)">'+I.cauVong+'</g>',nhacay:I.nhaCay,khanlen:R(-15,-70,30,72,0,'#a5765a')+I.khanLen(15,-52),den:R(-13,-76,26,80,0,'#a5765a')+I.denThan(13,-74,0),codau:I.coDay(-60,-30,60,-30),da:I.daGoc(56,['#e8e2d4','#cfc8b8']),hoa:I.hoaGoc(56),bai:G(0,-14,.62,I.raoTre)+G(0,14,.8,I.cuu()),dao:I.gau(56)+G(8,8,.8,I.bac),
t1:I.hat('#e8c27a','#d3a552'),t2:G(-18,0,.85,I.hat('#e8c27a','#d3a552'))+G(20,6,1,I.hat('#e8c27a','#d3a552')),t3:G(-30,0,.8,I.hat('#e8c27a','#d3a552'))+G(28,0,.8,I.hat('#e8c27a','#d3a552'))+G(0,10,1.05,I.hat('#e8c27a','#d3a552')),n1:I.hat('#ff9d8a','#e8596a')}[k]||fishy(k));
const BOX=/*BOX*/{meo:[-38,-82,84,93],tho:[-32,-105,66,115],cao:[-38,-84,92,95],canh:[-41,-68,82,78],de:[-41,-89,88,99],chum:[-38,-86,76,97],chong:[-70,-76,140,91],leu:[-86,-116,172,133],lua:[-66,-86,132,132],khan:[-90,-59,186,59],xe:[-56,-73,112,86],sach:[-34,-46,68,56],loa:[-32,-76,64,86],ghe:[-50,-28,100,40],neu:[-8,-218,52,222],banh:[-44,-56,88,68],bep:[-56,-144,112,157],tuyet:[-56,-118,110,129],qua:[-41,-50,88,57],da:[-69,-1,138,34],hoa:[-69,-16,138,47],rao:[-78,-53,156,59],den:[-21,-80,44,93],khanlen:[-23,-74,58,88],codau:[-65,-34,129,46],nhacay:[-50,-150,100,154],dieu:[-38,-50,76,176],khicau:[-48,-72,96,146],cauvong:[-120,-120,240,126],trang:[-68,-68,136,136],chuong:[-74,-116,148,132],bai:[-50,-49,100,72],dao:[-60,-67,121,88],nuoc:[-17,-37,34,41],ca:[-28,-17,68,32],koi:[-31,-18,75,34],rua:[-39,-24,73,37],vit:[-33,-35,59,45],nga:[-52,-82,107,95],ga:[-43,-84,88,93],trong:[-43,-86,99,96],gacon:[-14,-26,33,30],cuu:[-53,-66,95,77],t1:[-32,-63,64,68],t2:[-46,-57,98,68],t3:[-57,-56,111,71],n1:[-32,-63,64,68],trung:[-22,-21,44,34],len:[-17,-29,51,34]}/*BOX*/;
function icon(k){
  if(FR[k])return `<svg viewBox="0 0 600 640" aria-hidden="true"><rect width="600" height="640" fill="#9fd8f7"/><path d="M0 460Q300 380 600 460V640H0z" fill="#5cb85c"/>${FR[k]()}</svg>`;
  const b=BOX[k]||[-60,-120,120,130];return `<svg viewBox="${b.join(' ')}" aria-hidden="true">${k==='cauvong'?'<g clip-path="inset(0)">':''}${one(k)}${k==='cauvong'?'</g>':''}</svg>`}

/* ------------------------------------------------------------ các lớp quanh cây.
   d: dữ liệu vườn đã gọn: {on, an, ao:{a,w,dig}, egg, good}; o: {m, g, x (giữa cây so với m), z (cỡ đồ), k, h (ngọn thân), w (nửa thân), r (nửa tán), base (nửa vòng gốc), dy(x), pos, air, wide} */
const POS={xa:[[-172,52],[178,58],[-104,122],[112,128]],con:[[24,84],[-14,142]]};
const RX={6:88,12:118,24:156,40:196};
const h32=(i,s)=>{let t=Math.imul(i+1,2654435761)^Math.imul(s+7,1597334677);t^=t>>>15;return((t>>>0)%1000)/1000};
const zzz=(x,y,z)=>`<text class="vg-z" x="${x}" y="${y}" font-family="system-ui,sans-serif" font-weight="800" font-size="${z||17}" fill="#fff" stroke="#24435c" stroke-width="3" paint-order="stroke">z Z</text>`;
/* Con vật vẽ quay mặt sang trái; đi hết đoạn 2*dx thì quay đầu */
const go=(x,y,z,s,dx,t,i,slow)=>`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><g class="vg-go" style="--d:${dx.toFixed(0)}px;animation-duration:${(slow?t*2.2:t).toFixed(1)}s;animation-delay:-${(h32(i,3)*t).toFixed(1)}s"><g class="vg-bob" style="animation-delay:-${(h32(i,5)*3).toFixed(1)}s" transform="scale(${z.toFixed(2)})">${s}</g></g></g>`;
const grow=(n,g)=>g?Math.min(1,n/g):1;
const rocks=(a,b,n)=>Array.from({length:n},(_,i)=>{const t=i/n*6.283;return E((Math.cos(t)*a).toFixed(1),(Math.sin(t)*b).toFixed(1),8+(i*7%4),((8+(i*5%3))*.64).toFixed(1),['#a7afbd','#c3c9d3','#8f98a8'][i%3])}).join('');
let uid=0;
function pond(d,cx,cy){
  const p=d.ao,rx=RX[p.a]||88,ry=rx*.34,wx=RX[p.w]||0,wy=wx*.34,id='vgp'+ ++uid;let o='';
  if(p.dig){ /* đang đào: ao cũ (nếu có) vẫn còn nước, bác thợ làm ở mép */
    o+=E(0,0,rx,ry,'#7a4f33')+E(0,ry*.12,rx*.9,ry*.8,'#5f3b26');
  }else if(!wx)o+=E(0,0,rx+3,ry+3,'#2f7d45')+E(0,0,rx,ry,'#7a4f33')+E(0,ry*.14,rx*.9,ry*.8,'#5f3b26');
  else if(wx<rx)o+=E(0,0,rx+3,ry+3,'#2f7d45')+E(0,0,rx,ry,'#7a4f33');
  if(wx){
    const sw=(d.an||[]).filter(a=>['ca','koi','rua','vit','nga'].includes(a.k));let under='',up=[];
    sw.forEach((a,i)=>{
      const g=grow(a.n,{ca:90,koi:90,rua:90,vit:30,nga:30}[a.k]),deep=a.k==='ca'||a.k==='koi',v=deep?-.35+h32(a.i,1)*1.05:-.55+(i*.37%1)*1.15,y=v*wy*.78,room=Math.max(8,wx*Math.sqrt(Math.max(.05,1-v*v*.7))*.74-24),x0=((i*.618+.2)%1*2-1)*room*.62,dx=room-Math.abs(x0),t=(deep?13:19)+h32(a.i,2)*9;
      if(deep)under+=go(x0,y,a.k==='ca'?.5+g*.65:.55+g*.75,a.k==='ca'?I.ca(['#ff8a2c','#ffb52c','#f0552c'][a.i%3],1):I.koi,dx,t,a.i,!a.ok);
      else up.push([y,go(x0,y,a.k==='vit'?.5+g*.42:a.k==='nga'?.55+g*.45:.55+g*.4,(a.k==='vit'?I.vit(g>=1):I[a.k])+(a.ok?'':zzz(-10,a.k==='nga'?-84:-36)),dx,t,a.i,!a.ok)]);
    });
    up.sort((a,b)=>a[0]-b[0]);
    o+=`<clipPath id="${id}"><ellipse cx="0" cy="0" rx="${wx-3}" ry="${(wy-2).toFixed(1)}"/></clipPath>`+E(0,0,wx,wy.toFixed(1),'#4aa9e0')+E(0,wy*.08,wx*.86,wy*.8,'#6cc3ee')+E(-wx*.2,-wy*.38,wx*.5,wy*.2,'#a7dff8','opacity=".7"')+
      `<g clip-path="url(#${id})" opacity=".92">${under}</g>`+(p.dig?'':rocks(rx+2,ry+2,Math.round(rx/7)))+G(wx*.66,-wy*.42,.9,E(0,0,19,6,'#3fa04c')+P('M-8 -3C-10 -14 -4 -16 -2 -10C0 -17 6 -16 6 -10C10 -14 14 -10 10 -3z','#ff8fb8'))+up.map(a=>a[1]).join('');
  }else if(!p.dig)o+=rocks(rx+2,ry+2,Math.round(rx/7));
  if(p.dig)o+=P(`M${rx*.55} ${-ry*.7}q28 -52 60 0z`,'#94664a')+G(wx?rx*.72:-rx*.1,ry*.5,1,'<g class="vg-dig">'+I.bac+'</g>');
  return G(cx,cy,1,o);
}
function yard(d,own){
  const an=d.an||[],hen=an.filter(a=>a.k==='ga'),chick=an.filter(a=>a.k==='gacon'),cock=an.filter(a=>a.k==='trong'),sheep=an.filter(a=>a.k==='cuu'),list=[];let o='';
  if(own('bai')){o+=E(-362,86,128,50,'#8ad06a','opacity=".45"')+G(-430,44,.78,I.raoTre)+G(-318,42,.78,I.raoTre);
    sheep.forEach((a,i)=>{const p=[[-420,92],[-318,84],[-372,132],[-286,128]][i%4],g=.62+grow(a.n,30)*.3;list.push([p[1],go(p[0],p[1],g*(a.w>=30?1.12:1),I.cuu(['#fff','#f6ead8'][i%2])+(a.ok?'':zzz(-36,-66)),18,16+i*3,a.i,!a.ok)])})}
  if(own('chuong')){o+=G(-600,66,.95,I.chuong);if(d.egg)list.push([98,G(-528,98,1,I.trung)]);
    hen.forEach((a,i)=>{const p=[[-560,118],[-500,134],[-622,140],[-540,152],[-476,112]][i%5];list.push([p[1],go(p[0],p[1],.62,'<g transform="scale(-1 1)">'+I.ga+'</g>'+(a.ok?'':zzz(-34,-84,22)),20,14+i*2,a.i,!a.ok)])});
    chick.forEach((a,i)=>list.push([150-i*4,go(-590+i*22,150-i*4,.8+grow(a.n,30)*.6,'<g transform="scale(-1 1)">'+I.gacon+'</g>',14,8+i,a.i,!a.ok)]));
    cock.forEach(a=>list.push([112,go(-650,112,.68,I.trong+(a.ok?'':zzz(-26,-90,22)),14,17,a.i,!a.ok)]))}
  if(own('bai')&&sheep.length||own('chuong')&&hen.length)o+=G(-462,70,.7,I.mang);
  return o+list.sort((a,b)=>a[0]-b[0]).map(a=>a[1]).join('');
}
function layers(d,o){
  const on=d.on||[],z=o.z||1,by=s=>on.filter(x=>SLOT[x]===s),L={air:'',back:'',trunk:'',front:''},own=x=>on.includes(x),dy=o.dy||(()=>0),P2=o.pos||POS;
  let ai=0;by('troi').forEach(x=>{
    if(x==='cauvong')return void(L.air+=`<g opacity=".8">${G(o.m+o.x,o.g+12,z*1.0,I.cauVong)}</g>`);
    const p=(o.air||[[-168,150],[172,120]])[ai++%2];L.air+=G(o.m+p[0]*z,p[1]*(o.az||1),z*(x==='khicau'?.8:.9),`<g class="vg-fly">${x==='trang'?I.trang:x==='dieu'?I.dieu:I.khiCau}</g>`)});
  if(own('rao'))L.back+=[-1,1].map(s=>`<g transform="translate(${o.m+o.x+s*138*z} ${o.g+16+dy(o.x+s*138*z)}) rotate(${s*5}) scale(${.82*z})">${I.raoTre}</g>`).join('');
  const b=o.base,g1=own('da'),g2=own('hoa');
  if(g1)L.trunk+=I.daGoc(b,['#e8e2d4','#cfc8b8']);if(g2)L.trunk+=I.hoaGoc(b+(g1?18:0));
  if(own('nhacay')&&o.k>2)L.trunk+=G((o.nha||1)*(o.w+34*[0,0,0,.72,.85,1.05][o.k]),4,[0,0,0,.72,.85,1.05][o.k],I.nhaCay);
  if(own('khanlen')&&o.k>1)L.trunk+=o.w<11?G(0,o.h*.5,.62,I.khanLen(15,-14)):I.khanLen(o.w,o.h*.62);
  if(own('den')&&o.k>1)L.trunk+=I.denThan(Math.max(8,o.w),o.h*.92,-22);
  if(own('codau')&&o.k>1)L.trunk+=G(0,o.h,Math.max(.55,o.r/95),I.coDay(-95,-14,95,-14));
  const list=[];by('do').forEach((x,i)=>{const p=P2.xa[i%4];list.push([p[1],p[0],one(x),{leu:.86,khan:.86,neu:.82,chong:.92,bep:.9}[x]||1])});
  by('con').forEach((x,i)=>{const p=P2.con[i%2];list.push([p[1],p[0],'<g class="'+(d.good?'vg-bob':'')+'">'+one(x)+'</g>'+(d.good?'':zzz(14,-92,22)),.86])});
  list.sort((a,b)=>a[0]-b[0]).forEach(a=>L.front+=G(o.m+a[1]*z,o.g+dy(a[1]*z)+a[0]*z,z*a[3],a[2]));
  if(o.wide){
    const y0=dy(-440);L.front+=`<g transform="translate(${o.m} ${(o.g+y0-14).toFixed(1)})">${yard(d,own)}</g>`;
    if(d.ao){const rx=RX[d.ao.a]||88;L.front+=pond(d,o.m+256+rx,o.g+dy(256+rx)+72)}
  }
  return L;
}
const SLOT={};('meo tho cao canh de|con,chum chong leu lua khan xe sach loa ghe neu banh bep tuyet qua|do,da hoa rao|goc,den khanlen|than,codau nhacay|treo,dieu khicau cauvong trang|troi').split(',').forEach(x=>{const [a,s]=x.split('|');a.split(' ').forEach(k=>SLOT[k]=s)});
const wide=d=>!!d&&(!!d.ao||(d.on||[]).some(x=>x==='chuong'||x==='bai'));
const frameOf=d=>((d&&d.on)||[]).filter(x=>FR[x])[0]||'';
window.VUONVE={layers,icon,frame,frameOf,wide,_one:one,_all:Object.keys(SLOT).concat('chuong,bai,dao,nuoc,ca,koi,rua,vit,nga,ga,trong,gacon,cuu,t1,t2,t3,n1,trung,len'.split(','))};
})();

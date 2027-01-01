/* Tạo hai tài khoản mẫu đã nối với nhau cho người duyệt của Google Play, App Store xem được mọi phần.
   node cong-cu/tai-khoan-mau.mjs <địa chỉ máy chủ> <tên đăng nhập>     in ra tên và mật khẩu đúng một lần, đừng lưu vào repo.
   Chỉ có bài, tin nhắn riêng giữa hai tài khoản này; không đăng món đồ giả ra chợ cho nhận chung. */
import { randomBytes } from 'crypto';
const [base, ten] = process.argv.slice(2);
if (!/^https?:/.test(base || '') || !/^[a-z0-9_.]{4,20}$/.test(ten || '')) { console.log('Cách dùng: node cong-cu/tai-khoan-mau.mjs https://…onrender.com ten_dang_nhap'); process.exit(1); }
const go = async (path, body, token) => {
  const r = await fetch(base + '/v1/social' + path, { method: body ? 'POST' : 'GET', headers: { 'content-type': 'application/json', 'x-lang': 'en', ...(token && { authorization: 'Bearer ' + token }) }, body: body && JSON.stringify(body) });
  const d = await r.json().catch(() => null);
  if (!r.ok) throw new Error(path + ' ' + r.status + ' ' + JSON.stringify(d));
  return d;
};
const mk = async (username, name) => { const password = randomBytes(9).toString('base64url'); const r = await go('/register', { username, password, name }); await go('/me/lang', { lang: 'en' }, r.accessToken); return { username, password, id: r.user.id, t: r.accessToken }; };
const a = await mk(ten, 'Alex (store review)'), b = await mk(ten + '2', 'Mai (store review)');
await go('/links/invite', { userId: a.id, circle: 'family' }, b.t);
await go('/links/accept', { userId: b.id, circle: 'family' }, a.t);
const p = await go('/posts', { circle: 'family', kind: 'moment', text: 'The orchid on our balcony finally bloomed today.' }, b.t);
await go('/posts', { circle: 'family', kind: 'moment', text: 'Dinner with the whole family this Sunday at 6 pm. Who is in?' }, a.t);
const id = p.id || (p.post && p.post.id); if (id) await go('/posts/' + id + '/comments', { text: 'So beautiful! Please send more photos.' }, a.t);
await go('/messages/' + a.id, { text: 'Hi Alex, see you on Sunday!' }, b.t);
await go('/messages/' + b.id, { text: 'See you! I will bring dessert.' }, a.t);
console.log(`Sign-in for review (username and password, no code needed)\n1) ${a.username} / ${a.password}\n2) ${b.username} / ${b.password}   (family member of account 1, for testing chat, report, block)`);

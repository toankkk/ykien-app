/* Đếm khuôn mặt và nụ cười trong một ảnh, chạy ngay trên máy người dùng.
   Chỉ biết "có mấy khuôn mặt, ai đang cười", không nhận ra ai là ai, không gửi ảnh đi đâu.
   Máy nhận mặt (MediaPipe) bỏ sót mặt nhỏ, nên ảnh đông người được soi thêm từng ô chồng lên nhau. */
export const CUOI = 0.45; // mặt nghiêm thường dưới 0,3; cười mím khoảng 0,5 tới 0,7; cười hở răng trên 0,8

export async function mo(goc) {
  const V = await import(goc + 'vision_bundle.mjs');
  const f = await V.FilesetResolver.forVisionTasks(goc.replace(/\/$/, ''));
  return V.FaceLandmarker.createFromOptions(f, { baseOptions: { modelAssetPath: goc + 'face_landmarker.task' }, runningMode: 'IMAGE', numFaces: 40, outputFaceBlendshapes: true });
}
export function cacO(w, h, n) {
  const L = [], a = w / n * 1.35, b = h / n * 1.35;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) L.push([(w - a) * i / (n - 1), (h - b) * j / (n - 1), a, b]);
  return L;
}
const cv = document.createElement('canvas'), g = cv.getContext('2d', { willReadFrequently: true });
export function soi(may, anh, [x, y, a, b], max) {
  const k = Math.min(2.5, (max || 1024) / Math.max(a, b)), R = [];
  cv.width = Math.round(a * k); cv.height = Math.round(b * k); g.drawImage(anh, x, y, a, b, 0, 0, cv.width, cv.height);
  const r = may.detect(cv);
  r.faceLandmarks.forEach((p, i) => {
    let x0 = 1, x1 = 0, y0 = 1, y1 = 0;
    for (const q of p) { x0 = Math.min(x0, q.x); x1 = Math.max(x1, q.x); y0 = Math.min(y0, q.y); y1 = Math.max(y1, q.y); }
    let l = 0, ph = 0; r.faceBlendshapes[i].categories.forEach(z => { if (z.categoryName === 'mouthSmileLeft') l = z.score; if (z.categoryName === 'mouthSmileRight') ph = z.score; });
    const f = { x: x + x0 * a, y: y + y0 * b, w: (x1 - x0) * a, h: (y1 - y0) * b, s: (l + ph) / 2, px: (x1 - x0) * a * k };
    if (f.w < f.h * 1.05) R.push(f); // khung bè ngang là hai mặt sát nhau bị gộp
  });
  return R;
}
export function gop(R, moi) {
  for (const f of moi) {
    const cx = f.x + f.w / 2, cy = f.y + f.h / 2;
    const e = R.find(q => Math.abs(cx - q.x - q.w / 2) < Math.min(q.w, f.w) * .55 && Math.abs(cy - q.y - q.h / 2) < Math.min(q.h, f.h) * .55);
    if (!e) { R.push(f); continue; }
    if (f.px > e.px * 1.3) Object.assign(e, f);
  }
  return R;
}
/* Soi riêng một khuôn mặt cho chắc: đặt mặt giữa khung, soi cả bản lật gương rồi lấy trung bình.
   Điểm cười 0 tới 1 gộp bốn thứ: máy thấy cười, khóe miệng nhếch lên, miệng rộng ra, môi hé.
   Hệ số tính từ 1.000 ảnh mặt có nhãn của bộ mở SMILEsmileD. */
const HS = { k: [2.5042, 9.4283, 13.5306, 5.7903], b: -10.3462 };
export function cham(may, anh, f, lan) { // lan: soi 4, 2 hay 1 lượt
  const X = f.x + f.w / 2, Y = f.y + f.h / 2, T = [0, 0, 0, 0]; let n = 0;
  cv.width = cv.height = 384;
  for (const le of lan > 2 ? [1.5, 1.9] : [1.7]) for (const lat of lan > 1 ? [0, 1] : [0]) {
    const a = Math.max(f.w, f.h) * le;
    g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#777'; g.fillRect(0, 0, 384, 384);
    if (lat) g.setTransform(-1, 0, 0, 1, 384, 0);
    g.drawImage(anh, X - a / 2, Y - a / 2, a, a, 0, 0, 384, 384); g.setTransform(1, 0, 0, 1, 0, 0);
    const r = may.detect(cv);
    let j = -1, gan = 1; r.faceLandmarks.forEach((p, i) => { const d = Math.hypot(p[1].x - .5, p[1].y - .5); if (d < gan) { gan = d; j = i; } });
    if (j < 0) continue;
    const q = r.faceLandmarks[j], m = q[33], e = q[263], E = Math.hypot(m.x - e.x, m.y - e.y), ux = (e.x - m.x) / E, uy = (e.y - m.y) / E;
    const v = z => ((z.y - m.y) * ux - (z.x - m.x) * uy) / E;
    let s = 0; r.faceBlendshapes[j].categories.forEach(z => { if (/^mouthSmile/.test(z.categoryName)) s += z.score / 2; });
    [s, (v(q[13]) + v(q[14]) - v(q[61]) - v(q[291])) / 2, Math.hypot(q[61].x - q[291].x, q[61].y - q[291].y) / E, v(q[14]) - v(q[13])].forEach((z, i) => T[i] += z); n++;
  }
  if (!n) return 0;
  T[0] = Math.sqrt(T[0] / n); for (const i of [1, 2, 3]) T[i] /= n;
  return 1 / (1 + Math.exp(-(HS.b + T.reduce((a, z, i) => a + z * HS.k[i], 0))));
}
/* Soi kỹ một ảnh đã chụp */
export async function demAnh(may, anh, w, h, bao) {
  const nghi = () => new Promise(r => setTimeout(r)), R = gop([], soi(may, anh, [0, 0, w, h]));
  // chia ô nhỏ dần: vài người 2x2, một nhóm 3x3, cả lớp 5x5, đám đông 8x8. Ô nhỏ hơn không thấy thêm mặt mới thì dừng.
  let truoc = R.length, them = 9;
  for (const n of [2, 3, 5, 8]) {
    if (n === 3 && truoc && truoc < 3 && !R.some(f => f.w < w * .13)) break;
    if (n === 5 && !them && !R.some(f => f.w < w * .06)) break;
    if (n === 8 && them < 6) break;
    for (const o of cacO(w, h, n)) { await nghi(); gop(R, soi(may, anh, o, 768)); if (bao) bao(R.length); }
    them = R.length - truoc; truoc = R.length;
  }
  const lan = R.length < 9 ? 4 : R.length < 21 ? 2 : 1;
  for (const f of R) { await nghi(); f.s = cham(may, anh, f, lan); f.cuoi = f.s >= CUOI; }
  return R;
}
/* Nụ cười của k người khác trong một ngày: 9 người đầu 2, người thứ 10 tới 20 là 3, từ người thứ 21 là 1; nhiều nhất 100 người */
export function diemNguoi(k) { k = Math.min(100, Math.max(0, k)); return Math.min(9, k) * 2 + Math.min(11, Math.max(0, k - 9)) * 3 + Math.max(0, k - 20); }

/* Sổ một ngày: {minh: đã tính nụ cười của mình chưa, dot: [{t, k}]}.
   Của mình tính 1 lần một ngày. Các ảnh trong vòng 2 phút là một đợt, chỉ tính tấm đông nhất. Trả về số được thêm và lý do. */
export const HAI_PHUT = 120000;
export function tong(so) { return (so.minh ? 1 : 0) + diemNguoi(so.dot.reduce((a, d) => a + d.k, 0)); }
export function ghi(so, n, t) {
  const truoc = tong(so), k = Math.max(0, n - 1), daMinh = so.minh, cuoi = so.dot[so.dot.length - 1], cungDot = !!(k && cuoi && t - cuoi.t < HAI_PHUT);
  if (n > 0) so.minh = true;
  if (cungDot) cuoi.k = Math.max(cuoi.k, k); else if (k) so.dot.push({ t, k });
  return { them: tong(so) - truoc, daMinh, cungDot, k };
}

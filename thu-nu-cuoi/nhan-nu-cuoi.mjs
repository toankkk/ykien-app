/* Đếm khuôn mặt và nụ cười trong một ảnh, chạy ngay trên máy người dùng.
   Chỉ biết "có mấy khuôn mặt, ai đang cười", không nhận ra ai là ai, không gửi ảnh đi đâu.
   Máy nhận mặt (MediaPipe) bỏ sót mặt nhỏ, nên ảnh đông người được soi thêm từng ô chồng lên nhau. */
export const CUOI = 0.08; // mặt nghiêm thường 0 tới 0,04; cười mím 0,1 tới 0,5; cười hở răng trên 0,5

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
    const cao = Math.max(e.s, f.s); if (f.px > e.px * 1.3) Object.assign(e, f); e.s = cao; // cùng một mặt soi nhiều lần: lần nào thấy cười là tính
  }
  return R;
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
  return R.map(f => ({ ...f, cuoi: f.s >= CUOI }));
}
/* n người cùng cười trong ảnh, đã tính một người là chủ máy: 1 cho mình; mỗi người khác: 9 người đầu 2, người thứ 10 tới 20 là 3, từ người thứ 21 là 1; nhiều nhất 100 người */
export function diem(n) { if (n < 1) return 0; const k = Math.min(100, n - 1); return 1 + Math.min(9, k) * 2 + Math.min(11, Math.max(0, k - 9)) * 3 + Math.max(0, k - 20); }

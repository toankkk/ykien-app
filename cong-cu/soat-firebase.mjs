// Kiểm tra tệp google-services.json dán ở secret GOOGLE_SERVICES_JSON rồi ghi ra chỗ app cần (chạy trong .github/workflows/apk-android.yml).
//   GOOGLE_SERVICES_JSON='{...}' APP_ID=com.zoyume.app node cong-cu/soat-firebase.mjs <nơi ghi>
import { writeFileSync } from 'node:fs';
const { GOOGLE_SERVICES_JSON: raw = '', APP_ID } = process.env;
const hong = (m) => { console.log(`::error::GOOGLE_SERVICES_JSON: ${m}`); process.exit(1); };
let j;
try { j = JSON.parse(raw.trim()); } catch { hong('không đọc được. Mở tệp google-services.json, chép toàn bộ nội dung rồi dán lại.'); }
if (j.private_key) hong('đây là tệp khóa bí mật của máy chủ, phải dán vào Render (FCM_SERVICE_ACCOUNT). Ở đây cần tệp google-services.json.');
const ma = (j.client || []).map((c) => c.client_info?.android_client_info?.package_name);
if (!ma.includes(APP_ID)) hong(`không có app ${APP_ID} (chỉ có: ${ma.join(', ') || 'trống'}). Thêm app Android mã ${APP_ID} trong Firebase rồi tải lại tệp.`);
writeFileSync(process.argv[2], JSON.stringify(j, null, 2));
console.log(`Firebase: dự án ${j.project_info?.project_id}, app ${APP_ID}`);

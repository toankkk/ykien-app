# Album gia đình: nối AI ghép ảnh thật

App (màn MH-40) đã ghép thử được ngay trên máy: tách người bằng MediaPipe, đặt đúng chỗ, chỉnh màu, luôn vẽ dấu "Ảnh ghép AI".
Để AI vẽ lại dáng (khoác vai, ngồi giữa), đổi bối cảnh (Tết, vườn nhà), mặc đúng bộ đồ người thân hay mặc, cần gọi mô hình ảnh
của Google qua **một máy chủ nhỏ giữ khóa API**. Không bao giờ để khóa API trong `index.html` (ai mở trang cũng đọc được).

## App gửi gì, nhận gì

`POST ALB_AI_URL` với JSON:

```json
{ "prompt": "Edit image 1 ...", "images": ["<base64 jpeg ảnh cả nhà>", "<base64 ảnh người thân 1>", "..."], "fid": "<mã nhà>", "by": "<người tạo>" }
```

Máy chủ trả `{ "image": "data:image/png;base64,..." }`, hoặc `{ "error": "..." }` với mã lỗi HTTP. App tự vẽ thêm dấu "Ảnh ghép AI".
Lỗi thì app tự ghép thử trên máy và báo lý do.

## Cách nhanh nhất: Cloudflare Worker (miễn phí 100.000 lượt gọi / ngày)

1. Lấy khóa Gemini API ở Google AI Studio (aistudio.google.com → Get API key). Bật thanh toán để dùng mô hình ảnh.
2. Vào dash.cloudflare.com → Workers & Pages → Create → Worker, đặt tên `ykien-album-ai`, dán mã dưới, Deploy.
3. Settings → Variables: thêm Secret `GEMINI_KEY` = khóa API. Thêm KV namespace tên `CAP` (Bindings → KV) để giới hạn số ảnh mỗi nhà mỗi ngày.
4. Trong `index.html`, đổi `const ALB_AI_URL=null;` thành `const ALB_AI_URL='https://ykien-album-ai.<tên>.workers.dev';`.

```js
// Cloudflare Worker: ghép ảnh gia đình bằng Gemini. Biến: GEMINI_KEY (secret), CAP (KV, tùy chọn).
const MODEL = 'gemini-3.1-flash-image-preview'; // kiểm tra tên mới nhất trong AI Studio; rẻ hơn nữa: gemini-2.5-flash-image (ngừng 15/3/2027)
const ORIGINS = ['https://toankkk.github.io'];  // chỉ trang app được gọi
const PER_DAY = 10;                             // tối đa ảnh / nhà / ngày

export default {
  async fetch(req, env) {
    const origin = req.headers.get('origin') || '';
    const cors = { 'access-control-allow-origin': ORIGINS.includes(origin) ? origin : ORIGINS[0],
                   'access-control-allow-headers': 'content-type', 'access-control-allow-methods': 'POST, OPTIONS' };
    const out = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { ...cors, 'content-type': 'application/json' } });
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
    if (req.method !== 'POST' || !ORIGINS.includes(origin)) return out({ error: 'forbidden' }, 403);

    const b = await req.json().catch(() => null);
    if (!b || typeof b.prompt !== 'string' || !Array.isArray(b.images) || !b.images.length || b.images.length > 10)
      return out({ error: 'bad request' }, 400);

    if (env.CAP && b.fid) {                      // giới hạn mỗi nhà mỗi ngày
      const k = String(b.fid).slice(0, 40) + ':' + new Date().toISOString().slice(0, 10);
      const n = +(await env.CAP.get(k) || 0);
      if (n >= PER_DAY) return out({ error: 'Hôm nay nhà mình đã tạo đủ ' + PER_DAY + ' ảnh' }, 429);
      await env.CAP.put(k, String(n + 1), { expirationTtl: 172800 });
    }

    const parts = [{ text: b.prompt.slice(0, 4000) },
                   ...b.images.map(d => ({ inline_data: { mime_type: 'image/jpeg', data: String(d) } }))];
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-goog-api-key': env.GEMINI_KEY },
      body: JSON.stringify({ contents: [{ parts }], generationConfig: { responseModalities: ['IMAGE'] } })
    });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) return out({ error: (j.error && j.error.message) || 'AI error' }, 502);
    const img = (j.candidates?.[0]?.content?.parts || []).find(p => p.inline_data || p.inlineData);
    if (!img) return out({ error: 'AI không trả ảnh (có thể bị bộ lọc an toàn chặn)' }, 502);
    const d = img.inline_data || img.inlineData;
    return out({ image: `data:${d.mime_type || d.mimeType || 'image/png'};base64,${d.data}` });
  }
};
```

## Giá (bảng giá Google, tháng 12/2026)

| Mô hình | Giá một ảnh |
|---|---|
| gemini-3.1-flash-image | 0,045 USD (512px) · 0,067 USD (1K) · 0,101 USD (2K) |
| gemini-2.5-flash-image | 0,039 USD (1K), ngừng 15/3/2027 |
| gemini-3-pro-image | 0,134 USD (1K/2K), đẹp nhất, đắt nhất |

Khoảng 1.200–1.800đ một ảnh với bản Flash. Nên để giới hạn `PER_DAY` và sau này thu phí nhẹ (gói gia đình) nếu nhiều người dùng.

## Tôn trọng và riêng tư

- Chỉ người đã vào nhà (`families/{id}/mem`) mới mở được album và tạo ảnh ghép. Bản Worker trên chỉ chặn theo trang gọi; khi có người
  làm máy chủ riêng, nên kiểm thêm Firebase ID token để chắc người gọi là người trong nhà.
- Ảnh gửi lên chỉ để tạo ảnh rồi trả về, Worker không lưu. Google gắn thêm dấu SynthID vô hình vào ảnh tạo ra.
- Ảnh ghép luôn có dấu "Ảnh ghép AI" vẽ vào ảnh, chia sẻ mặc định chỉ trong nhà, không có nút đăng công khai.

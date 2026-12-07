# SiteWords

App học tiếng Anh cá nhân cho công việc BIM Structural và giao tiếp văn phòng. Chạy trên iPhone dạng PWA (Safari → Chia sẻ → Thêm vào MH chính). Không đăng nhập, không quảng cáo, dữ liệu lưu trên máy.

## Tính năng
- **Lộ trình 6 tháng, 17 bài** chia 3 giai đoạn: Nền tảng & phản xạ → Giao tiếp công việc → Dẫn dắt & thuyết phục. Bài sau mở khi làm xong bài trước (có thể tắt trong Cài đặt). Trang chủ gợi ý tối đa 3 việc cho hôm nay, không đếm chuỗi ngày.
- **Phát âm**: âm cuối /s/ /z/ /t/ /d/, "th", nguyên âm dài/ngắn, /ʃ/ /tʃ/, trọng âm, nối âm. Nghe cặp từ, bài nghe-chọn, luyện câu có ghi âm.
- **Bài nói** (giới thiệu bản thân, vai trò, quy trình, TramTools, Snap Framing, STAR, Lunch & Learn…): chế độ Đọc, Học thuộc (chỉ hiện chữ cái đầu) và Ghi âm. Sửa được nội dung cho đúng thực tế.
- **Shadowing**: nghe từng câu rồi nói đuổi theo, ẩn chữ để luyện bằng tai.
- **Email**: tự viết theo đề, xem email mẫu, chép kèm lời nhắn để nhờ Claude sửa.
- **Ghi âm hằng tháng**: lưu bản ghi trên máy, nghe lại các tháng trước để so sánh (không chấm điểm).
- **Flashcard**: từ xáo trộn mỗi lần mở, chạm để lật, vuốt lên/xuống để đổi từ, nghe bằng giọng đọc của iPhone.
- **Trắc nghiệm** theo bộ: 4 dạng câu (chọn nghĩa, chọn từ, nghe chọn từ, điền từ). Lưu kết quả mỗi lần làm.
- **Ôn từ sai**: từ trả lời sai (hoặc bấm “Chưa nhớ”) vào danh sách ôn; đúng 2 lần liên tiếp thì rời danh sách.
- **Luyện nói**: 7 tình huống công việc, mẫu câu + hội thoại đóng vai, ghi âm giọng mình để so với giọng mẫu.
- **Từ của tôi**: thêm/sửa/xoá từ, tra cứu, nhập CSV. **Sao lưu/Khôi phục** ra file JSON.

## Chạy trên máy tính
```
npm install
npm run dev        # mở http://localhost:5173 (điện thoại cùng Wi-Fi mở bằng địa chỉ IP máy tính)
npm run build      # bản chạy thật nằm trong dist/
```

## Đưa lên GitHub Pages
1. Tạo repo mới trên GitHub (ví dụ `sitewords`), đẩy code lên nhánh `main`.
2. Trong repo: **Settings → Pages → Source: GitHub Actions**.
3. Mỗi lần push, workflow `.github/workflows/deploy.yml` tự build và đăng. Địa chỉ: `https://<tên-github>.github.io/sitewords/`.
4. Mở địa chỉ đó bằng Safari trên iPhone → nút Chia sẻ → **Thêm vào MH chính**.

## Sửa / thêm từ vựng
- Từ có sẵn: `src/data/vocab-tech.ts`, `src/data/vocab-office.ts` — mỗi dòng `[en, ipa, loại từ, nghĩa, câu ví dụ, dịch]`.
- Mẫu câu luyện nói: `src/data/phrases.ts`, `src/data/phrases-work.ts`.
- Lộ trình (bài nào gồm những phần nào): `src/data/roadmap.ts`.
- Phát âm `src/data/sounds.ts`, bài nói `src/data/scripts.ts`, email `src/data/emails.ts`, shadowing và chủ đề ghi âm `src/data/shadow.ts`.
- Biểu tượng app: `npm run icons` (vẽ lại từ linh vật trong `src/components/beaver.ts`).

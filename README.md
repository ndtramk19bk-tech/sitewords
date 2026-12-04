# SiteWords

App học tiếng Anh cá nhân cho công việc BIM Structural và giao tiếp văn phòng. Chạy trên iPhone dạng PWA (Safari → Chia sẻ → Thêm vào MH chính). Không đăng nhập, không quảng cáo, dữ liệu lưu trên máy.

## Tính năng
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
- Mẫu câu luyện nói: `src/data/phrases.ts`.
- Biểu tượng app: `npm run icons` (vẽ lại từ linh vật trong `src/components/beaver.ts`).

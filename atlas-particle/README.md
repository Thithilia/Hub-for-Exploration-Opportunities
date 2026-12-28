# Atlas Vật lý hạt (Particle Physics Atlas)

Bản đồ tương tác các nhóm nghiên cứu vật lý hạt và các chương trình Thạc sĩ / PhD liên quan, dựng trên khung giao diện của atlas HEO.

- `index.html` (Châu Âu), `bac-my.html` (Bắc Mỹ), `chau-a.html` (Châu Á), `the-gioi.html` (Thế giới) — trang đã build, mở trực tiếp được.
- Chế độ: **Nghiên cứu** (viện, nhóm, nhà nghiên cứu theo INSPIRE-HEP và trang chính thức) và **Thạc sĩ / PhD** (`?mode=prog`).
- Mã nguồn trong `source/`:
  - `source/countries/*.json` – dữ liệu nghiên cứu theo nước; `source/programmes.json` – dữ liệu chương trình (kiểm tra bằng `programmes.cjs`).
  - `source/template.html` + `source/build.cjs` – build: `cd source && node build.cjs` rồi chép `dist/*.html` ra thư mục này.
  - `source/tools/` – script gộp dữ liệu, chuẩn hóa thuật ngữ (`en_terms.py`), giao diện chế độ chương trình (`prog_ui.html`).
- `source/CAN_XU_LY.md` – danh sách việc còn tồn đọng / nguồn chưa kiểm chứng.

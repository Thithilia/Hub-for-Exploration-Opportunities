# Atlas Vật lý không gian (Space Physics Atlas)

Bản đồ tương tác các viện / nhóm nghiên cứu vật lý không gian (solar, heliosphere, magnetosphere, ionosphere, space plasma, planetary space physics) và các chương trình Thạc sĩ / PhD liên quan, dựng trên khung giao diện của atlas HEO (cùng kiến trúc với atlas Vật lý hạt).

- `index.html` (Châu Âu), `bac-my.html` (Bắc Mỹ), `chau-a.html` (Châu Á), `the-gioi.html` (Thế giới) — trang đã build, mở trực tiếp được.
- Chế độ: **Nghiên cứu** (38 nước, theo trang chính thức của các viện) và **Thạc sĩ / PhD** (47 chương trình, `?mode=prog`).
- Mã nguồn trong `source/`:
  - `source/countries/<ISO>/*.txt` – dữ liệu DSL theo viện; `python3 tools/merge_country.py` gộp thành `source/countries/<ISO>.json`.
  - `source/programmes.json` – dữ liệu chương trình (kiểm tra bằng `programmes.cjs`).
  - `source/template.html` + `source/build.cjs` – build: `cd source && node build.cjs` rồi chép `dist/*.html` ra thư mục này.
- `source/CAN_XU_LY.md` – trang bị chặn, nguồn chưa kiểm chứng, phần còn thiếu. Mỗi viện ghi mức `coverage` (full / partial / leaders / limited).

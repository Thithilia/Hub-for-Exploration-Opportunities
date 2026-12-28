# Hướng dẫn tiếp tục Atlas vật lý hạt (cho chat mới)

File này dành cho Claude ở một chat mới. Đọc hết file này trước khi làm một nước mới.

## 1. Dự án

- Thư mục trên máy người dùng: `E:\Claude\HEO\Space-Verse\atlas-particle\` (thư mục kết nối: `E:\Claude\HEO`; trong device_bash là `$HOME/mnt/HEO/Space-Verse/atlas-particle`).
- Trang atlas vật lý hạt châu Âu, cùng giao diện với atlas thiên văn. Mức chi tiết: "đầy đủ như bản thiên văn" = liệt kê cả giáo sư, staff, postdoc, nghiên cứu sinh, emeriti.
- Dữ liệu: `source/countries/<ISO3>/*.txt` (DSL) → `tools/merge_country.py` → JSON → `build.cjs` + `template.html` → `dist/index.html` → copy ra `atlas-particle/index.html`.
- Sổ theo dõi các trang bị chặn / chưa đủ: `source/CAN_XU_LY.md` (mỗi nước một bảng, đặt trước mục "## Cách tự xử lý").

## 2. Các nước đã làm (12/2026)

CHE, FRA, ITA, DEU, GBR, NLD, BEL, ESP, AUT, PRT, POL, CZE, SWE, DNK, NOR, FIN, IRL, GRC, HUN, SVK, SVN, HRV, SRB, BGR, ROU, LTU, LVA, EST, ISL, CYP, MNE, BIH, UKR, BLR, GEO, ARM, RUS, TUR, JPN, CHN (chau-a.html).
Gợi ý tiếp theo: Na Uy (NOR), Phần Lan (FIN), Hy Lạp (GRC), Hungary (HUN), Slovakia (SVK), Slovenia (SVN), Croatia (HRV), Romania (ROU), Bulgaria (BGR), Serbia (SRB), Ireland (IRL), Thổ Nhĩ Kỳ (TUR), Israel (ISR — nếu tính là châu Âu), Estonia, Latvia, Lithuania, Luxembourg.

## 3. Quy tắc bắt buộc của người dùng

1. Trả lời bằng tiếng Việt.
2. GIỮ thuật ngữ chuyên ngành bằng tiếng Anh (liquid argon, dark matter, neutrino oscillations, string theory…), tên cơ quan dùng tên tiếng Anh chính thức. Chỉ phần mô tả chung mới viết tiếng Việt. Luôn chạy `tools/en_terms.py` trước khi build.
3. Trang bị chặn: thử lần lượt (a) trình duyệt built-in (trang JS), (b) trang chính thức khác của cùng cơ quan, (c) dựng lại từ INSPIRE-HEP. Nếu không được thì ghi vào CAN_XU_LY.md để người dùng tự xử lý.
4. KHÔNG vượt qua bot-check, Cloudflare, trang đăng nhập, trang "internal only", lỗi chứng chỉ TLS. Ghi lại vào CAN_XU_LY.md.
5. Ghi rõ phương pháp trong trường `scope:`; nếu dùng INSPIRE thì `src:` trỏ tới URL truy vấn INSPIRE.
6. Báo cáo nhà nghiên cứu người Việt nếu tìm thấy (đã gặp: Dang Bao Nhi Nguyen — Charles Univ./Würzburg, Thien Nhan Chau — IIHE, Tran Quang Loc và Thong T. Q. Nguyen — Stockholm University (lý thuyết), Anh Vu Phan — Radboud, Khoi Le Nguyen Nguyen — DAMTP…).

## 4. Cú pháp DSL (xem file mẫu, ví dụ `countries/AUT/mbi.txt`, `countries/CZE/fzu.txt`)

```
@city <id> | <Tên hiển thị> | <lon>, <lat> [| dx, dy]     ← dx,dy dời chấm + vẽ đường dẫn khi nhãn chồng nhau
@inst <Tên cơ quan>
city: <id>
type: university | institute
url: ...
research: ... (thuật ngữ tiếng Anh)
coverage: full | partial | leaders | limited
structure: ...
structureUrl: ...
scope: <nguồn, ngày, đã bỏ gì, phương pháp>

#unit <Tên nhóm>
parent: ...
topics: ...
url: ...
src: url1 ; url2
p: Tên | vai trò [| url]
pp: VAI_TRÒ | Tên 1; Tên 2; ...
```
- `_country.txt`: `@country ISO3`, `checked: YYYY-MM-DD`, `pin: 5`, `coordinateNote: ...`, `listSource: ...`
- Mã vai trò: GS (giáo sư), PGS, GV, TrGS, NCV, PD (postdoc), NCS (nghiên cứu sinh), EM (emeritus), KM (khách mời), KS… Chuỗi khác được hiển thị nguyên văn, ví dụ "Chưa rõ chức danh (nguồn không phân loại)", "Nhà khoa học (tiến sĩ; nguồn không phân loại biên chế/postdoc)".
- Vai trò trong `pp:` KHÔNG được chứa "; ". Trùng tên trong cùng một unit là lỗi.
- Người làm ở nhiều cơ quan có thể xuất hiện ở nhiều cơ quan.

## 5. Quy trình cho một nước

1. Tìm các cơ quan chính (viện quốc gia, các khoa vật lý có nhóm HEP thực nghiệm/lý thuyết, astroparticle).
2. Ưu tiên trang thành viên chính thức (đọc bằng trình duyệt built-in, `javascript_tool` với fetch + DOMParser cùng origin).
3. Thiếu thì dựng từ INSPIRE (mục 6). INSPIRE API có CORS nên có thể fetch từ bất kỳ tab nào.
4. Viết file vào `/home/claude/pp/<ISO>/`, copy sang `/mnt/user-data/outputs/pp/<ISO>/`, rồi `device_commit_files` tới `E:\Claude\HEO\Space-Verse\atlas-particle\source\countries\<ISO>\`.
5. Build trên máy:
   ```
   cd $HOME/mnt/HEO/Space-Verse/atlas-particle/source && python3 tools/en_terms.py countries/<ISO> && python3 tools/merge_country.py countries && node build.cjs && cp dist/index.html ../index.html
   ```
6. Kiểm tra bản đồ: stage `atlas-particle/index.html`, chụp trang nước bằng Playwright (`data-code="<ISO>"`), sửa nhãn chồng nhau bằng offset `| dx, dy`.
7. Thêm bảng của nước vào `CAN_XU_LY.md` (trước "## Cách tự xử lý").
8. Báo cáo ngắn gọn bằng tiếng Việt: số thành phố/cơ quan/người, nguồn nào đủ, mục 🔴 cần người dùng tự xử lý, người Việt tìm thấy, gợi ý nước tiếp theo.

## 6. Hàm INSPIRE (dán vào javascript_tool ở một tab bất kỳ)

```js
window.R={};window.norm=s=>(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
window.collect=function(key,icns,since='2025-06',maxPages=6){R[key]={status:'running'};(async()=>{try{const people={};
for(const icn of icns){const q=encodeURIComponent(`aff "${icn}" and de > ${since}`);
for(let page=1;page<=maxPages;page++){const r=await fetch(`https://inspirehep.net/api/literature?q=${q}&size=40&page=${page}&sort=mostrecent&fields=authors.full_name,authors.affiliations.value,collaborations.value,arxiv_eprints.categories`).then(r=>r.json());
for(const h of r.hits.hits){const coll=(h.metadata.collaborations||[]).map(c=>c.value.replace(/ Collaboration/i,'')).join('/')||'';const cats=((h.metadata.arxiv_eprints||[])[0]||{}).categories||[];
for(const a of (h.metadata.authors||[])){if(!(a.affiliations||[]).some(x=>icns.includes(x.value)))continue;
const nm=a.full_name.replace(/\s+/g,' ').trim();const [s,f]=nm.split(',').map(x=>(x||'').trim());const k=norm(s)+'|'+norm(f).charAt(0);
const p=people[k]=people[k]||{names:{},n:0,c:{},cat:{}};p.names[nm]=1;p.n++;if(coll)p.c[coll]=(p.c[coll]||0)+1;if(cats[0])p.cat[cats[0]]=(p.cat[cats[0]]||0)+1;}}
if(r.hits.hits.length<40)break;}}
R[key]={status:'done',people};}catch(e){R[key]={status:'err',e:String(e)}}})();return 'started';};
```
- Tìm ICN: `https://inspirehep.net/api/institutions?q=<tên>&fields=legacy_ICN,number_of_papers`.
- Chạy `collect('key',['ICN 1','ICN 2'],'2025-06',20)`, đợi ~30 giây, rồi liệt kê người có ≥2 bài, collaboration chính, arXiv category chính; xếp nhóm theo collaboration (ATLAS, CMS, LHCb, ALICE, neutrino…) hoặc theo hep-th/hep-ph/hep-lat (lý thuyết).
- Không điều hướng tab đang chạy collect sang trang khác (sẽ mất dữ liệu).

## 7. Lưu ý kỹ thuật

- Bỏ: nhân viên kỹ thuật, hành chính, thực tập sinh, sinh viên cử nhân/thạc sĩ; nuclear structure, medical physics, quantum information, condensed matter. Gravitation/cosmology thuần: thường không đưa vào (trừ khi nằm trong division vật lý hạt). Gamma-ray astroparticle: chỉ đưa vào khi nằm trong viện/nhóm vật lý hạt.
- Nếu `device_bash` hoặc trình duyệt không kết nối được: máy người dùng có thể đang ngủ hoặc app Claude desktop đóng — nhờ người dùng mở lại.
- Server xem thử: `E:\Claude\HEO\Space-Verse\start-local.bat` (http://127.0.0.1:8000).

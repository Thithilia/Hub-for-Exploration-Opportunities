# atlas-space — Việc cần anh/chị xử lý & ghi chú nguồn

Cập nhật: 28/12/2026. Theo quy tắc: không vượt qua kiểm tra bot / Cloudflare / đăng nhập / trang "internal"; những chỗ này được ghi lại để xử lý sau.

## 1. Trang bị chặn (không vượt qua)

| Viện | URL | Tình trạng | Đã làm thay |
|---|---|---|---|
| Lancaster University — SPP | research portal (lancaster.ac.uk/…/persons) | Cloudflare "Just a moment..." | Ghép tên từ trang chính thức khác (Physics, Space Weather, AuroraWatch) → coverage `partial` |
| University of Southampton — Space Environment Physics | space.soton.ac.uk/members | 403 BotStopper | Chỉ 3 người từ trang chính thức khác → `leaders` |
| IWF Graz (ÖAW) | fetch() nội bộ tới oeaw.ac.at | "Enable JavaScript and cookies" khi gọi fetch | Mở từng trang bằng trình duyệt bình thường → vẫn lấy đủ danh sách |

## 2. Trang không tồn tại / không có danh sách

- FMI (Phần Lan): `space.fmi.fi/personnel.htm` → 404. Chỉ có leaders.
- SGO Sodankylä: chưa có danh sách nhân sự.
- Oulu — Cosmic rays group: không có member list (chỉ Ilya Usoskin).
- KTH Space and Plasma Physics: danh sách lẫn với fusion → chỉ leaders.
- UiO (Na Uy): có danh sách 20 người nhưng không ghi vai trò.
- Kiel ET (Đức): trang Mitarbeiter đã cũ (khoảng 2006, chỉ viết tắt tên) → chỉ ghi giáo sư.
- NJIT CSTR (Mỹ): trang People hiện chỉ còn 3 key staff → ghép từ bài giảng và các trang nhóm.
- LESIA Observatoire de Paris (pôle HPA): chưa tìm được danh sách → coverage `limited`, 0 người.
- ROB/SIDC (Bỉ): chưa tìm được danh sách → `limited`, 0 người.
- LATMOS (HEPPI): chưa có danh sách nhóm, chỉ phó giám đốc Ronan Modolo.
- IRAP PEPS: annuaire chưa trích được, chỉ trưởng/phó nhóm.
- MPS: mới lấy Department Sun and Heliosphere; Solar and Stellar Interiors chưa thêm.
- UC Berkeley SSL: directory gộp cả astrophysics, mới lọc các nhà heliophysics hiện trong kết quả tìm kiếm → `partial`.
- INAF-IAPS: danh sách lấy từ tài liệu INAF 2021 (có thể đã thay đổi).

## 3. Không dùng
- NASA ADS (cần API key): không dùng.
- OpenAlex: bị chặn trong container.

## 4. Còn thiếu (đề xuất làm tiếp)
- Châu Âu: NLD, IRL (DIAS, TCD), SVN, HUN, ROU, PRT, DNK (DTU Space), SWE IRF chi tiết thêm, ESP (IAC solar), ISSI Bern, PMOD/WRC, Ondřejov (ASU solar), RUS (IKI…), UKR.
- Mỹ: SwRI, JHU APL, NASA GSFC Heliophysics, NCAR HAO, NRL, Dartmouth, UT Dallas, Rice, Stanford (WSO), Caltech SRL, Minnesota, Clemson, Embry-Riddle, MIT Haystack, Princeton (PPPL heliophysics).
- Canada: UNB, Western, York, Calgary danh sách đầy đủ.
- Mỹ Latinh: Argentina (IAFE, UNT), Mexico (UNAM LANCE/Geofísica), Chile, Peru (Jicamarca).
- Chế độ "Thạc sĩ / PhD" cho Vật lý không gian (programmes.json vẫn rỗng).

## 5. Cập nhật 30/12/2026 — bổ sung châu Âu
- Thêm 9 nước mới: DNK, IRL, PRT, HUN, SVK, HRV, ROU, BGR, UKR, RUS, TUR (RUS và TUR nằm trong khung bản đồ châu Âu); bổ sung viện cho CZE (ASU Ondřejov), CHE (PMOD/WRC), POL (Uni Wrocław).
- Chỉ có leaders: DTU Space (danh sách phân trang, phần lớn là geomagnetism lõi), CITEUC, EPSS Sopron, SRTI-BAS, Institute of Ionosphere Kharkiv, IKI RAN, IZMIRAN, Akdeniz.
- Uni Wrocław: nguồn chỉ ghi chữ cái đầu của tên riêng (ví dụ "U. Bąk-Stęślicka").
- Stockholm University – Institute for Solar Physics: trang nhóm trả về 404, chưa thêm.
- Hà Lan: không tìm được nhóm space physics đại học đang hoạt động (chủ yếu ESA ESTEC) → chưa thêm.
- IAC (Tenerife) và ISTP Irkutsk nằm ngoài khung bản đồ châu Âu → chưa thêm (có thể đưa vào trang Thế giới/Châu Á sau).
- Chưa làm: EST, LVA, LTU, SRB, SVN, GEO, ARM, BLR, ISL, ISSI (Bern), INAF-OACT, CNR-ISTP.

## 6. Cập nhật 30/12/2026 — Ý, Tây Ban Nha, Châu Á
- ITA thêm: INGV Upper Atmosphere (Roma2), Univ. Pisa (Califano), Tor Vergata (Berrilli) — leaders/partial.
- ESP thêm: UIB Solar Physics Group (Palma), Observatori de l'Ebre — leaders.
- Châu Á (6 nước): JPN (ISEE Nagoya – Ground Network đầy đủ; PPARC Tohoku đầy đủ; NICT leaders), CHN (PKU ISPAT đầy đủ; USTC, NSSC, Shandong Weihai leaders), KOR (KASI, Kyung Hee leaders), IND (PRL chỉ giám đốc; IIG leaders), VNM (Viện Vật lý Địa cầu – tác giả các bài TEC), TWN (NCU, NCKU leaders).
- Trang không vào được: ISEE /en/staff/ (404), NCU Personnel tiếng Anh (404), PRL division staff chưa trích.
- Danh sách KASI lấy từ báo cáo 2010–2024, có thể đã cũ. Chưa làm: ISAS/JAXA, Kyoto (RISH, Kwasan), NAOJ, Wuhan, HIT Shenzhen, PMO, SNU, NARL, IIA, Israel, Indonesia (BRIN), Thailand.

## 7. Bổ sung Châu Á (đợt 2) và chế độ Thạc sĩ / PhD (30/12/2026)
- Châu Á thêm: ISAS/JAXA (Sagamihara, chỉ giảng viên SOKENDAI có hướng space plasma), Kyoto RISH + Graduate School of Science (chỉ người có tên trong nguồn), Wuhan University Department of Space Physics (chỉ 3 tên từ cơ sở dữ liệu công bố — cần trang khoa chính thức), nước mới Thái Lan: Mahidol Space Physics and Energetic Particles Group (đủ 5 giảng viên).
- Chưa làm: NAOJ, PMO, HIT Shenzhen, SNU, NARL, IIA, Israel, Indonesia.
- programmes.json: 15 chương trình (SpaceMaster, UiT, UiO, Uppsala, Turku, 2 chương trình Graz, Toulouse ASEP, UCL, Leicester, Michigan, UAF, BU, Nagoya ISEE, Mahidol). Nhiều ô học phí / hạn nộp ghi "Chưa rõ" vì trang chính thức không nêu — cần kiểm tra lại. Trang UiO chuyên ngành có thể đã cũ. Học phí LTU lấy từ Mastersportal.
- Chưa có chương trình nào ở Đức, Bỉ, Ý, Trung Quốc, Hàn Quốc, Ấn Độ, Việt Nam trong chế độ Thạc sĩ / PhD.

## 8. Bổ sung Mỹ (30/12/2026) — 11 → 25 viện, 283 → 388 người
- Đầy đủ: UT Dallas Hanson Center, Minnesota Space Physics, Clemson Atmospheric and Space Physics.
- Một phần: JHU APL (35 hồ sơ có chức danh space physics/heliophysics; nhóm thực tế khoảng 50 người).
- Chỉ lãnh đạo / người có tên trong nguồn: NASA GSFC Heliophysics (danh bạ ~350 người lẫn kỹ sư và hợp đồng, chưa lọc), Embry-Riddle CSAR, MIT Haystack, Princeton, NRL, Caltech SRL, Stanford, Dartmouth, Rice, SwRI.
- Bị chặn: Dartmouth physics.dartmouth.edu (kiểm tra Cloudflare) → lấy tên qua kết quả tìm kiếm. ERAU sites.erau.edu/sail (lỗi chứng chỉ TLS) → lấy tên qua kết quả tìm kiếm.
- Có thể cũ: NRL (Superintendent theo HPAC 2024; Russell Howard theo tin 2019). SwRI Boulder có danh sách nhân viên nhưng không ghi bộ môn → chưa lọc heliophysics.
- Mỹ còn thiếu: NOAA SWPC, Los Alamos (ISR), Lockheed Martin LMSAL, NSO, Boston College ISR, Cornell, Virginia Tech (Space@VT), Utah State, Iowa (bổ sung thêm), UC San Diego, Arizona LPL.

## 9. Mỹ đợt 2 và Canada (30/12/2026)
- Mỹ thêm 10 viện (tổng 35 viện, 457 người). Đầy đủ: NSO (Scientific Staff), Utah State CASS. Một phần: Virginia Tech Space@VT (đã lọc bỏ kỹ sư/viễn thám thuỷ văn), LPL Arizona. Chỉ lãnh đạo/người có tên: Cornell, Boston College ISR, LANL ISR-1 (trang danh sách IRIS 404), LMSAL, NOAA SWPC, UCSD IPS (theo ISEE Award 2019, có thể cũ).
- Canada thêm 5 viện: UNB RSPL (CHAIN), York CRESS, Western Meteor Physics Group, NRCan Geomagnetic Laboratory (tên theo bản tin 2015 – có thể cũ), Athabasca AUGO; bổ sung 3 người cho Calgary.
- Canada còn thiếu: Canadian Space Agency, UBC, Université de Sherbrooke/Laval (nếu có nhóm space physics), danh sách đầy đủ của Calgary và Saskatchewan.

## 10. Úc, New Zealand, Nam Phi (30/12/2026)
- AUS: Newcastle Centre for Space Physics (đầy đủ theo trang People), Sydney (key researchers), BoM ASWFC Adelaide (leaders), La Trobe TIGER (tin cũ 2005–2010, cần kiểm tra).
- NZL: Otago Space Physics Research Group (đầy đủ Current Members).
- ZAF: SANSA Hermanus (chỉ Chief Scientist, SARChI Chair và 1 researcher; MD Space Science hiện tại chưa xác định sau khi Dr Lee-Anne McKinnell qua đời 2023), NWU Centre for Space Research (5 giảng viên heliophysics).
- Còn thiếu: Monash (Alina Donea), RMIT (Brett Carter), DST Group/Adelaide, Canterbury NZ, UKZN, Rhodes University.

## 11. Chế độ Thạc sĩ / PhD — lấp đầy (30/12/2026)
- 47 chương trình; mọi nước có viện nghiên cứu (38 nước) đều có ít nhất một chương trình. Thêm site Serbia (Belgrade, đối tác MASS) chỉ trong chế độ Thạc sĩ / PhD.
- Một số học phí lấy từ Mastersportal / TopUniversities / Hotcourses / masterstudies (đã ghi "cần kiểm tra"): KU Leuven, Alcalá, UCD, Bucharest, Bern, NCU, USTH, Newcastle.
- Chương trình liên quan gián tiếp (cần người xem lại phạm vi): Bucharest (Astrophysics and Applications), UPJŠ Košice (PhD Physics), Karazin (space radiophysics), Akdeniz (ngôn ngữ chưa rõ), HSE–IKI (tiếng Nga).
- Vẫn còn nhiều ô "Chưa rõ" ở học phí / hạn nộp của chương trình Mỹ và châu Á.

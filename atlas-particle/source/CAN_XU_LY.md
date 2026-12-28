# Các trang bị chặn hoặc không có danh sách — cần xử lý sau

Cập nhật: 18/12/2026. File này ghi lại những nơi không lấy được danh sách thành viên trực tiếp từ website của viện, cách đã dùng để đi vòng, và việc còn lại để bạn tự xử lý.

## Quy tắc chung (áp dụng cho mọi nước, kể cả các nước làm sau)

1. **Thử đọc bằng trình duyệt trước.** Nhiều trang tải danh sách bằng JavaScript hoặc chặn truy cập bằng lệnh; mở bằng trình duyệt thật thường đọc được (ví dụ Bern, ETH, ITP Heidelberg, TP1 Siegen, Lancaster, UCL, LLR).
2. **Tìm nguồn chính thức khác của chính trường đó:** danh bạ khoa, trang People của từng nhóm, trang "Who we are", trang của ghế giáo sư (Lehrstuhl), trang dự án tiến sĩ.
3. **Nếu vẫn không có, dựng lại từ INSPIRE-HEP** (cơ sở dữ liệu công khai của ngành vật lý hạt): lấy những người ghi đơn vị đó làm nơi công tác trên ít nhất 2 bài báo trong 18 tháng gần nhất, chức danh lấy từ hồ sơ INSPIRE nếu có. Trường `scope` của viện ghi rõ khi dùng cách này, và `src` trỏ tới câu truy vấn INSPIRE.
4. **Không vượt qua** trang kiểm tra chống bot, Cloudflare, trang đăng nhập hay mục "accès interne". Những chỗ đó được ghi vào bảng dưới.
5. Danh sách dựng từ INSPIRE có hạn chế: thiếu người mới đến hoặc chưa có bài báo (nhất là nghiên cứu sinh năm đầu), có thể còn người vừa rời đi, tên viết tắt giữ nguyên như trên bài báo, nhiều người để "nguồn không phân loại" vì hồ sơ INSPIRE không ghi chức danh.
6. **Thuật ngữ chuyên ngành giữ nguyên tiếng Anh** (liquid argon, dark matter, Standard Model, string theory, tracker…), tên cơ quan dùng tên chính thức. Sau khi thêm hoặc sửa file một nước, chạy `python3 tools/en_terms.py countries` trước khi build; gặp thuật ngữ mới thì thêm vào danh sách `TERMS` trong script.

## Bảng theo nước

Cột "Tình trạng": ✅ đã lấy đủ bằng cách khác · 🟡 đã bổ sung một phần (INSPIRE hoặc nguồn phụ), cần bạn kiểm tra · 🔴 vẫn bị chặn, chưa có cách.

### Thụy Sĩ (CHE)

| Viện | Trang gặp vấn đề | Vấn đề | Đã làm | Tình trạng | Việc còn lại |
|---|---|---|---|---|---|
| Đại học Bern (LHEP, ITP) | lhep.unibe.ch/about_us/people, itp.unibe.ch/about_us/people | Danh sách tải bằng JavaScript | Đọc bằng trình duyệt, lấy đủ danh sách | ✅ | — |
| ETH Zürich (IPA) | ipa.phys.ethz.ch/the-institute/people.html | Danh sách cả viện (gồm cả thiên văn), không ghi nhóm hay chức danh | Đọc trang People của từng nhóm vật lý hạt (Dissertori, Wallny, LEAP, Rubbia, Sgalaberna, Crivelli, Kirch, Soter) | 🟡 | Trang nhóm chỉ ghi "Dr." hoặc không có học vị; chưa tách được biên chế, postdoc, nghiên cứu sinh và nhân viên kỹ thuật |
| ETH Zürich (ITP) | itp.phys.ethz.ch/people/alph.html | Danh sách cả viện không ghi nhóm (lẫn vật lý chất rắn, thông tin lượng tử) | Chỉ giữ người có bài hep-ph/hep-th/hep-lat trên INSPIRE | 🟡 | Có thể thiếu thành viên các nhóm Anastasiou, Gehrmann-De Ridder, Beisert, Gaberdiel, Senatore, Krstic Marinkovic; cần hỏi viện hoặc tìm trang nhóm riêng |

### Đức (DEU)

| Viện | Trang gặp vấn đề | Vấn đề | Đã làm | Tình trạng | Việc còn lại |
|---|---|---|---|---|---|
| HU Berlin | www.physik.hu-berlin.de (mọi trang nhóm) | Trang kiểm tra chống bot ("Making sure you're not a bot") | Dựng lại từ INSPIRE (ATLAS, SHiP/SND@LHC, IceCube, lý thuyết) | 🟡 | Mở trang bằng tay để lấy danh sách chính thức; chưa tách thành viên lý thuyết theo từng nhóm |
| Heidelberg (ITP) | thphys.uni-heidelberg.de | Trước đây trả 403 khi đọc bằng lệnh | Đọc bằng trình duyệt được; danh sách viện không ghi nhóm nên chọn người có bài hep trên INSPIRE | 🟡 | Có thể thiếu nghiên cứu sinh chưa có bài báo |
| Siegen (TP1) | tp1.physik.uni-siegen.de | Địa chỉ cũ chuyển hướng về trang chung | Tìm ra website mới của nhóm, lấy đủ danh sách | ✅ | — |
| Würzburg (ATLAS) | physik.uni-wuerzburg.de/en/pid/ | Nhóm ATLAS nằm trong Ghế Vật lý và Giáo học pháp, lẫn với người làm giáo học pháp | Đối chiếu danh sách ghế với tác giả ATLAS trên INSPIRE | 🟡 | Kiểm tra chức danh của Borkar, Maiza, Böhm, Klein, Swirski |
| Wuppertal, Dortmund, Dresden, Freiburg, LMU, TUM, Mainz, Münster | trang từng nhóm | Không bị chặn, chỉ là chưa tra hết các nhóm nhỏ | — | ⏳ | Có thể làm tiếp nếu cần (không thuộc diện bị chặn) |

### Pháp (FRA)

| Viện | Trang gặp vấn đề | Vấn đề | Đã làm | Tình trạng | Việc còn lại |
|---|---|---|---|---|---|
| CEA Irfu DPhP (Saclay) | irfu.cea.fr | Trình duyệt và lệnh đều không mở được trang (bị từ chối hoặc lỗi mạng) | Dựng lại từ INSPIRE ("IRFU, Saclay", lọc theo thí nghiệm vật lý hạt) | 🟡 | Mở irfu.cea.fr/dphp bằng tay để lấy danh sách các phòng thí nghiệm (Ast, LHC, neutrino…) |
| LAPP (Annecy) | lapp.in2p3.fr/recherche/* | Mục "Membres de l'équipe (accès interne)" chỉ cho nhân viên | Dựng lại ATLAS/FCC, LHCb, neutrino từ INSPIRE | 🔴/🟡 | Cần tài khoản nội bộ hoặc hỏi phòng thí nghiệm để có danh sách chính thức |
| LPNHE (Paris) | Danh bạ IN2P3 | Chỉ mở cho nhân viên CNRS | ATLAS theo ảnh tập thể; LHCb, neutrino, vật chất tối từ INSPIRE | 🟡 | Các nhóm thiên văn và vũ trụ học chưa có thành viên (cố ý bỏ) |
| LPSC (Grenoble) | Danh bạ IN2P3 | Chỉ mở cho nhân viên CNRS | Bổ sung nhóm ATLAS từ INSPIRE | 🟡 | — |
| IJCLab (Orsay) | www.ijclab.in2p3.fr, phe.ijclab.in2p3.fr; danh bạ IN2P3 | Trình duyệt không mở được website; danh bạ chỉ mở nội bộ | Bổ sung ATLAS, LHCb, neutrino, sự kiện hiếm từ INSPIRE | 🟡 | Nhóm Belle II, ILC, DeLLight chưa có thành viên; thử mở lại website sau |
| LLR (Palaiseau) | llr.in2p3.fr/language/en/directory | Các trang cuối danh bạ không tải được trước đây | Đọc lại bằng trình duyệt, bổ sung đủ họ S–Z | ✅ | — |
| IPhT (Saclay) | ipht.fr | Trang nhóm chỉ ghi nhà nghiên cứu biên chế; nhóm dây và biên độ chưa đăng danh sách | Bổ sung postdoc, nghiên cứu sinh và nhóm dây/biên độ từ INSPIRE | 🟡 | — |
| CNRS/IN2P3 nói chung | annuaire IN2P3 | Chỉ mở cho nhân viên CNRS | — | 🔴 | Áp dụng cho mọi phòng thí nghiệm IN2P3 khác khi làm tiếp |

### Anh (GBR)

| Viện | Trang gặp vấn đề | Vấn đề | Đã làm | Tình trạng | Việc còn lại |
|---|---|---|---|---|---|
| Royal Holloway | pure.royalholloway.ac.uk | Cổng Pure đặt kiểm tra chống bot | Dựng lại từ INSPIRE (ATLAS/FASER, neutrino, vật chất tối, lý thuyết) | 🟡 | Mở cổng Pure bằng tay để kiểm tra chức danh |
| UCL | trang HEP People | Nhóm chỉ đăng đầu mối liên hệ | Dùng danh bạ Khoa Vật lý và Thiên văn (cột nhóm "High Energy Physics") | 🟡 | Danh bạ khoa không có nghiên cứu sinh; mới bổ sung 6 người từ INSPIRE |
| Bristol | research-information.bris.ac.uk | Cổng Pure đặt Cloudflare; trang nhóm chỉ có wiki nội bộ | Dựng lại từ INSPIRE (LHCb/BESIII, CMS, DUNE/LZ) | 🔴/🟡 | Mở cổng Pure bằng tay để lấy danh sách chính thức |
| Lancaster | danh bạ Khoa Vật lý | Danh bạ có chức danh nhưng không ghi nhóm | Đối chiếu danh bạ với tác giả INSPIRE | 🟡 | Nghiên cứu sinh chưa có bài báo có thể bị thiếu |
| Birmingham | trang nhóm | Trình duyệt bị từ chối | Đã dùng bản lưu qua WebFetch (trước đó) | ✅ | — |
| Imperial (Salam Centre), Liverpool (Theoretical Physics) | trang People của nhóm | — | Đã bổ sung đầy đủ (12/2026) | ✅ | — |
| King's College London (EPAP) | epap.nms.kcl.ac.uk | Website riêng của nhóm trả lỗi 403 | Dùng trang nhóm trên kcl.ac.uk (đủ cán bộ, postdoc, nghiên cứu sinh) | ✅ | — |
| Southampton (SHEP, string theory) | trang "Our people" của SHEP | Không liệt kê postdoc, nghiên cứu sinh; nhóm string theory ở Mathematical Sciences không có trang thành viên | Bổ sung từ INSPIRE | 🟡 | Tách chính xác người thuộc Physics hay Mathematical Sciences |
| Swansea (PPCT) | trang nhóm | Danh sách cán bộ có vẻ cũ (còn tên Simon Hands, nay ở Liverpool); không có postdoc, nghiên cứu sinh | Bỏ Hands, bổ sung từ INSPIRE | 🟡 | Kiểm tra lại danh sách cán bộ |
| Plymouth (lý thuyết) | — | Không tìm thấy trang thành viên | Dựng hoàn toàn từ INSPIRE | 🟡 | Tìm trang chính thức của nhóm |
| Brunel (CMS) | hướng dẫn cho nghiên cứu sinh | Trang không ghi nghiên cứu sinh | Bổ sung từ INSPIRE | 🟡 | — |

### Ý (ITA)

| Viện | Trang gặp vấn đề | Vấn đề | Đã làm | Tình trạng | Việc còn lại |
|---|---|---|---|---|---|
| Genova (DIFI, INFN) | difi.unige.it | Trang thí nghiệm không hiện danh sách thành viên | Dựng lại từ INSPIRE (ATLAS, CMS/LHCb, neutrino/KM3NeT, lý thuyết) | 🟡 | — |
| L'Aquila | dsfc.univaq.it | Trang nhóm chỉ ghi người liên hệ | Bổ sung từ INSPIRE (vật chất tối, lý thuyết) | 🟡 | — |
| Milano (Statale) | phd.fisica.unimi.it | Không có danh sách nhóm thực nghiệm | Bổ sung ATLAS, LHCb, neutrino, AEgIS và thành viên lý thuyết từ INSPIRE | 🟡 | Đã cố bỏ người của Milano-Bicocca cùng ghi INFN Milano; nên kiểm tra lại |
| Napoli | fisica.unina.it | Trang Sezione chỉ ghi người điều phối | Bổ sung ATLAS, neutrino/KM3NeT/SND, lý thuyết từ INSPIRE | 🟡 | Nhóm CMS Napoli chưa đưa vào; danh sách SND@LHC/SHiP đã lọc bớt kỹ sư và người chỉ ghi Napoli là đơn vị phụ |
| LNF (Frascati) | lnf.infn.it | Các nhóm thực nghiệm chưa có danh sách | Bổ sung ATLAS (kể cả nhóm Cosenza), LHCb, CMS, kaon/SIDDHARTA-2/NA62/PADME, neutrino/Mu2e từ INSPIRE | 🟡 | — |
| Padova, Sapienza | — | Không bị chặn, chỉ thiếu postdoc/NCS trên trang nguồn | — | ⏳ | — |

### Hà Lan (NLD)

| Viện | Trang gặp vấn đề | Vấn đề | Đã làm | Tình trạng | Việc còn lại |
|---|---|---|---|---|---|
| Nikhef | nikhef.nl/en/contact/find-an-employee | Danh bạ đủ người theo department nhưng không ghi chức danh | Ghi trưởng chương trình theo trang từng chương trình; người khác để "không ghi chức danh" | 🟡 | Bổ sung chức danh (giáo sư, postdoc, nghiên cứu sinh) nếu tìm được nguồn |
| UvA (ITFA, GRAPPA) | iop.uva.nl/itfa/themes | Trang theme không hiện danh sách thành viên; danh sách PhD của IoP không tách mảng | Cán bộ theo trang Staff; postdoc, nghiên cứu sinh và GRAPPA từ INSPIRE | 🟡 | Kiểm tra lại thành viên GRAPPA |
| Utrecht (ITP) | trang People của ITP | Postdoc và nghiên cứu sinh không ghi mảng | Chỉ giữ người có bài hep trên INSPIRE | 🟡 | — |
| Leiden (Instituut-Lorentz) | trang Members nhóm Boiarskyi | Chỉ ghi trưởng nhóm | Bổ sung từ INSPIRE | 🟡 | — |
| Groningen (VSI), Radboud (HEP) | — | — | Lấy đủ từ trang People / Members | ✅ | — |
| VU Amsterdam, Maastricht | — | Nhóm hạt của VU nằm trong Nikhef; Maastricht chủ yếu làm gravitational waves | Không tạo mục riêng | ⏳ | — |

### Bỉ (BEL)

| Viện | Trang gặp vấn đề | Vấn đề | Đã làm | Tình trạng | Việc còn lại |
|---|---|---|---|---|---|
| KU Leuven (ITF) | itf.fys.kuleuven.be | Trình duyệt không mở được, công cụ fetch cũng không tải được (12/2026) | Dựng lại nhóm High Energy Physics and Relativistic Field Theory và nhóm gravitational waves từ INSPIRE | 🔴 | Mở trang People của ITF bằng tay, bổ sung postdoc/NCS và chức danh |
| ULB (PTM) | ptm.ulb.be | Trang báo lỗi 500 | Lấy danh sách từ bản lưu của trang Information (không rõ ngày lưu) | 🟡 | Kiểm tra lại khi trang hoạt động |
| UGent (thực nghiệm) | ugent.be (trang khoa) | Nhóm Experimental Particle Physics and Gravity không có trang thành viên | Giáo sư theo trang khoa; thành viên khác từ INSPIRE | 🟡 | Kiểm tra lại thành viên IceCube/Virgo |
| UAntwerpen | trang PPG Members | Không ghi chức danh | Giáo sư theo trang "Courses given by members" | 🟡 | — |
| IIHE (ULB-VUB), ULB PhysTh, VUB Theory, UCLouvain CP3, UMONS | — | — | Lấy đủ từ trang thành viên chính thức | ✅ | — |
| ULiège, UMONS (Physique Nucléaire et Subnucléaire) | — | Không có nhóm vật lý hạt năng lượng cao rõ ràng | Không tạo mục riêng | ⏳ | — |

### Tây Ban Nha (ESP)

| Viện | Trang gặp vấn đề | Vấn đề | Đã làm | Tình trạng | Việc còn lại |
|---|---|---|---|---|---|
| IFIC (Valencia) | webific.ific.uv.es/web/personal | Danh bạ có tên và chức danh nhưng không ghi nhóm; "Contratado de proyecto" gộp cả postdoc và nghiên cứu sinh | Xếp nhóm theo INSPIRE (collaboration/arXiv) và chỉnh tay; bỏ người không khớp INSPIRE | 🟡 | Kiểm tra lại người bị bỏ và chức danh postdoc/NCS |
| IGFAE (Santiago) | igfae.usc.es/igfae/en/staff | Trang Staff không ghi research programme | Xếp nhóm theo INSPIRE; bỏ người không xác định được lĩnh vực (nhiều nghiên cứu sinh) | 🟡 | Đối chiếu với trang từng research programme |
| ICCUB (Barcelona) | icc.ub.edu/people | Nhiều hồ sơ không ghi "Field of Research" | Bổ sung bằng INSPIRE; bỏ người không xác định được lĩnh vực | 🟡 | — |
| CIEMAT, Granada (CAFPE), Zaragoza (CAPA), Oviedo, UAM (thực nghiệm), UCM (IPARCOS) | trang chính thức của từng viện | Chưa tìm được trang thành viên theo nhóm có thể đọc | Dựng lại hoàn toàn từ INSPIRE, không có chức danh | 🔴 | Tìm trang thành viên chính thức (CAPA, CAFPE, IPARCOS, nhóm CMS Oviedo, CIEMAT Dpto. Investigación Básica) |
| IFT (Madrid), IFAE (Bellaterra), IFCA (Santander) | — | — | Lấy đủ từ trang thành viên chính thức | ✅ | IFT không ghi chức danh biên chế của từng researcher |
| CIEMAT, UCM (gamma-ray, cosmology), IFIC/IGFAE (nuclear) | — | Ngoài phạm vi vật lý hạt | Không đưa vào | ⏳ | Quyết định có thêm MAGIC/CTAO hay không (IFAE đã có nhóm gamma-ray) |

### Áo (AUT)

| Viện | Trang gặp vấn đề | Vấn đề | Đã làm | Tình trạng | Việc còn lại |
|---|---|---|---|---|---|
| MBI (ÖAW; trước là HEPHY và SMI) | oeaw.ac.at/mbi/das-institut/mitarbeiterinnen | Danh bạ có chức danh nhưng không ghi nhóm | Xếp nhóm theo "Gruppenleiter" và INSPIRE; 21 người không xếp được để ở mục "Thành viên chưa xác định nhóm" | 🟡 | Xếp nốt nhóm cho mục này (nhiều khả năng là Precision Experiments/Exotic Atoms và Detector Development) |
| TU Wien (ITP) | itp.tuwien.ac.at (wiki) | Trang nhóm là bản sửa cũ; không tách nghiên cứu sinh/thạc sĩ | Dùng nguyên danh sách | 🟡 | Đối chiếu với tuwien.at/en/phy/itp/members |
| University of Vienna | particle.univie.ac.at/members | Chỉ đọc được bản lưu (10/2026) | Đối chiếu thêm trang staff của khoa | 🟡 | — |
| Innsbruck, Graz | — | — | Lấy đủ từ trang Staff/Team; bổ sung vài người từ INSPIRE | ✅ | — |
| Atominstitut TU Wien, Linz, Salzburg | — | Chủ yếu là neutron/nuclear hoặc không có nhóm vật lý hạt | Không đưa vào | ⏳ | — |

### Bồ Đào Nha (PRT)

| Viện | Trang gặp vấn đề | Vấn đề | Đã làm | Tình trạng | Việc còn lại |
|---|---|---|---|---|---|
| CFTP (IST, Lisboa) | cftp.tecnico.ulisboa.pt | Lỗi chứng chỉ TLS (ERR_CERT_AUTHORITY_INVALID), trình duyệt không mở được; không vượt qua | Dựng lại từ INSPIRE, không có chức danh | 🔴 | Mở trang People của CFTP bằng tay (khi chứng chỉ được sửa) và bổ sung chức danh, postdoc, nghiên cứu sinh |
| LIP (Lisboa, Coimbra, Minho) | — | Tab "Pessoas" chỉ ghi Investigador/Estudante, không ghi chức danh học thuật | Lấy đủ thành viên hiện tại từ trang từng nhóm | ✅ | — |
| CENTRA/GRIT (IST), Porto, Aveiro | — | Chủ yếu là gravitation/cosmology | Không đưa vào | ⏳ | Quyết định có thêm gravitation hay không |

### Ba Lan (POL)

| Viện | Trang gặp vấn đề | Vấn đề | Đã làm | Tình trạng | Việc còn lại |
|---|---|---|---|---|---|
| AGH, Jagiellonian, University of Warsaw, NCBJ, Warsaw Univ. of Technology, Wrocław, Silesia (Katowice), Łódź, Kielce | trang chính thức của từng khoa/viện | Chưa tìm và đọc trang thành viên theo nhóm (làm nhanh bằng INSPIRE để phủ cả nước) | Dựng lại từ INSPIRE, xếp nhóm theo collaboration/arXiv; không có chức danh | 🔴 | Đối chiếu từng viện với trang thành viên chính thức (ví dụ fuw.edu.pl, ncbj.gov.pl, fis.agh.edu.pl, fais.uj.edu.pl, ift.uni.wroc.pl) để thêm chức danh và người còn thiếu |
| IFJ PAN (Kraków) | ifj.edu.pl (trang Team từng department) | Người ghi "M.Sc." có thể là nghiên cứu sinh hoặc kỹ sư; NZ12 (gamma-ray) không liệt kê thành viên | Lấy đủ từ trang department, chức danh theo học vị | 🟡 | Bổ sung thành viên NZ12 |
| Nuclear physics (IFJ NZ22/NZ24, UJ few-nucleon, J-PET, HADES), GSI-affiliated ALICE members ở Wrocław | — | Ngoài phạm vi hoặc đơn vị phụ | Không đưa vào | ⏳ | — |

### Cộng hòa Séc (CZE)

| Viện | Trang gặp vấn đề | Vấn đề | Đã làm | Tình trạng | Việc còn lại |
|---|---|---|---|---|---|
| CTU Prague (FNSPE, IEAP), NPI Řež, Palacký Olomouc | trang chính thức từng khoa/viện | Chưa đối chiếu với trang thành viên | Dựng lại từ INSPIRE, không có chức danh | 🔴 | Đối chiếu với fjfi.cvut.cz, utef.cvut.cz, ujf.cas.cz, upol.cz |
| FZU (Division of Elementary Particle Physics) | fzu.cz (People theo department) | Chỉ có học vị và chức năng quản lý, không tách postdoc/NCS | Lấy đủ 5 department | 🟡 | — |
| Charles University (IPNP) | mff.cuni.cz department 114 | Gồm cả nuclear physics, không tách nhóm | Lấy đủ theo hạng mục của khoa | ✅ | Tách nhóm nếu cần |
| Masaryk (Brno), Silesian (Opava), UTF Charles | — | Chủ yếu gravitation/astrophysics | Không đưa vào | ⏳ | — |

### Thụy Điển (SWE)

| Viện | Trang gặp vấn đề | Vấn đề | Đã làm | Tình trạng | Việc còn lại |
|---|---|---|---|---|---|
| Stockholm University (Fysikum, OKC), Nordita, Chalmers | su.se (trang division trả 404), nordita.org, chalmers.se | Chưa tìm được danh sách thành viên theo nhóm đọc được | Dựng lại từ INSPIRE, không có chức danh | 🔴 | Đối chiếu với danh bạ Fysikum (su.se/department-of-physics/about-the-department/contact) và trang People của Nordita |
| KTH | kth.se/directory/s/sh/shr | Division gộp medical imaging, danh bạ không ghi nhóm | Bỏ các thành viên medical imaging đã biết | 🟡 | Kiểm tra nghiên cứu sinh |
| Lund, Uppsala (HEP, Theoretical Physics) | — | Lund gộp cả nuclear physics | Lấy đủ từ danh bạ chính thức | ✅ | — |

### Đan Mạch (DNK)

| Viện | Trang gặp vấn đề | Vấn đề | Đã làm | Tình trạng | Việc còn lại |
|---|---|---|---|---|---|
| Niels Bohr Institute | ku.dk/nbi/en/employees | Danh bạ có chức danh nhưng không ghi section | Thành viên từ INSPIRE, chức danh đối chiếu danh bạ; người không có trong danh bạ để "chưa rõ" | 🟡 | Đối chiếu với trang từng section (Experimental Subatomic Physics, NBIA, Theoretical Particle Physics and Cosmology) |
| University of Southern Denmark (Odense) | sdu.dk | Chưa đối chiếu trang chính thức | Dựng lại từ INSPIRE | 🔴 | Đối chiếu trang Quantum Theory Center / CP3 |
| Aarhus University | — | Không thấy nhóm vật lý hạt hoạt động trên INSPIRE | Không đưa vào | ⏳ | — |

## Na Uy (NOR) — kiểm tra 2026-12-20
- 🟡 University of Oslo: thành viên dựng từ INSPIRE, chức danh lấy từ danh sách Academic staff (không ghi section) → nhiều người "chưa rõ chức danh". Trang nhóm HEP/Theory không liệt kê thành viên đầy đủ.
- 🟡 University of Bergen, NTNU, University of Stavanger: chỉ có INSPIRE (coverage limited); chưa tìm được trang thành viên nhóm có thể đọc.

## Phần Lan (FIN) — kiểm tra 2026-12-20
- 🟢 Helsinki Institute of Physics: đầy đủ từ HIP People Directory.
- 🟡 University of Jyväskylä: chỉ thành viên các dự án HIP ở Jyväskylä; chưa đối chiếu danh bạ khoa Vật lý.
- ⚪ University of Turku, University of Oulu: chủ yếu astroparticle/astronomy (MAGIC, CTAO, EHT) → để cho atlas thiên văn, chưa đưa vào.

## Ireland (IRL) — kiểm tra 2026-12-20
- 🔴 DIAS School of Theoretical Physics (https://www.dias.ie/stp/stp-people/): chuyển sang trang bot challenge "videur-challenge" → không vượt qua; hiện dùng INSPIRE (không chức danh). Cần bạn mở trang và gửi danh sách.
- 🟡 UCD Experimental Particle Physics: chỉ trưởng nhóm có chức danh; danh sách Research Staff & Graduate Students của UCD không ghi nhóm.
- 🟡 Maynooth University (Theoretical Physics): chỉ INSPIRE.
- ⚪ University of Galway, University College Cork, DCU: chủ yếu astroparticle (VERITAS, H.E.S.S.) → chưa đưa vào.

## Hy Lạp (GRC) — kiểm tra 2026-12-20
- 🟡 NCSR Demokritos INPP: trang People Grid phân trang lỗi (các trang lặp lại), chỉ đọc được một phần chức danh; không ghi nhóm.
- 🟡 NTUA, NKUA (Athens), AUTh, Ioannina, Crete (CCTP), Patras: chỉ INSPIRE, chưa đối chiếu trang khoa.
- ⚪ University of the Aegean, Hellenic Open University, University of Thessaly: thành viên đã có ở các trường khác (ATLAS) → không tạo mục riêng.

## Hungary (HUN) — kiểm tra 2026-12-20
- 🟡 Wigner RCP: trang nhóm chỉ ghi trưởng nhóm (trừ nhóm REGARD); thành viên còn lại từ INSPIRE.
- 🟡 ELTE, University of Debrecen, ATOMKI: chỉ INSPIRE.
- ⚪ BME, MATE (Gyöngyös), Szeged: rất ít bài hoặc trùng người với Wigner/ELTE → không tạo mục riêng.

## Đợt làm tự động 2026-12-20 (Trung Âu, Balkan, Baltic, Đông Âu, Kavkaz) — CHỈ INSPIRE
Các nước sau được dựng hoàn toàn từ INSPIRE-HEP (≥2 bài từ 06/2025, xếp nhóm theo collaboration/arXiv), chưa đối chiếu trang nhân sự chính thức, không có chức danh. Trên bản đồ, coverage "limited" hiển thị màu xanh đậm như "đủ danh sách" (theo logic template hiện có) — cần lưu ý khi đọc.
- 🟡 Slovakia (SVK): Comenius, IEP SAS, UPJŠ, TUKE, IP SAS.
- 🟢 Slovenia (SVN): JSI F9 đã đủ theo trang Staff (có chức danh). 🟡 JSI F1 (theory) và University of Ljubljana: chỉ INSPIRE.
- 🟢 Croatia (HRV): Ruđer Bošković Laboratory for Particle Physics đã đủ, có chức danh. 🟡 Division of Theoretical Physics: chỉ đọc được trang 1 (A–I) của danh sách Employees, phân trang không truy cập được. 🟡 University of Zagreb, University of Split: chỉ INSPIRE.
- 🔴 NICPB (Estonia): trang nhóm HEP trả 404 (kbfi.ee/hep).
- 🟡 Serbia (SRB): Institute of Physics Belgrade, Vinča, University of Belgrade.
- 🟡 Bulgaria (BGR): INRNE-BAS, Sofia University.
- 🟡 Romania (ROU): IFIN-HH, ISS, University of Bucharest, POLITEHNICA Bucharest, West University of Timișoara, INCDTIM Cluj.
- 🟡 Lithuania, Latvia, Estonia, Iceland, Cyprus, Montenegro, Bosnia and Herzegovina, Ukraine, Belarus, Georgia, Armenia: như trên.
- ⚠️ Belarus: NC PHEP (Minsk, nhóm CMS/ATLAS) không có bài dưới ICN của mình từ 06/2025 (hợp tác CERN với Belarus chấm dứt 2024) → chưa có mục NC PHEP.
- ⚠️ Armenia (AANL): danh sách CMS trên INSPIRE lẫn nhiều tác giả nước ngoài chỉ ghi AANL làm affiliation phụ; tôi chỉ giữ 3 người Armenia — cần kiểm tra lại.
- ⚠️ Ukraine: Bogolyubov ITP (Kyiv) không có bài dưới ICN "Kiev, Inst. Theor. Phys." từ 06/2025 — có thể dùng ICN khác.
- ⚪ Không có nhóm vật lý hạt đáng kể trên INSPIRE (≥2 bài): Luxembourg, Malta, Moldova, Albania, North Macedonia, Kosovo, Andorra, Monaco, Liechtenstein, San Marino.
- ⚪ Bỏ các trường nhỏ (≤2 người hoặc trùng người): University of Maribor, Nova Gorica (SVN); Rijeka (HRV); Iași, Brașov, Craiova (ROU); Latvia U.; Kharkiv National University (UKR).

## Nga (RUS) và Thổ Nhĩ Kỳ (TUR) — 2026-12-20, CHỈ INSPIRE
- 🟡 Nga: JINR, INR RAS, NRC KI–ITEP, NRC KI–IHEP (Protvino), NRC KI–PNPI, SINP MSU, LPI RAS, MEPhI, Steklov, SPbU — chỉ INSPIRE, chưa đối chiếu trang viện.
- ⚠️ JINR: chỉ quét 240 bài gần nhất (JINR có rất nhiều bài) → danh sách rất thiếu; nhiều tác giả CMS ghi JINR là affiliation phụ.
- ⚠️ SINP MSU: INSPIRE gán nhầm danh sách ALICE (người Czech) và SND (người BINP) → đã bỏ.
- ⚪ Chỉ làm phần châu Âu của Nga: BINP và Novosibirsk State U., Tomsk (châu Á) chưa đưa vào.
- 🟡 Thổ Nhĩ Kỳ: Boğaziçi, Istanbul U., ITU, METU, Ankara U. (kèm TOBB ETU), Çukurova — chỉ INSPIRE. Bỏ các trường nhỏ (Gaziantep, Adıyaman, Kafkas…): chủ yếu là tác giả CMS/ATLAS rải rác.
- ⚠️ Ghép tên trùng: Saleh Sultansoy/Salekh Sultanov, Emine Gurpinar (Guler), Ebru Uslan (Zorbakir), Ozlem (Sevinc) Kaya, (Veysi) Erkcan Özcan — đã gộp, cần kiểm tra.

## Đợt bổ sung chức danh 2026-12-20 (tối)
- 🟢 University of Warsaw (POL): chức danh từ danh bạ m.fuw.edu.pl/staff.html (Section of Particles and Fundamental Interactions, Chair of Theory of Particles and Elementary Interactions, Chair of Theory of Hadrons and Leptons). Gravitational waves unit vẫn chỉ INSPIRE.
- 🟡 AGH (POL): trang koidc.agh.edu.pl không có danh sách thành viên; hệ thống SkOs AGH tìm không ra đơn vị → giữ INSPIRE.
- 🟡 NCBJ (POL): trang mới chỉ có người liên hệ từng thí nghiệm; danh sách "Current employees" chỉ thấy cho phòng thiên văn → giữ INSPIRE.
- 🟢 Boğaziçi (TUR): chức danh giảng viên theo trang Full Time Faculty; các thành viên khác vẫn từ INSPIRE.
- Công cụ mới: tools/apply_roles.py + roles/*.tsv — gắn chức danh chính thức vào file chỉ có INSPIRE (khớp theo họ + chữ cái đầu tên, cả thứ tự đảo); người chính thức chưa có trong file được thêm vào unit theo gợi ý.
- Template: thêm màu xanh ngọc "Chỉ dữ liệu INSPIRE" cho coverage limited (bản sao cũ: template.bak.html).

## Rà soát toàn châu Âu — 2026-12-20 (tools/audit.py)
Đã sửa:
- Gộp tên một người viết hai kiểu (BEL, CHE, CZE, DEU, FRA, GBR, HUN, ITA, NLD, RUS — ~35 người), ví dụ Lea (Michaela) Caminada, Ingrid(-Maria) Gregor, Aurore Savoy(-)Navarro, Tamás (Ferenc) Csörgő. Công cụ: tools/unify_names.py.
- Xoá một dòng trùng "Thomas Williams" ở RAL PPD.
- Chỉnh toạ độ Nicosia (33.38, 35.15) và Santander (-3.85, 43.44) để chấm nằm trong đường biên.
Còn lại để bạn quyết định:
- ⚠️ Có thể là cùng người nhưng chưa chắc (không sửa): Michael/Michel Tytgat (BEL — có thể là 2 người: CMS Gent và lý thuyết ULB), Steve/Steven Jones (NLD), V./Viktor Matveev (RUS, INR vs JINR), I. G./Igor Alekseev (RUS, ITEP vs MEPhI), Gyorgy Bencze (HUN, Wigner và ATOMKI — đã gộp tên).
- ⚠️ Tỷ lệ "chưa rõ chức danh" ≥ 90%: ARM, BGR, BIH, BLR, CYP, EST, GEO, GRC, HUN, ISL, LTU, LVA, MNE, ROU, RUS, SRB, SVK, TUR, UKR (chỉ INSPIRE). Cao: HRV 71%, NOR 74%, POL 67%, CZE 46%, DNK 46%.
- ℹ️ Không phát hiện thuật ngữ bị Việt hoá, URL thiếu, đơn vị rỗng hay cơ quan không có đơn vị.

## Bắc Mỹ — Hoa Kỳ (USA) — 2026-12-23, CHỈ INSPIRE
- Giao diện mới: thanh chuyển vùng Châu Âu / Bắc Mỹ / Thế giới (index.html, bac-my.html, the-gioi.html). Bản đồ Mỹ dùng phép chiếu Albers USA, vẽ ranh giới 50 bang + DC (us-states.json từ us-atlas); bấm vào bang để lọc danh sách thành phố; danh sách thành phố xếp theo bang.
- 🟡 105 cơ quan (10 phòng thí nghiệm quốc gia + 95 trường) ở 96 thành phố — toàn bộ chỉ từ INSPIRE (≥2 bài từ 06/2025; ≥3 với Fermilab, SLAC, BNL, LBNL, JLab, UChicago), chưa có chức danh.
- ⚠️ Các phòng thí nghiệm lớn (Fermilab, SLAC, BNL, LBNL, JLab) chỉ quét ~320 bài gần nhất → thiếu nhiều người.
- ⚠️ Đã bỏ các danh sách gán nhầm: nhóm CMS của UIC (Illinois Chicago) bị gán vào "Chicago U."; ALICE của GSI ở Duke; ALICE của UNAM ở UNM; DarkSide (Cifarelli, Zichichi) ở Purdue; LZ trùng SLAC ở Stanford; các thành viên ALICE của Bergen ở ORNL.
- ⚪ Chưa làm: University of Illinois Chicago, Fermilab-affiliated small colleges, RPI (chỉ 2 người), SURF/South Dakota Mines, Canada, Mexico.
- 👥 Người Việt (theo tên, cần xác minh): Nhan Viet Tran, Hogan Nguyen (Fermilab), Duc Minh Hoang (MIT), Hang Thi Thuy Pham (Syracuse), Duong Hai Nguyen (Buffalo), Quynh Vuong (Rochester), Trung Le (Tufts), Vivan Nguyen (Northeastern), Lan Nguyen, V.C.L. Nguyen (UCSB), C. Nguyen (Rutgers), Brandon B. Le (UVA), D.D. Phan (UT Austin), Tai Huynh, Dat Quoc Tran (Houston), Minh Tuan Pham (Wisconsin), H.D.M. Le (Michigan State), Nguyen S. Phan (LANL), D. Nguyen (JLab), Eric Thong Thai Le (UC Irvine).

## Bắc Mỹ — Canada (CAN) — 2026-12-23, CHỈ INSPIRE
- Bản đồ chia theo 13 tỉnh/vùng lãnh thổ (ca-provinces.json, nguồn click_that_hood/Natural Earth), bấm tỉnh để lọc như Mỹ.
- 🟡 24 cơ quan, 18 thành phố, 715 người — chỉ INSPIRE (≥2 bài; TRIUMF ≥3), chưa có chức danh: TRIUMF, UBC, SFU, UVic, Alberta, Calgary, Regina, Saskatchewan, Manitoba, Winnipeg, Toronto, York, Perimeter, Waterloo, McMaster, Western, Carleton, Ottawa, Queen's, SNOLAB, Laurentian, McGill, Montréal, Sherbrooke.
- ⚠️ Nhiều người làm SNO+/DEAP/SuperCDMS ghi cùng lúc SNOLAB, Laurentian, Queen's, Carleton → xuất hiện ở nhiều cơ quan (đúng theo affiliation).
- ⚪ Không đưa vào (≤1 người hoặc không có bài hep): Laval, Lethbridge, Brandon, Concordia, Dalhousie, Guelph, Mount Allison, UNB.
- ℹ️ Vùng Toronto–Waterloo–Hamilton và Montréal–Ottawa dày đặc nên một số nhãn thành phố bị ẩn trên bản đồ (vẫn có trong danh sách bên phải).
- 👥 Người Việt (theo tên, cần xác minh): Hoang Dai Nghia Nguyen (McGill/Montréal, ATLAS), T. Bui (Manitoba, TUCAN).

## Sửa lỗi bản đồ + mở rộng toàn nước Nga — 2026-12-23
- Bản đồ thế giới: bỏ nhãn kéo ra ngoài (đường dẫn) cho nước nhỏ → hết rối ở châu Âu; nước nhỏ không nhãn trên trang Thế giới (xem ở trang Châu Âu).
- Bỏ lãnh thổ hải ngoại khỏi hình chính quốc trên bản đồ tổng quan (FRA: Guyane, Réunion…; NLD: Caribe; NOR: Svalbard; PRT/ESP: các đảo Đại Tây Dương; DNK). Bản đồ chi tiết từng nước không đổi.
- Nga: geometry/RUS.json cũ chỉ có phần châu Âu (cắt ở 62°E) → dùng rus-full.json (Natural Earth 1:50m, world-atlas) + phép chiếu conic cho bản đồ chi tiết.
- 🟡 Thêm 12 cơ quan Nga (chỉ INSPIRE): BINP (CMD-3, SND, VEPP-2000), Novosibirsk State U., Tomsk State U., Tomsk Polytechnic, Irkutsk State U. (TAIGA), FEFU Vladivostok, MIPT, HSE (nhóm LAMBDA/LHCb, Belle II), Landau ITP, Samara U., Southern Federal U., SPbPU. Tổng Nga: 22 cơ quan, 13 thành phố, 679 người.
- ⚠️ HSE và MIPT: INSPIRE lẫn nhiều tác giả ITEP/PNPI/JINR ghi HSE/MIPT làm affiliation phụ → chỉ giữ người không trùng.
- ⚪ Chưa có (không đủ bài): Kazan, Yaroslavl, Altai, Ural Federal U., Nizhny Novgorod, Krasnoyarsk, Omsk.

## Cách tự xử lý một dòng 🔴/🟡

1. Mở trang ở cột "Trang gặp vấn đề" bằng trình duyệt của bạn (qua bước kiểm tra chống bot nếu có).
2. Sao chép danh sách thành viên vào một file văn bản, hoặc gửi lại cho Claude để chuyển sang định dạng DSL.
3. Sửa file `countries/<MÃ NƯỚC>/<viện>.txt`: thay các dòng `pp:` dựng từ INSPIRE bằng danh sách chính thức, đổi `coverage:` thành `full` nếu đã đủ, và sửa `scope:`.
4. Build lại: `python3 tools/merge_country.py countries && node build.cjs && cp dist/index.html ../index.html` (chạy trong thư mục `atlas-particle/source`).

## Nhật Bản (JPN) — 2026-12-23
- Trang mới: `chau-a.html` (tab "Châu Á"), bản đồ chi tiết chia theo 47 tỉnh (prefecture), file hình `jp-prefectures.json`.
- 34 cơ quan, 25 thành phố, 958 dòng tên (877 người sau khi gộp trùng giữa các cơ quan). **Toàn bộ chỉ từ INSPIRE-HEP** (coverage: limited, không có chức danh). Chưa đối chiếu trang thành viên chính thức của KEK, ICRR, Kavli IPMU, ICEPP… → cần làm tiếp nếu muốn chức danh.
- Đã bỏ: KAGRA (gravitational waves), CTA (gamma-ray), LiteBIRD (CMB); người nước ngoài chỉ đồng affiliation (vd. MicroBooNE tại KEK, thành viên Super-K nước ngoài tại IPMU); Tokushima U. và Kyoto Sangyo U. (quá ít người particle physics).
- Cần kiểm tra:
  - Tên viết tắt có thể trùng người ở cơ quan khác: S. Abe / Shotaro Abe, K. Martens / Kai Martens, S. Chen / Shion Chen, K. Hamaguchi / Koichi Hamaguchi, K. Shimizu / Keito Shimizu, T. Kobayashi / Tatsuo Kobayashi (có thể là người khác — chưa gộp).
  - Nhiều người thuộc nhiều cơ quan theo INSPIRE (vd. Muneto Nitta: Hiroshima + Keio; Atsushi Hosaka: J-PARC + RIKEN + Kyushu) → xuất hiện ở nhiều nơi.
  - Tên có dạng Việt: T.V. Ngoc (Kyoto, Super-K/T2K), Duc Truyen Le (RIKEN, TH).
  - 'ShivaSankar K. A.' (Hokkaido) — định dạng tên lạ, giữ như INSPIRE.
- Fix giao diện: bỏ khung đen (focus outline) khi rê/bấm chuột vào nước (`.country:focus{outline:none}`); chỉ còn viền khi dùng phím Tab.

## Trung Quốc (CHN) — 2026-12-23
- Bản đồ chi tiết chia theo 31 tỉnh / thành phố trực thuộc trung ương (`cn-provinces.json`, từ Natural Earth 10m admin-1). Đã **bỏ polygon "Paracel Islands" (Hoàng Sa)** và các đảo nhỏ phía nam 18°N khỏi hình tỉnh. Đài Loan, Hồng Kông, Ma Cao không nằm trong CHN (sẽ làm riêng nếu cần).
- 40 cơ quan, 24 thành phố, 2.083 dòng tên — **chỉ từ INSPIRE-HEP** (coverage: limited, không chức danh), lấy mẫu ~240 bài gần nhất của mỗi cơ quan (IHEP: 400 bài, ngưỡng ≥4 bài).
- Đã bỏ: LHAASO, DAMPE, HERD (cosmic-ray / gamma-ray astronomy), AliCPT (CMB), KAGRA.
- Đã bỏ cả cơ quan: **UCAS Beijing** (gần như toàn bộ là đồng affiliation với IHEP/ITP → trùng), **Shanxi U.** (quá ít); danh sách PandaX của Beijing Normal U. (chủ yếu người SJTU đồng affiliation).
- USTC: đã lọc tay khoảng 40 tên thuộc quantum information / astrophysics bị INSPIRE gộp nhầm vào ATLAS/BESIII (do trùng họ + chữ đầu tên). Nên đối chiếu lại với trang Department of Modern Physics.
- Cần kiểm tra: nhiều người BESIII/JUNO xuất hiện ở cả IHEP và trường đại học (đồng affiliation thật); một số tên có thể bị gán nhầm cơ quan (vd. Bo-Qiang Ma, Qing-Hong Cao ở danh sách Zhengzhou). audit.py báo 367 "variant spellings" — phần lớn là trùng họ phổ biến (Zhang, Wang, Li…), không phải lỗi thật.
- Fix giao diện: tên thành phố trong danh sách không còn bị tên cơ quan đè lên; tên viết tắt (IHEP, IMP, ICRR, YITP, Kavli IPMU…) hiện đúng; chấm Nhật Bản/Trung Quốc thu nhỏ (pin 2.5 / 3), viền chấm co theo kích thước.

## Hàn Quốc (KOR) & Việt Nam (VNM) — 2026-12-27
- KOR: 26 cơ quan, 11 thành phố, 552 dòng tên; bản đồ chia 17 tỉnh/thành phố (`kr-provinces.json`, Natural Earth 10m). Chỉ INSPIRE-HEP (từ 06/2025, ≥2 bài), không chức danh.
  - Nhóm CMS và ALICE của Hàn Quốc dùng chung nhiều affiliation (SNU, University of Seoul, Kyungpook, Sejong, Pusan, Jeonbuk…) → nhiều người xuất hiện ở 2–3 trường. POSTECH và APCTP cũng trùng nhiều nhà lý thuyết.
  - Bỏ Gangneung-Wonju (chỉ 3 người, đều đồng affiliation nơi khác). Bỏ Johannes Albrecht khỏi Korea U. (affiliation phụ).
  - Có 2 tên dạng Việt ở COSINE/Kyungpook: Nguyen Thanh Luan, L.T. Truc.
- VNM: 7 cơ quan, 5 thành phố, 41 dòng tên (IOP-VAST, VNU-HUS, IFIRSE/ICISE Quy Nhơn, Phenikaa, Duy Tân, VNU-HCM US, Cần Thơ). Vì cộng đồng nhỏ nên lấy mốc từ 06/2023. Chưa có chức danh — nên đối chiếu trang IOP (iop.vast.vn), Phenikaa PIAS, ICISE.
  - Không chia tỉnh: dữ liệu Natural Earth còn theo 63 tỉnh cũ (trước sáp nhập 2025 thành 34 tỉnh) nên chưa dùng.
  - Đường viền Việt Nam chi tiết mới (`geometry/VNM.json`, gộp từ Natural Earth 10m admin-1), giữ nguyên nhãn Quần đảo Hoàng Sa và Trường Sa.
  - Cần kiểm tra: H.T. Hung (HUS) có thể là một người khác viết tắt; Cao H. Nam và Tran N. Hung có ở cả Phenikaa và Duy Tân.

## Chế độ "Chương trình thạc sĩ" — Pháp (2026-12-27)
- Dữ liệu: `programmes.json` (cùng cấu trúc với bản đồ thạc sĩ thiên văn HEO), kiểm tra bằng `programmes.cjs`, báo cáo nguồn tự sinh ở `PROGRAMMES-SOURCES.md`. Giao diện: `tools/prog_ui.html` (chèn vào template). Nút chuyển "Nghiên cứu / Chương trình thạc sĩ" cạnh thanh vùng; link `?mode=prog`.
- 14 chương trình có cơ sở ở Pháp: NPAC (Paris-Saclay/Paris Cité/Sorbonne), M1 General Physics Paris-Saclay, IP Paris HEP (dual degree ETH), ICFP Theoretical Physics (ENS-PSL), Strasbourg SAP/PSA, Grenoble PSC, Lyon 1 SUBA và COSMO, Clermont UP, Erasmus Mundus IMAPP (Clermont–Dortmund–Bologna), AMU IPhU "Particles & High Energy Universe", Montpellier CCP, Nantes RPS, Bordeaux NPU.
- 8 mục lấy lại từ dữ liệu HEO (đã kiểm tra 20/12/2026) và viết lại phần tóm tắt theo góc vật lý hạt; 6 mục bổ sung mới — cần kiểm tra lại.
- Chưa rõ, cần bạn kiểm tra: Lyon 1 SUBA (trang master đang bảo trì 27/12 → ngôn ngữ, học phí, hạn nộp chưa rõ); Montpellier CCP (ngôn ngữ, hạn); IMAPP (học phí, hạn khóa 2027, mức học bổng Erasmus Mundus); học bổng ICFP chưa rõ số tiền; NPAC: bỏ dòng "France Excellence 860 €/tháng" của HEO vì chưa xác nhận được trên trang chính thức.
- Vì IMAPP có cơ sở ở Dortmund và Bologna, ETH Zürich là đối tác của IP Paris HEP, nên Đức, Ý, Thụy Sĩ cũng được tô xanh ở chế độ thạc sĩ (mới chỉ có các chương trình liên kết này).
- (28/12) Thêm 6 chương trình: Caen NAC (+ Graduate School N2P), Erasmus Mundus NucPhys (Caen là đối tác Pháp; hạn khóa 2027-2029: 15/01/2027), Erasmus Mundus LASCALA (accelerators & lasers, Paris-Saclay), M2 GI PLATO (Paris-Saclay), ENS Lyon M2 Sciences de la Matière – Physics (chủ đề interactions fondamentales), Bordeaux Instrumentation Nucléaire (alternance). Tổng 20 chương trình ở Pháp. Nút "Nghiên cứu / Chương trình thạc sĩ" dời xuống ngay trên bản đồ.
- Chưa rõ: học phí/học bổng NucPhys và LASCALA khóa 2027; số tiền học bổng N2P; ngôn ngữ và hạn của Bordeaux Instrumentation Nucléaire và ENS Lyon. Không đưa vào: các master Ingénierie nucléaire (kỹ thuật lò phản ứng), Radioprotection / Physique médicale (không phải vật lý hạt).

## Chương trình thạc sĩ — mở rộng ra châu Âu (28/12/2026)
- Tổng 74 chương trình, 18 nước: FRA 22, DEU 18, ITA 8, ESP 6, SWE 5, CHE/AUT/NLD/BEL/GBR 3, FIN/HRV 2, ROU/CZE/NOR/POL/HUN/BGR 1 (đếm theo nước có cơ sở đào tạo).
- 24 mục lấy lại từ dữ liệu HEO (thiên văn) vì có astroparticle/particle physics: Helsinki PAPS, Bielefeld, FAU, Freiburg, HU Berlin, Innsbruck, Mainz, KIT, KTH, Münster, Radboud, RWTH, Siegen, TU Dortmund, Tübingen, TUM, UAB, UB, UCLouvain, Bucharest, Rijeka, Split, Utrecht, Würzburg. Phần tóm tắt của các mục này vẫn là văn bản HEO (nghiêng về thiên văn) — cần viết lại theo góc vật lý hạt.
- Mục mới (cần kiểm tra lại, nhiều trường "Chưa rõ" học phí/hạn): Bonn, Hamburg, Heidelberg, LMU/TUM TMP, ETH HEP, Genève, Padova, Bologna, Sapienza, Pisa, Pavia–Paris, Imperial QFFF, Durham PSC, QMUL, UvA/VU GRAPPA, Charles University, Valencia, UAM, Lund, Stockholm, Uppsala, Oslo, Jyväskylä, ULB, VUB, Wien, TU Wien, Warsaw, ELTE, Sofia.
- Chưa làm: Bồ Đào Nha, Ireland, Đan Mạch (NBI), Hy Lạp, Slovakia, Slovenia, Serbia, Baltic, Ukraine, Thổ Nhĩ Kỳ; Anh còn thiếu Edinburgh, Glasgow, Manchester, Cambridge Part III; Ý còn thiếu Milano, Torino, Genova, Trieste.
- (28/12, đợt 2) Thêm 10 chương trình: NBI Copenhagen, Aarhus, IST Lisboa (MEFT, LIP), Coimbra, Comenius Bratislava (Nuclear and Subnuclear Physics), Ljubljana (elementary particles and nuclei), NKUA Athens, Edinburgh MSc Particle and Nuclear Physics, Manchester MSc by Research, University of Georgia (nguồn chỉ là trang tổng hợp — cần trang chính thức). Tổng 84 chương trình, 24 nước.
- Không tìm được chương trình thạc sĩ riêng (chỉ có chuyên ngành trong master vật lý chung, chưa có trang chính thức rõ): Serbia (Belgrade – Department of Nuclear and Particle Physics), Lithuania (Vilnius: chọn môn trong các master vật lý chung), Estonia, Latvia, Ukraine, Ireland, Thổ Nhĩ Kỳ, Croatia (Zagreb), Síp, Iceland, Luxembourg, Malta, Montenegro, BiH, Armenia, Belarus.
- Baltic: dự án joint master EMPATRI (Riga TU, Latvia, Tartu, KTU, Vilnius) về particle physics & accelerator technologies đang được xây dựng — chưa mở tuyển, theo dõi sau.

## Chương trình thạc sĩ — Hoa Kỳ (28/12/2026)
- Ở Mỹ hầu như không có master riêng về vật lý hạt: đa số trường chỉ cấp MS trên đường làm PhD (vd. Stanford ghi rõ không có chương trình MS riêng). Đã thêm 9 MS có thể học như bằng cuối và có nhóm/nhánh hạt: SD Mines (gần SURF), Kansas, Tennessee, Syracuse, Florida Tech, Wayne State, NIU (accelerator, học bổng DOE CAST cùng IIT), Indiana/USPAS MS Beam Physics (KHÔNG nhận SV quốc tế), Michigan State ASET (FRIB).
- Hầu hết chưa rõ học phí và hạn nộp. Chưa thêm: các MS thường ở trường lớn (Fermilab/SLAC/BNL area: Chicago, UIUC, Columbia…) vì không tuyển MS riêng — cần quyết định có đưa vào không.

## Mỹ — PhD vào thẳng từ cử nhân (đợt 1, 28/12/2026)
- Đã thêm 10 mục scope `phd` (MIT, Harvard, Princeton, Stanford, Caltech, Berkeley, Chicago, UIUC, Michigan, UW–Madison), chấm màu teal; thành phố có cả thạc sĩ lẫn PhD (Chicago) màu "Cả hai".
- Thẻ PhD có thêm dòng GRE, Tiếng Anh, "Tài trợ / học phí" và nút "Xem nhóm nghiên cứu vật lý hạt ở …" chuyển sang chế độ Nghiên cứu.
- CHƯA RÕ, cần kiểm tra tay:
  - Michigan: trang lsa.umich.edu/physics trả lỗi khi tải → hạn nộp, GRE, tiếng Anh đều "Chưa rõ".
  - Princeton: ngày hạn nộp chính xác của Physics và chính sách GRE của khoa chưa xác nhận.
  - Caltech, UChicago, UIUC: hạn nộp chưa xác nhận; UChicago công bố yêu cầu Physics GRE theo từng năm.
  - Mức lương (stipend) cụ thể của từng trường chưa ghi; hiện chỉ ghi chung là "thường tài trợ toàn phần".
  - Chú ý: nhiều trường (Stanford, Berkeley, Harvard) đã chuyển sang BẮT BUỘC Physics GRE cho khóa 2027.

## Mỹ đợt 2–3, Canada, Châu Á (28/12/2026)
- Mỹ: tổng 42 mục PhD (thêm Columbia, NYU, Yale, Cornell, Penn, JHU, Duke, UCLA, UCSD, Maryland, Minnesota, Northwestern, BU, Brown, Stony Brook, Rochester, Pitt, Penn State, UCSB, UW, UT Austin, Texas A&M, Rutgers, Ohio State, Purdue, Florida, Michigan State, Notre Dame, WashU, FSU, Syracuse, Brandeis). Các mục MS cũ đã gắn cityId nghiên cứu.
  - Nhiều mục "Chưa rõ" về hạn nộp/tiếng Anh: NYU (chưa có trang tuyển sinh), Cornell, JHU, Duke, BU, Ohio State, Rutgers, Texas A&M, UT Austin, Michigan State (GRE), Notre Dame (GRE).
  - Penn: hạn 15/12 lấy từ FAQ cũ (2024), cần kiểm tra lại. Pitt: hạn 20/12/2024 (cũ).
- Canada (9 mục, MSc nghiên cứu có tài trợ): PSI (Perimeter/Waterloo), Toronto, UBC, McGill, Alberta, Carleton, Victoria, Queen's, Manitoba.
  - CHƯA làm: Montréal, Waterloo (ngoài PSI), McMaster, SFU, Regina, Saskatchewan, Laurentian, Sherbrooke, Calgary, York, Western.
  - UBC: hệ thống chưa cấu hình ngày hạn đợt tới.
- Nhật (6): GSGC Tokyo, SOKENDAI/KEK (PhD), Nagoya G30, Tohoku IGPAS, Tohoku GP-PU (track), Osaka IPC.
  - Kyoto: thạc sĩ Graduate School of Science KHÔNG dạy bằng tiếng Anh → không đưa vào.
- Hàn (3): KAIST, SNU, CUP-IBS/UST. Trung Quốc (3): IHEP/UCAS, TDLI (SJTU), Tsinghua Qiuzhen College (lĩnh vực cần kiểm tra lại).
  - CHƯA làm: USTC (có PhD Particle Physics and Nuclear Physics dạy bằng tiếng Anh theo topuniversities – cần nguồn chính thức), Peking U., IMP Lanzhou, Sun Yat-sen; Hàn: Kyungpook, Korea U., Yonsei.
- Việt Nam: chưa tìm chương trình.
- Triều Tiên: giờ câu đùa hiện ở CẢ hai chế độ (Nghiên cứu và Thạc sĩ/PhD).

## Bổ sung Châu Âu, Canada, Trung Quốc (28/12/2026, tiếp)
- Thêm: Vilnius (LTU), TCD QFSG + UCD MSc Physics (IRL), Boğaziçi (TUR), MIPT (RUS), Belgrade PhD (SRB), University of Cyprus (CYP); Canada: Montréal (tiếng Pháp), SFU, Waterloo MSc, York, Regina; Trung Quốc: Peking U. (PhD tiếng Anh).
- Nguồn phụ (không phải trang trường), cần kiểm tra: UCD (học phí từ gradireland), Cyprus (mastersportal / studyingreece), MIPT (studyinrussia), Belgrade (studyinserbia), hạn nộp Vilnius (topuniversities).
- Tartu (EST): thạc sĩ Füüsika dạy bằng tiếng Estonia → chưa đưa vào. Còn trống: ARM, BIH, BLR, EST, ISL, LVA, MNE, UKR, VNM.
- USTC: chỉ thấy trên topuniversities (PhD/Master's Particle Physics and Nuclear Physics dạy bằng tiếng Anh) → chưa đưa vào, cần trang chính thức.

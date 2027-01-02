(function () {
  const body = document.body;
  const locale = body.dataset.locale;
  if (!["en", "vi"].includes(locale)) return;

  const english = {
    "Viết và truyền thông khoa học": "Scientific writing and communication",
    "Hướng dẫn phần mềm": "Software Guides",
    "Liêm chính học thuật": "Academic Integrity",
    "Nguyên tắc liêm chính, trích dẫn, chống đạo văn, sử dụng AI có trách nhiệm và đạo đức khoa học.": "Principles of integrity, citation, anti-plagiarism, responsible use of AI and scientific ethics.",
    "Nguồn hướng dẫn viết học thuật, truyền đạt khoa học và phát triển kỹ năng học tập.": "Resources for academic writing, science communication, and study skills development.",
    "Xây dựng hồ sơ": "Building an academic profile",
    "Hướng dẫn chuẩn bị CV, motivation letter, cover letter và email liên hệ giáo sư.": "How to prepare a CV, write motivation and cover letters, and email prospective supervisors.",
    "Lập trình khoa học": "Scientific programming",
    "Tổng quan ngôn ngữ và tài nguyên cho lập trình khoa học: Python, C/C++, Fortran, R, Julia, Rust và công cụ tính toán.": "Overview of languages and resources for scientific programming: Python, C/C++, Fortran, R, Julia, Rust, and computational tools.",
    "Toán nền tảng": "Foundational mathematics",
    "Các môn toán cần thiết để theo học vật lý, thiên văn và kỹ thuật không gian.": "Mathematics for physics, astronomy and space engineering.",
    "Cơ học cổ điển và thuyết tương đối hẹp": "Classical mechanics and special relativity",
    "Nhập môn động lực học, Lagrangian, Hamiltonian và nền tảng của thuyết tương đối hẹp.": "Introduction to dynamics, Lagrangian, Hamiltonian and the foundations of special relativity.",
    "Nhiệt động lực học và cơ học thống kê": "Thermodynamics and statistical mechanics",
    "Các chủ đề về entropy, hàm phân bố và mô tả vi mô của hệ nhiều hạt.": "Topics include entropy, distribution functions, and microscopic descriptions of many-particle systems.",
    "Điện từ học": "Electromagnetism",
    "Trường điện từ, phương trình Maxwell và ứng dụng trong khoa học không gian.": "Electromagnetic fields, Maxwell's equations and applications in space science.",
    "Quang học": "Optics",
    "Quang học sóng, quang học lượng tử cơ bản và thiết bị quang trong quan sát thiên văn.": "Wave optics, basic quantum optics and optical devices in astronomical observations.",
    "Điện tử": "Electronics",
    "Mạch điện, thiết bị bán dẫn và nền tảng phần cứng cho cảm biến và vệ tinh.": "Circuits, semiconductor devices, and hardware platforms for sensors and satellites.",
    "Công nghệ vệ tinh": "Satellite Technology",
    "Kiến thức hệ thống cho payload, bus vệ tinh, điều khiển và thiết kế sứ mệnh.": "Systems knowledge for payload, satellite bus, control and mission design.",
    "Viễn thám": "Remote Sensing",
    "Cơ sở vật lý bức xạ, xử lý ảnh quang học, siêu phổ, radar khẩu độ tổng hợp (SAR) và LiDAR.": "Radiation physics, optical image processing, hyperspectral, synthetic aperture radar (SAR) and LiDAR facilities.",
    "Cơ học chất lưu": "Fluid mechanics",
    "Dòng chảy, khí động học và cơ sở cho mô phỏng môi trường và phương tiện bay.": "Flows, aerodynamics and foundations for environmental and vehicle simulation.",
    "Khoa học Trái Đất": "Earth Sciences",
    "Địa chất, môi trường, hệ thống Trái Đất và các nguồn dữ liệu phục vụ viễn thám.": "Geology, environment, Earth system and data sources for remote sensing.",
    "Cơ học lượng tử": "Quantum mechanics",
    "Nguyên lý lượng tử, toán tử, trạng thái lượng tử và ứng dụng trong vật lý hiện đại.": "Quantum principles, operators, quantum states and applications in modern physics.",
    "Vật lý plasma": "Plasma physics",
    "Môi trường plasma trong vật lý không gian, MHD và tương tác sóng-hạt.": "Plasma environments in space physics, MHD and wave-particle interactions.",
    "Vật lý nguyên tử": "Atomic physics",
    "Cấu trúc nguyên tử, phổ học và nền tảng cho quang phổ thiên văn.": "Atomic structure, spectroscopy, and foundations for astronomical spectroscopy.",
    "Thiên văn học, vật lý thiên văn và vũ trụ học": "Astronomy, astrophysics and cosmology",
    "Tổng quan tài nguyên để học từ quan sát bầu trời đến cấu trúc và tiến hóa của vũ trụ.": "Overview of resources for learning from celestial observations to the structure and evolution of the universe.",
    "Vật lý hạt": "Particle Physics",
    "Mô hình chuẩn, detector và mối liên hệ với vật lý thiên văn năng lượng cao.": "Standard model, detector and relationship to high energy astrophysics.",
    "Thuyết tương đối rộng": "General relativity",
    "Không-thời gian cong, hình học vi phân và ứng dụng trong thiên văn, vũ trụ học.": "Curved space-time, differential geometry and applications in astronomy and cosmology.",
    "Phần mềm chung": "General Tools",
    "Google Colab, Jupyter, VS Code, Zotero, Overleaf, Git/GitHub và các công cụ nghiên cứu dùng chung.": "Google Colab, Jupyter, VS Code, Zotero, Overleaf, Git/GitHub and shared research tools.",
    "Vật lý thiên văn và vũ trụ học": "Astrophysics and Cosmology",
    "DS9, Aladin, TOPCAT, SIMBAD, VizieR, MESA và công cụ mô phỏng thiên văn.": "DS9, Aladin, TOPCAT, SIMBAD, VizieR, MESA and astronomical simulation tools.",
    "QGIS, ArcGIS Pro, ESA SNAP, Google Earth Engine, CloudCompare và công cụ ảnh vệ tinh.": "QGIS, ArcGIS Pro, ESA SNAP, Google Earth Engine, CloudCompare and satellite imaging tools.",
    "WRF, CESM, ObsPy, GMT, Panoply và cổng dữ liệu khí hậu.": "WRF, CESM, ObsPy, GMT, Panoply and climate data portal.",
    "GMAT, STK, Orekit, KiCad, FreeCAD, CelesTrak và SPENVIS.": "GMAT, STK, Orekit, KiCad, FreeCAD, CelesTrak and SPENVIS.",
    "Vật lý không gian": "Space Physics",
    "SunPy, JHelioviewer, PySPEDAS, NASA CCMC, CDAWeb và NOAA SWPC.": "SunPy, JHelioviewer, PySPEDAS, NASA CCMC, CDAWeb and NOAA SWPC.",
    "ROOT, Geant4, Pythia, MadGraph5, PDG và CERN Open Data.": "ROOT, Geant4, Pythia, MadGraph5, PDG and CERN Open Data.",
    "Tất cả lĩnh vực": "All fields",
    "Tất cả tài nguyên": "All resources",
    "Phần mềm": "Software",
    "Tài nguyên": "Resources",
    "Chọn danh mục": "Select a category",
    "Chọn chủ đề": "Select a topic",
    "Không có mục nào khớp bộ lọc hiện tại.": "No items match the current filter.",
    "Danh mục này được nhóm theo mức độ để người mới bắt đầu có thể đi từ các môn nền tảng trước, sau đó chuyển dần sang các chủ đề chuyên sâu.": "Start with the foundational subjects, then move on to more advanced topics.",
    "Không tìm thấy tài nguyên phù hợp.": "No matching resources found.",
    "liem-chinh": "integrity",
    "hoc-thuat": "academia",
    "khoa-hoc": "science",
    "viet-khoa-hoc": "scientific writing",
    "giao-tiep": "communication",
    "ho-so": "applications",
    "thu": "letters",
    "lap-trinh": "programming",
    "du-lieu": "data",
    "toan": "mathematics",
    "phan-tich": "analysis",
    "dai-so": "algebra",
    "vat-ly": "physics",
    "co-hoc": "mechanics",
    "nhiet-dong": "thermodynamics",
    "dien-tu": "electronics",
    "quang-hoc": "optics",
    "ky-thuat": "engineering",
    "ve-tinh": "satellite",
    "vien-tham": "remote sensing",
    "quan-sat-trai-dat": "Earth observation",
    "dong-luc-hoc": "dynamics",
    "trai-dat": "Earth",
    "luong-tu": "quantum",
    "nguyen-tu": "atomic",
    "thien-van": "astronomy",
    "vu-tru": "space",
    "hat": "particles",
    "hap-dan": "gravity",
    "phan-mem": "software",
    "cong-cu-chung": "general tools",
    "khong-gian": "space",
    "vat-ly-hat": "particle physics"
  };
  const translate = (text) => locale === "en" ? english[text] ?? text : text;

  const catalog = [
    { slug: "skills", href: "resources/skills.html", title: translate("Liêm chính học thuật"), level: "foundation", tags: ["liem-chinh", "hoc-thuat", "khoa-hoc"], summary: translate("Nguyên tắc liêm chính, trích dẫn, chống đạo văn, sử dụng AI có trách nhiệm và đạo đức khoa học.") },
    { slug: "scientific-writing-communication", href: "resources/scientific-writing-communication.html", title: translate("Viết và truyền thông khoa học"), level: "foundation", tags: ["viet-khoa-hoc", "giao-tiep", "hoc-thuat"], summary: translate("Nguồn hướng dẫn viết học thuật, truyền đạt khoa học và phát triển kỹ năng học tập.") },
    { slug: "profile-building", href: "resources/profile-building.html", title: translate("Xây dựng hồ sơ"), level: "foundation", tags: ["ho-so", "cv", "thu", "email"], summary: translate("Hướng dẫn chuẩn bị CV, motivation letter, cover letter và email liên hệ giáo sư.") },
    { slug: "scientific-programming", href: "resources/scientific-programming.html", title: translate("Lập trình khoa học"), level: "foundation", tags: ["lap-trinh", "python", "cpp", "fortran", "du-lieu"], summary: translate("Tổng quan ngôn ngữ và tài nguyên cho lập trình khoa học: Python, C/C++, Fortran, R, Julia, Rust và công cụ tính toán.") },
    { slug: "maths", href: "resources/maths.html", title: translate("Toán nền tảng"), level: "foundation", tags: ["toan", "phan-tich", "dai-so"], summary: translate("Các môn toán cần thiết để theo học vật lý, thiên văn và kỹ thuật không gian.") },
    { slug: "classical-mechanics-special-relativity", href: "resources/classical-mechanics-special-relativity.html", title: translate("Cơ học cổ điển và thuyết tương đối hẹp"), level: "foundation", tags: ["vat-ly", "co-hoc"], summary: translate("Nhập môn động lực học, Lagrangian, Hamiltonian và nền tảng của thuyết tương đối hẹp.") },
    { slug: "thermostat", href: "resources/thermostat.html", title: translate("Nhiệt động lực học và cơ học thống kê"), level: "foundation", tags: ["vat-ly", "nhiet-dong"], summary: translate("Các chủ đề về entropy, hàm phân bố và mô tả vi mô của hệ nhiều hạt.") },
    { slug: "electromagnetism", href: "resources/electromagnetism.html", title: translate("Điện từ học"), level: "foundation", tags: ["vat-ly", "dien-tu"], summary: translate("Trường điện từ, phương trình Maxwell và ứng dụng trong khoa học không gian.") },
    { slug: "optics", href: "resources/optics.html", title: translate("Quang học"), level: "foundation", tags: ["vat-ly", "quang-hoc"], summary: translate("Quang học sóng, quang học lượng tử cơ bản và thiết bị quang trong quan sát thiên văn.") },
    { slug: "electronics", href: "resources/electronics.html", title: translate("Điện tử"), level: "foundation", tags: ["dien-tu", "ky-thuat"], summary: translate("Mạch điện, thiết bị bán dẫn và nền tảng phần cứng cho cảm biến và vệ tinh.") },
    { slug: "satellite-technology", href: "resources/satellite-technology.html", title: translate("Công nghệ vệ tinh"), level: "advanced", tags: ["ve-tinh", "ky-thuat"], summary: translate("Kiến thức hệ thống cho payload, bus vệ tinh, điều khiển và thiết kế sứ mệnh.") },
    { slug: "remote-sensing", href: "resources/remote-sensing.html", title: translate("Viễn thám"), level: "advanced", tags: ["vien-tham", "quan-sat-trai-dat", "sar"], summary: translate("Cơ sở vật lý bức xạ, xử lý ảnh quang học, siêu phổ, radar khẩu độ tổng hợp (SAR) và LiDAR.") },
    { slug: "fluid-mechanics", href: "resources/fluid-mechanics.html", title: translate("Cơ học chất lưu"), level: "foundation", tags: ["vat-ly", "dong-luc-hoc"], summary: translate("Dòng chảy, khí động học và cơ sở cho mô phỏng môi trường và phương tiện bay.") },
    { slug: "earth-science", href: "resources/earth-science.html", title: translate("Khoa học Trái Đất"), level: "advanced", tags: ["trai-dat", "vien-tham"], summary: translate("Địa chất, môi trường, hệ thống Trái Đất và các nguồn dữ liệu phục vụ viễn thám.") },
    { slug: "quantum-mechanics", href: "resources/quantum-mechanics.html", title: translate("Cơ học lượng tử"), level: "advanced", tags: ["vat-ly", "luong-tu"], summary: translate("Nguyên lý lượng tử, toán tử, trạng thái lượng tử và ứng dụng trong vật lý hiện đại.") },
    { slug: "plasma-physics", href: "resources/plasma-physics.html", title: translate("Vật lý plasma"), level: "advanced", tags: ["vat-ly", "plasma"], summary: translate("Môi trường plasma trong vật lý không gian, MHD và tương tác sóng-hạt.") },
    { slug: "atomic-physics", href: "resources/atomic-physics.html", title: translate("Vật lý nguyên tử"), level: "advanced", tags: ["vat-ly", "nguyen-tu"], summary: translate("Cấu trúc nguyên tử, phổ học và nền tảng cho quang phổ thiên văn.") },
    { slug: "astro-cosmo", href: "resources/astro-cosmo.html", title: translate("Thiên văn học, vật lý thiên văn và vũ trụ học"), level: "advanced", tags: ["thien-van", "vu-tru"], summary: translate("Tổng quan tài nguyên để học từ quan sát bầu trời đến cấu trúc và tiến hóa của vũ trụ.") },
    { slug: "particle-physics", href: "resources/particle-physics.html", title: translate("Vật lý hạt"), level: "advanced", tags: ["vat-ly", "hat"], summary: translate("Mô hình chuẩn, detector và mối liên hệ với vật lý thiên văn năng lượng cao.") },
    { slug: "general-relativity", href: "resources/general-relativity.html", title: translate("Thuyết tương đối rộng"), level: "advanced", tags: ["vat-ly", "hap-dan"], summary: translate("Không-thời gian cong, hình học vi phân và ứng dụng trong thiên văn, vũ trụ học.") }
  ];

  const softwareCatalog = [
    { slug: "software-general", href: "resources/software-general.html", title: translate("Phần mềm chung"), level: "software", tags: ["phan-mem", "cong-cu-chung"], summary: translate("Google Colab, Jupyter, VS Code, Zotero, Overleaf, Git/GitHub và các công cụ nghiên cứu dùng chung.") },
    { slug: "software-astrophysics", href: "resources/software-astrophysics.html", title: translate("Vật lý thiên văn và vũ trụ học"), level: "software", tags: ["phan-mem", "thien-van"], summary: translate("DS9, Aladin, TOPCAT, SIMBAD, VizieR, MESA và công cụ mô phỏng thiên văn.") },
    { slug: "software-remote-sensing", href: "resources/software-remote-sensing.html", title: translate("Viễn thám"), level: "software", tags: ["phan-mem", "vien-tham", "gis"], summary: translate("QGIS, ArcGIS Pro, ESA SNAP, Google Earth Engine, CloudCompare và công cụ ảnh vệ tinh.") },
    { slug: "software-earth-sciences", href: "resources/software-earth-sciences.html", title: translate("Khoa học Trái Đất"), level: "software", tags: ["phan-mem", "trai-dat"], summary: translate("WRF, CESM, ObsPy, GMT, Panoply và cổng dữ liệu khí hậu.") },
    { slug: "software-satellite-technology", href: "resources/software-satellite-technology.html", title: translate("Công nghệ vệ tinh"), level: "software", tags: ["phan-mem", "ve-tinh"], summary: translate("GMAT, STK, Orekit, KiCad, FreeCAD, CelesTrak và SPENVIS.") },
    { slug: "software-space-physics", href: "resources/software-space-physics.html", title: translate("Vật lý không gian"), level: "software", tags: ["phan-mem", "khong-gian"], summary: translate("SunPy, JHelioviewer, PySPEDAS, NASA CCMC, CDAWeb và NOAA SWPC.") },
    { slug: "software-particle-physics", href: "resources/software-particle-physics.html", title: translate("Vật lý hạt"), level: "software", tags: ["phan-mem", "vat-ly-hat"], summary: translate("ROOT, Geant4, Pythia, MadGraph5, PDG và CERN Open Data.") }
  ];

  const page = body.dataset.page || "";
  const root = body.dataset.root || "../";


  if (!(page === "resources.html" || page.startsWith("resources/"))) return;

  const resourceLayout = document.querySelector(".resource-layout");
  const sidebarTarget = document.getElementById("resource-sidebar");
  const overviewTarget = document.getElementById("resource-overview");
  if (!resourceLayout || !sidebarTarget) return;

  const currentSlug = page === "resources.html" ? null : page.split("/").pop().replace(".html", "");
  const state = { query: "", level: "all" };
  const compactNavigation = window.matchMedia("(max-width: 1199px), (hover: none) and (pointer: coarse)");

  function tagLabel(tag) {
    return translate(tag).replaceAll("-", " ");
  }

  function filterResources() {
    return catalog.filter((item) => {
      const haystack = [item.title, item.summary, item.tags.join(" ")].join(" ").toLowerCase();
      const queryOk = !state.query || haystack.includes(state.query.toLowerCase());
      const levelOk = state.level === "all" || item.level === state.level;
      return queryOk && levelOk;
    });
  }

  function groupedResources(items) {
    return [
      { key: "foundation", items: items.filter((item) => item.level === "foundation") },
      { key: "advanced", items: items.filter((item) => item.level === "advanced") }
    ];
  }

  function renderSidebar() {
    const filtered = filterResources();
    const allItems = catalog.concat(softwareCatalog);
    const currentItem = allItems.find((item) => item.slug === currentSlug);
    const isSoftwarePage = softwareCatalog.some((item) => item.slug === currentSlug);
    const groupsHtml = groupedResources(filtered).map((group) => {
      if (!group.items.length) return "";
      const links = group.items.map((item) => {
        const activeClass = item.slug === currentSlug ? " is-active" : "";
        const currentAttr = item.slug === currentSlug ? ' aria-current="page"' : "";
        return `<a class="resource-link${activeClass}" href="${root}${locale}/${item.href}"${currentAttr}><span>${item.title}</span><span aria-hidden="true">›</span></a>`;
      }).join("");
      return `<div class="resource-list__group">${links}</div>`;
    }).join("");

    const softwareLinks = softwareCatalog.map((item) => {
      const activeClass = item.slug === currentSlug ? " is-active" : "";
      const currentAttr = item.slug === currentSlug ? ' aria-current="page"' : "";
      return `<a class="resource-link${activeClass}" href="${root}${locale}/${item.href}"${currentAttr}><span>${item.title}</span><span aria-hidden="true">›</span></a>`;
    }).join("");

    const sidebarBlock = isSoftwarePage
      ? `
        <details class="resource-sidebar__disclosure"${compactNavigation.matches ? "" : " open"}>
          <summary class="resource-sidebar__heading">
            <h2>${translate("Hướng dẫn phần mềm")}</h2>
            <span class="resource-sidebar__mobile-label">
              <span class="resource-sidebar__prompt">${translate("Phần mềm")}</span>
              <span class="resource-sidebar__current">${currentItem ? currentItem.title : translate("Tất cả lĩnh vực")}</span>
            </span>
          </summary>
          <nav class="resource-list" aria-label="${translate("Hướng dẫn phần mềm")}">
            <div class="resource-list__group">${softwareLinks}</div>
          </nav>
        </details>
      `
      : `
        <details class="resource-sidebar__disclosure"${compactNavigation.matches ? "" : " open"}>
          <summary class="resource-sidebar__heading">
            <h2>Study Resources</h2>
            <span class="resource-sidebar__mobile-label">
              <span class="resource-sidebar__prompt">${translate("Tài nguyên")}</span>
              <span class="resource-sidebar__current">${currentItem ? currentItem.title : translate("Tất cả tài nguyên")}</span>
            </span>
          </summary>
          <nav class="resource-list" aria-label="Study resources">
            ${groupsHtml || `<div class="resource-empty">${translate("Không có mục nào khớp bộ lọc hiện tại.")}</div>`}
          </nav>
        </details>
      `;

    sidebarTarget.innerHTML = `<div class="resource-sidebar">${sidebarBlock}</div>`;

    const disclosures = Array.from(sidebarTarget.querySelectorAll("details"));
    function syncSidebar() {
      disclosures.forEach((disclosure) => {
        const summary = disclosure.querySelector("summary");
        disclosure.open = !compactNavigation.matches;
        summary.tabIndex = compactNavigation.matches ? 0 : -1;
      });
    }
    disclosures.forEach((disclosure) => {
      const summary = disclosure.querySelector("summary");
      summary.addEventListener("click", (event) => {
        if (!compactNavigation.matches) event.preventDefault();
      });
      disclosure.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && compactNavigation.matches && disclosure.open) {
          disclosure.open = false;
          summary.focus();
          event.preventDefault();
        }
      });
    });
    compactNavigation.addEventListener("change", syncSidebar);
    syncSidebar();
  }

  function renderOverview() {
    if (!overviewTarget) return;
    const filtered = filterResources();
    const cards = filtered.map((item) => {
      return `<a class="resource-overview-link" href="${root}${locale}/${item.href}"><span>${item.title}</span><span>${item.summary}</span></a>`;
    }).join("");

    overviewTarget.innerHTML = `
      <section class="resource-summary">
        <p>${translate("Danh mục này được nhóm theo mức độ để người mới bắt đầu có thể đi từ các môn nền tảng trước, sau đó chuyển dần sang các chủ đề chuyên sâu.")}</p>
        <div class="resource-overview-list">${cards || `<div class="resource-empty">${translate("Không tìm thấy tài nguyên phù hợp.")}</div>`}</div>
      </section>
    `;
  }

  function enhanceDetailPage() {
    if (!currentSlug) return;
    const currentItem = catalog.concat(softwareCatalog).find((item) => item.slug === currentSlug);
    if (!currentItem) return;
    const title = document.querySelector(".hero-banner h1");
    if (title) title.textContent = currentItem.title;
    const breadcrumbCurrent = document.querySelector("[data-resource-current]");
    if (breadcrumbCurrent) breadcrumbCurrent.textContent = currentItem.title;
    const detailMeta = document.getElementById("resource-detail-meta");
    if (detailMeta) {
      detailMeta.innerHTML = currentItem.tags.map((tag) => `<span class="resource-pill">${tagLabel(tag)}</span>`).join("");
    }
  }

  renderSidebar();
  if (page === "resources.html" && overviewTarget) renderOverview();
  enhanceDetailPage();
})();

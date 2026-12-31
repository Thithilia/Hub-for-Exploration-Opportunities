(function () {
  const pagesByLocale = {
    fr: new Set(["index.html", "about.html", "projects.html", "contact.html", "research.html", "opportunities.html", "resources.html", "licensing.html"]),
    vi: new Set([
      "index.html",
      "about.html",
      "disclaimer.html",
      "licensing.html",
      "news.html",
      "research.html",
      "opportunities.html",
      "opportunities/bachelor-programs.html",
      "opportunities/graduate-programs.html",
      "opportunities/internships.html",
      "opportunities/scholarships.html",
      "opportunities/summer-schools-workshops-conferences.html",
      "opportunities/competitions.html",
      "resources.html",
      "fields/astrophysics-and-cosmology.html",
      "fields/astrophysics/exoplanets.html",
      "fields/astrophysics/gamma-ray-astronomy.html",
      "fields/astrophysics/microlensing.html",
      "fields/satellite-technology.html",
      "fields/remote-sensing.html",
      "fields/earth-sciences.html",
      "fields/earth-sciences/wildfire-permafrost.html",
      "fields/earth-sciences/water-cycle-monitoring.html",
      "fields/earth-sciences/vegetation-productivity-fluorescence.html",
      "fields/earth-sciences/thermokarst-lakes.html",
      "fields/earth-sciences/sea-level-coastal-change.html",
      "fields/earth-sciences/permafrost-monitoring.html",
      "fields/earth-sciences/mountain-permafrost.html",
      "fields/earth-sciences/methane-super-emitters.html",
      "fields/earth-sciences/drought-ecosystem-stress.html",
      "fields/earth-sciences/drained-lake-basins.html",
      "fields/earth-sciences/disaster-monitoring.html",
      "fields/earth-sciences/cryosphere-monitoring.html",
      "fields/earth-sciences/climate-monitoring.html",
      "fields/earth-sciences/carbon-monitoring.html",
      "fields/earth-sciences/arctic-coastal-erosion.html",
      "fields/space-physics.html",
      "fields/particle-physics.html",
      "resources/skills.html",
      "resources/scientific-writing-communication.html",
      "resources/profile-building.html",
      "resources/scientific-programming.html",
      "resources/maths.html",
      "resources/classical-mechanics-special-relativity.html",
      "resources/thermostat.html",
      "resources/electromagnetism.html",
      "resources/optics.html",
      "resources/electronics.html",
      "resources/satellite-technology.html",
      "resources/remote-sensing.html",
      "resources/fluid-mechanics.html",
      "resources/earth-science.html",
      "resources/quantum-mechanics.html",
      "resources/plasma-physics.html",
      "resources/atomic-physics.html",
      "resources/astro-cosmo.html",
      "resources/particle-physics.html",
      "resources/general-relativity.html",
      "resources/software-general.html",
      "resources/software-astrophysics.html",
      "resources/software-remote-sensing.html",
      "resources/software-earth-sciences.html",
      "resources/software-satellite-technology.html",
      "resources/software-space-physics.html",
      "resources/software-particle-physics.html"
    ])
  };

  pagesByLocale.en = new Set([...pagesByLocale.vi, "projects.html", "contact.html"]);

  const localeConfig = {
    vi: {
      code: "VI",
      flag: "vi.svg",
      topLinks: [
        { label: "GitHub", href: "https://github.com/Thithilia/Hub-for-Exploration-Opportunities" },
        { label: "Liên hệ", href: "mailto:contact.space-verse@gmail.com" }
      ],
      footer: {
        title: "Hub for Exploration Opportunities",
        summary: "Nền tảng tài nguyên mở dành cho học sinh, sinh viên Việt Nam quan tâm đến khoa học vũ trụ và công nghệ không gian.",
        quickTitle: "Khám phá",
        contactTitle: "Liên hệ",
        quickLinks: [
          { label: "Về chúng tôi", href: "about.html" },
          { label: "Nghiên cứu", href: "fields/astrophysics-and-cosmology.html" },
          { label: "Tài nguyên", href: "resources.html" }
        ],
        contactLines: [
          "Email: contact.space-verse@gmail.com",
          "GitHub: github.com/Thithilia/Hub-for-Exploration-Opportunities"
        ],
        copyright: "Hub for Exploration Opportunities. Nội dung được cập nhật cho cộng đồng học thuật Việt Nam."
      },
      nav: [
        {
          type: "submenu",
          label: "Giới thiệu",
          items: [
            { label: "Về chúng tôi", href: "about.html" },
            { label: "Tuyên bố miễn trừ trách nhiệm", href: "disclaimer.html" }
          ]
        },
        { type: "link", label: "Tin tức", href: "news.html" },
        {
          type: "submenu",
          label: "Nghiên cứu",
          href: "fields/astrophysics-and-cosmology.html",
          items: [
            { label: "Vật lý thiên văn và vũ trụ học", href: "fields/astrophysics-and-cosmology.html" },
            { label: "Công nghệ vệ tinh", href: "fields/satellite-technology.html" },
            { label: "Viễn thám", href: "fields/remote-sensing.html" },
            { label: "Khoa học Trái Đất", href: "fields/earth-sciences.html" },
            { label: "Vật lý không gian", href: "fields/space-physics.html" },
            { label: "Vật lý hạt", href: "fields/particle-physics.html" }
          ]
        },
        {
          type: "submenu",
          label: "Cơ hội",
          href: "opportunities/graduate-programs.html",
          items: [
            { label: "Chương trình Cử nhân", href: "opportunities/bachelor-programs.html" },
            { label: "Chương trình học thạc sĩ / tiến sĩ", href: "opportunities/graduate-programs.html" },
            { label: "Cơ hội internship", href: "opportunities/internships.html" },
            { label: "Các chương trình học bổng", href: "opportunities/scholarships.html" },
            { label: "Trường hè/Hội thảo/Hội nghị", href: "opportunities/summer-schools-workshops-conferences.html" },
            { label: "Các cuộc thi", href: "opportunities/competitions.html" }
          ]
        },
        {
          type: "submenu",
          label: "Tài nguyên",
          href: "resources.html",
          items: [
            { label: "Tài liệu tự học", href: "resources.html" },
            { label: "Hướng dẫn phần mềm", href: "resources/software-general.html" }
          ]
        }
      ]
    },
    en: {
      code: "EN",
      flag: "gb.svg",
      topLinks: [
        { label: "GitHub", href: "https://github.com/Thithilia/Hub-for-Exploration-Opportunities" },
        { label: "Contact", href: "mailto:contact.space-verse@gmail.com" }
      ],
      footer: {
        title: "Hub for Exploration Opportunities",
        summary: "Open resources for Vietnamese students interested in space science and technology.",
        quickTitle: "Explore",
        contactTitle: "Contact",
        quickLinks: [
          { label: "About Us", href: "about.html" },
          { label: "Research", href: "fields/astrophysics-and-cosmology.html" },
          { label: "Resources", href: "resources.html" }
        ],
        contactLines: [
          "Email: contact.space-verse@gmail.com",
          "GitHub: github.com/Thithilia/Hub-for-Exploration-Opportunities"
        ],
        copyright: "Hub for Exploration Opportunities. Content is updated for the Vietnamese academic community."
      },
      nav: [
        {
          type: "submenu",
          label: "About",
          items: [
            { label: "About Us", href: "about.html" },
            { label: "Disclaimer", href: "disclaimer.html" }
          ]
        },
        { type: "link", label: "News", href: "news.html" },
        {
          type: "submenu",
          label: "Research",
          href: "fields/astrophysics-and-cosmology.html",
          items: [
            { label: "Astrophysics and Cosmology", href: "fields/astrophysics-and-cosmology.html" },
            { label: "Satellite Technology", href: "fields/satellite-technology.html" },
            { label: "Remote Sensing", href: "fields/remote-sensing.html" },
            { label: "Earth Sciences", href: "fields/earth-sciences.html" },
            { label: "Space Physics", href: "fields/space-physics.html" },
            { label: "Particle Physics", href: "fields/particle-physics.html" }
          ]
        },
        {
          type: "submenu",
          label: "Opportunities",
          href: "opportunities/graduate-programs.html",
          items: [
            { label: "Bachelor’s Programmes", href: "opportunities/bachelor-programs.html" },
            { label: "Master’s and PhD Programmes", href: "opportunities/graduate-programs.html" },
            { label: "Internships", href: "opportunities/internships.html" },
            { label: "Scholarships", href: "opportunities/scholarships.html" },
            { label: "Summer Schools, Workshops and Conferences", href: "opportunities/summer-schools-workshops-conferences.html" },
            { label: "Competitions", href: "opportunities/competitions.html" }
          ]
        },
        {
          type: "submenu",
          label: "Resources",
          href: "resources.html",
          items: [
            { label: "Self-study Resources", href: "resources.html" },
            { label: "Software Guides", href: "resources/software-general.html" }
          ]
        }
      ]
    },
    fr: {
      code: "FR",
      flag: "fr.svg",
      topLinks: [
        { label: "GitHub", href: "https://github.com/Thithilia/Hub-for-Exploration-Opportunities" },
        { label: "Contact", href: "mailto:contact.space-verse@gmail.com" }
      ],
      footer: {
        title: "Hub for Exploration Opportunities",
        summary: "Une plateforme de ressources ouvertes pour les étudiantes et étudiants vietnamiens intéressés par les sciences et technologies spatiales.",
        quickTitle: "Explorer",
        contactTitle: "Contact",
        quickLinks: [
          { label: "À propos", href: "about.html" },
          { label: "Recherche", href: "research.html" },
          { label: "Opportunités", href: "opportunities.html" },
          { label: "Ressources", href: "resources.html" }
        ],
        contactLines: [
          "Email: contact.space-verse@gmail.com",
          "GitHub: github.com/Thithilia/Hub-for-Exploration-Opportunities"
        ],
        copyright: "Hub for Exploration Opportunities. Ressources ouvertes pour la communauté étudiante."
      },
      nav: [
        { type: "link", label: "Accueil", href: "index.html" },
        { type: "link", label: "À propos", href: "about.html" },
        {
          type: "submenu",
          label: "Recherche",
          href: "research.html",
          items: [
            { label: "Astrophysique et cosmologie · en vietnamien", href: "fields/astrophysics-and-cosmology.html", locale: "vi" },
            { label: "Technologies satellitaires · en vietnamien", href: "fields/satellite-technology.html", locale: "vi" },
            { label: "Télédétection · en vietnamien", href: "fields/remote-sensing.html", locale: "vi" },
            { label: "Sciences de la Terre · en vietnamien", href: "fields/earth-sciences.html", locale: "vi" },
            { label: "Physique spatiale · en vietnamien", href: "fields/space-physics.html", locale: "vi" },
            { label: "Physique des particules · en vietnamien", href: "fields/particle-physics.html", locale: "vi" }
          ]
        },
        {
          type: "submenu",
          label: "Opportunités",
          href: "opportunities.html",
          items: [
            { label: "Programmes de licence · en vietnamien", href: "opportunities/bachelor-programs.html", locale: "vi" },
            { label: "Études supérieures · en vietnamien", href: "opportunities/graduate-programs.html", locale: "vi" },
            { label: "Stages · en vietnamien", href: "opportunities/internships.html", locale: "vi" },
            { label: "Bourses · en vietnamien", href: "opportunities/scholarships.html", locale: "vi" },
            { label: "Écoles d’été et conférences · en vietnamien", href: "opportunities/summer-schools-workshops-conferences.html", locale: "vi" },
            { label: "Concours · en vietnamien", href: "opportunities/competitions.html", locale: "vi" }
          ]
        },
        { type: "link", label: "Ressources", href: "resources.html" },
        { type: "link", label: "Contact", href: "contact.html" }
      ]
    }
  };

  const body = document.body;
  const locale = body.dataset.locale || document.documentElement.lang || "en";
  const root = body.dataset.root || "../";
  const page = body.dataset.page || "index.html";
  const headerRoot = document.getElementById("site-header");
  const footerRoot = document.getElementById("site-footer");
  const config = localeConfig[locale] || localeConfig.en;

  function renderFavicon() {
    const favicon = document.querySelector('link[rel~="icon"]') || document.createElement("link");
    favicon.rel = "icon";
    favicon.type = "image/png";
    favicon.href = `${root}assets/favicon.png?v=20260821`;
    favicon.sizes = "96x96";
    if (!favicon.parentNode) document.head.appendChild(favicon);
  }

  function localeHref(targetLocale, targetPage) {
    return root + targetLocale + "/" + targetPage;
  }

  function resolveLocaleTarget(targetLocale) {
    const targetPages = pagesByLocale[targetLocale] || new Set(["index.html"]);
    return targetPages.has(page) ? page : "index.html";
  }

  function renderNav(items) {
    return items.map((item) => {
      if (item.type === "submenu") {
        const submenu = item.items.map((subItem) => {
          const targetLocale = subItem.locale || locale;
          const href = localeHref(targetLocale, subItem.href);
          const current = targetLocale === locale && subItem.href === page ? ' aria-current="page"' : "";
          return `<a href="${href}"${current}>${subItem.label}</a>`;
        }).join("");
        const href = item.href ? ` data-href="${localeHref(locale, item.href)}"` : "";
        const active = item.href === page || (item.href === "fields/astrophysics-and-cosmology.html" && page.startsWith("fields/")) || (["opportunities.html", "opportunities/graduate-programs.html"].includes(item.href) && page.startsWith("opportunities/")) || (item.href === "resources.html" && page.startsWith("resources/"));
        return `<div class="nav-item has-submenu" data-active="${active}"><button type="button" aria-expanded="false"${href}>${item.label}</button><div class="submenu">${submenu}</div></div>`;
      }
      const href = localeHref(locale, item.href);
      const current = item.href === page ? ' aria-current="page"' : "";
      return `<a href="${href}"${current}>${item.label}</a>`;
    }).join("");
  }

  function renderHeader() {
    if (!headerRoot) return;
    const globeIcon = `<svg class="lang-trigger__globe" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3.6 9h16.8M3.6 15h16.8"/></svg>`;
    const chevronIcon = `<svg class="lang-trigger__chevron" width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6l4 4 4-4"/></svg>`;
    const menu = renderNav(config.nav);
    const languageNames = { vi: "Tiếng Việt", en: "English", fr: "Français" };
    const languageLabel = { vi: "Đổi ngôn ngữ", en: "Switch language", fr: "Changer de langue" }[locale];
    const langMenu = Object.keys(localeConfig).map((key) => {
      const targetPage = resolveLocaleTarget(key);
      const href = localeHref(key, targetPage);
      const current = key === locale ? ' aria-current="page"' : "";
      const fallbackLabel = targetPage === page ? "" : (key === "vi" ? "Trang chủ" : key === "fr" ? "Accueil" : "Home");
      return `<li><a href="${href}" data-locale="${key}" lang="${key}" aria-label="${languageNames[key]}${fallbackLabel ? " · " + fallbackLabel : ""}"${current}><span class="lang-menu__identity"><span class="lang-label">${localeConfig[key].code}</span><span class="lang-name">${languageNames[key]}</span></span>${fallbackLabel ? `<span class="lang-menu__fallback">${fallbackLabel}</span>` : ""}</a></li>`;
    }).join("");

    headerRoot.innerHTML = `
      <header class="site-header">
        <div class="site-header__bar">
          <a class="brand" href="${localeHref(locale, "index.html")}" aria-label="Hub for Exploration Opportunities home">
            <span class="brand__mark" aria-hidden="true">
              <img src="${root}assets/space-verse-logo-256.webp" alt="" width="256" height="256">
            </span>
            <span class="brand__name">Hub for Exploration Opportunities</span>
          </a>
          <button class="menu-toggle" type="button" aria-expanded="false" aria-label="Open navigation">
            <span></span>
            <span></span>
          </button>
        </div>
        <div class="site-menu-panel">
          <nav class="main-nav" aria-label="Main navigation">${menu}</nav>
          <div class="lang-switcher">
            <button class="lang-trigger" type="button" aria-label="${languageLabel}: ${languageNames[locale]}" aria-controls="language-options" aria-expanded="false">
              ${globeIcon}
              <span class="lang-trigger__code">${config.code}</span>
              ${chevronIcon}
            </button>
            <ul id="language-options" class="lang-menu" aria-label="${languageLabel}">${langMenu}</ul>
          </div>
        </div>
      </header>
    `;
  }

  function renderFooter() {
    if (!footerRoot) return;
    const researchHref = locale === "vi" ? localeHref("vi", "fields/astrophysics-and-cosmology.html") : localeHref(locale, "research.html");
    const opportunitiesHref = locale === "vi" ? localeHref("vi", "opportunities/graduate-programs.html") : localeHref(locale, "opportunities.html");
    const resourcesHref = localeHref(locale, "resources.html");
    const githubHref = "https://github.com/Thithilia/Hub-for-Exploration-Opportunities";

    const footerContent = {
      vi: {
        mascotAlt: "HEO đeo kính râm",
        contact: "Liên hệ",
        aboutHeading: "About HEO",
        aboutItems: [
          { label: "Về chúng tôi", href: localeHref("vi", "about.html") },
          { label: "Tuyên bố miễn trừ trách nhiệm", href: localeHref("vi", "disclaimer.html") }
        ],
        researchHeading: "Nghiên cứu",
        researchItems: [
          { label: "Vật lý thiên văn và vũ trụ học", href: localeHref("vi", "fields/astrophysics-and-cosmology.html") },
          { label: "Công nghệ vệ tinh", href: localeHref("vi", "fields/satellite-technology.html") },
          { label: "Viễn thám", href: localeHref("vi", "fields/remote-sensing.html") },
          { label: "Khoa học Trái Đất", href: localeHref("vi", "fields/earth-sciences.html") },
          { label: "Vật lý không gian", href: localeHref("vi", "fields/space-physics.html") },
          { label: "Vật lý hạt", href: localeHref("vi", "fields/particle-physics.html") }
        ],
        opportunitiesHeading: "Cơ hội",
        opportunitiesItems: [
          { label: "Chương trình Cử nhân", href: localeHref("vi", "opportunities/bachelor-programs.html") },
          { label: "Chương trình Thạc sĩ / Tiến sĩ", href: localeHref("vi", "opportunities/graduate-programs.html") },
          { label: "Cơ hội internship", href: localeHref("vi", "opportunities/internships.html") },
          { label: "Các chương trình học bổng", href: localeHref("vi", "opportunities/scholarships.html") },
          { label: "Trường hè / Hội thảo / Hội nghị", href: localeHref("vi", "opportunities/summer-schools-workshops-conferences.html") },
          { label: "Các cuộc thi", href: localeHref("vi", "opportunities/competitions.html") }
        ],
        resourcesHeading: "Tài nguyên",
        resourcesItems: [
          { label: "Tài liệu tự học", href: localeHref("vi", "resources.html") },
          { label: "Hướng dẫn phần mềm", href: localeHref("vi", "resources/software-general.html") }
        ]
      },
      en: {
        mascotAlt: "HEO wearing sunglasses",
        contact: "Contact",
        aboutHeading: "About HEO",
        aboutItems: [
          { label: "About Us", href: localeHref("en", "about.html") },
          { label: "Disclaimer", href: localeHref("en", "disclaimer.html") }
        ],
        researchHeading: "Research",
        researchItems: [
          { label: "Astrophysics and Cosmology", href: localeHref("en", "fields/astrophysics-and-cosmology.html") },
          { label: "Satellite Technology", href: localeHref("en", "fields/satellite-technology.html") },
          { label: "Remote Sensing", href: localeHref("en", "fields/remote-sensing.html") },
          { label: "Earth Sciences", href: localeHref("en", "fields/earth-sciences.html") },
          { label: "Space Physics", href: localeHref("en", "fields/space-physics.html") },
          { label: "Particle Physics", href: localeHref("en", "fields/particle-physics.html") }
        ],
        opportunitiesHeading: "Opportunities",
        opportunitiesItems: [
          { label: "Bachelor’s Programmes", href: localeHref("en", "opportunities/bachelor-programs.html") },
          { label: "Master’s and PhD Programmes", href: localeHref("en", "opportunities/graduate-programs.html") },
          { label: "Internships", href: localeHref("en", "opportunities/internships.html") },
          { label: "Scholarships", href: localeHref("en", "opportunities/scholarships.html") },
          { label: "Summer Schools, Workshops and Conferences", href: localeHref("en", "opportunities/summer-schools-workshops-conferences.html") },
          { label: "Competitions", href: localeHref("en", "opportunities/competitions.html") }
        ],
        resourcesHeading: "Resources",
        resourcesItems: [
          { label: "Self-study Resources", href: localeHref("en", "resources.html") },
          { label: "Software Guides", href: localeHref("en", "resources/software-general.html") }
        ]
      },
      fr: {
        mascotAlt: "HEO avec des lunettes de soleil",
        contact: "Contact",
        aboutHeading: "About HEO",
        aboutItems: [
          { label: "À propos", href: localeHref("fr", "about.html") },
          { label: "Clause de non-responsabilité", href: localeHref("vi", "disclaimer.html") }
        ],
        researchHeading: "Recherche",
        researchItems: [
          { label: "Astrophysique et cosmologie", href: localeHref("vi", "fields/astrophysics-and-cosmology.html") },
          { label: "Technologies satellitaires", href: localeHref("vi", "fields/satellite-technology.html") },
          { label: "Télédétection", href: localeHref("vi", "fields/remote-sensing.html") },
          { label: "Sciences de la Terre", href: localeHref("vi", "fields/earth-sciences.html") },
          { label: "Physique spatiale", href: localeHref("vi", "fields/space-physics.html") },
          { label: "Physique des particules", href: localeHref("vi", "fields/particle-physics.html") }
        ],
        opportunitiesHeading: "Opportunités",
        opportunitiesItems: [
          { label: "Programmes de licence", href: localeHref("vi", "opportunities/bachelor-programs.html") },
          { label: "Études supérieures", href: localeHref("vi", "opportunities/graduate-programs.html") },
          { label: "Stages", href: localeHref("vi", "opportunities/internships.html") },
          { label: "Bourses", href: localeHref("vi", "opportunities/scholarships.html") },
          { label: "Écoles d’été et conférences", href: localeHref("vi", "opportunities/summer-schools-workshops-conferences.html") },
          { label: "Concours", href: localeHref("vi", "opportunities/competitions.html") }
        ],
        resourcesHeading: "Ressources",
        resourcesItems: [
          { label: "Ressources d’étude", href: localeHref("vi", "resources.html") },
          { label: "Guide des logiciels", href: localeHref("vi", "resources/software-general.html") }
        ]
      }
    }[locale] || {
      mascotAlt: "HEO wearing sunglasses",
      contact: "Contact",
      aboutHeading: "About HEO",
      aboutItems: [
        { label: "About Us", href: localeHref("en", "about.html") },
        { label: "Disclaimer", href: localeHref("vi", "disclaimer.html") }
      ],
      researchHeading: "Research",
      researchItems: [
        { label: "Astrophysics and cosmology", href: localeHref("vi", "fields/astrophysics-and-cosmology.html") },
        { label: "Satellite technology", href: localeHref("vi", "fields/satellite-technology.html") },
        { label: "Remote sensing", href: localeHref("vi", "fields/remote-sensing.html") },
        { label: "Earth science", href: localeHref("vi", "fields/earth-sciences.html") },
        { label: "Space physics", href: localeHref("vi", "fields/space-physics.html") },
        { label: "Particle physics", href: localeHref("vi", "fields/particle-physics.html") }
      ],
      opportunitiesHeading: "Opportunities",
      opportunitiesItems: [
        { label: "Bachelor’s Programs", href: localeHref("vi", "opportunities/bachelor-programs.html") },
        { label: "Graduate Programs", href: localeHref("vi", "opportunities/graduate-programs.html") },
        { label: "Internships", href: localeHref("vi", "opportunities/internships.html") },
        { label: "Scholarships", href: localeHref("vi", "opportunities/scholarships.html") },
        { label: "Summer Schools & Conferences", href: localeHref("vi", "opportunities/summer-schools-workshops-conferences.html") },
        { label: "Competitions", href: localeHref("vi", "opportunities/competitions.html") }
      ],
      resourcesHeading: "Resources",
      resourcesItems: [
        { label: "Study Resources", href: localeHref("vi", "resources.html") },
        { label: "Guide to Software", href: localeHref("vi", "resources/software-general.html") }
      ]
    };

    const renderList = (items) =>
      items.map((item) => `<li><a href="${item.href}">${item.label}</a></li>`).join("");

    const githubIcon = '<svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8"/></svg>';

    footerRoot.innerHTML = `
      <footer class="site-footer">
        <div class="site-footer__inner">
          <div class="site-footer__identity">
            <a class="site-footer__brand" href="${localeHref(locale, "index.html")}" aria-label="Hub for Exploration Opportunities home">
              <span class="site-footer__mark" aria-hidden="true">
                <img src="${root}assets/space-verse-logo-256.webp" alt="" width="256" height="256">
              </span>
              <span>Hub for Exploration Opportunities</span>
            </a>
            <img class="site-footer__mascot" src="${root}image/coolheo-footer.webp" alt="${footerContent.mascotAlt}" width="320" height="320" loading="lazy">
            <div class="site-footer__utility" aria-label="GitHub repository and copyright">
              <a class="site-footer__utility-link" href="${githubHref}" target="_blank" rel="noopener noreferrer">${githubIcon}<span>GitHub</span></a>
              <div class="site-footer__copyright">© <span id="footer-year"></span> Hub for Exploration Opportunities.</div>
            </div>
          </div>

          <nav class="site-footer__sitemap" aria-label="Footer navigation">
            <div class="site-footer__col">
              <h2 class="site-footer__col-heading">${footerContent.aboutHeading}</h2>
              <ul class="site-footer__list">${renderList(footerContent.aboutItems)}</ul>
            </div>

            <div class="site-footer__col">
              <h2 class="site-footer__col-heading"><a href="${researchHref}">${footerContent.researchHeading}</a></h2>
              <ul class="site-footer__list">${renderList(footerContent.researchItems)}</ul>
            </div>

            <div class="site-footer__col">
              <h2 class="site-footer__col-heading"><a href="${opportunitiesHref}">${footerContent.opportunitiesHeading}</a></h2>
              <ul class="site-footer__list">${renderList(footerContent.opportunitiesItems)}</ul>
            </div>

            <div class="site-footer__col">
              <h2 class="site-footer__col-heading"><a href="${resourcesHref}">${footerContent.resourcesHeading}</a></h2>
              <ul class="site-footer__list">${renderList(footerContent.resourcesItems)}</ul>
            </div>
          </nav>
        </div>
      </footer>
    `;
    const year = footerRoot.querySelector("#footer-year");
    if (year) year.textContent = new Date().getFullYear();
  }

  function enhanceInteractions() {
    const header = headerRoot.querySelector(".site-header");
    if (!header) return;
    const langTrigger = header.querySelector(".lang-trigger");
    const langMenu = header.querySelector(".lang-menu");
    const menuToggle = header.querySelector(".menu-toggle");
    const submenuParents = Array.from(header.querySelectorAll(".nav-item.has-submenu"));

    function closeLanguages() {
      langMenu.classList.remove("is-open");
      langTrigger.setAttribute("aria-expanded", "false");
    }

    langMenu.addEventListener("click", function (event) {
      const link = event.target.closest("a[data-locale]");
      if (!link) return;
      try {
        localStorage.setItem("site_lang", link.dataset.locale);
      } catch {
        // Navigation still works when browser storage is disabled.
      }
    });

    header.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && langMenu.classList.contains("is-open")) {
        closeLanguages();
        langTrigger.focus();
      }
    });

    langTrigger.addEventListener("click", function () {
      const isOpen = langMenu.classList.toggle("is-open");
      langTrigger.setAttribute("aria-expanded", String(isOpen));
    });

    document.addEventListener("click", function (event) {
      if (!langMenu.contains(event.target) && !langTrigger.contains(event.target)) {
        closeLanguages();
      }
    });

    menuToggle.addEventListener("click", function () {
      const isOpen = header.dataset.menuOpen === "true";
      header.dataset.menuOpen = isOpen ? "false" : "true";
      menuToggle.setAttribute("aria-expanded", String(!isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    });

    document.addEventListener("click", function (event) {
      if (header.contains(event.target)) return;
      header.dataset.menuOpen = "false";
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
    });

    submenuParents.forEach(function (item) {
      const trigger = item.querySelector("button");
      if (!trigger) return;
      trigger.addEventListener("click", function () {
        if (trigger.dataset.href && item.dataset.open === "true") {
          window.location.href = trigger.dataset.href;
          return;
        }
        const open = item.dataset.open === "true";
        submenuParents.forEach((other) => {
          if (other !== item) {
            other.dataset.open = "false";
            other.querySelector("button").setAttribute("aria-expanded", "false");
          }
        });
        item.dataset.open = open ? "false" : "true";
        trigger.setAttribute("aria-expanded", String(!open));
      });
    });
  }


  renderFavicon();
  const analyticsScript = document.createElement("script");
  analyticsScript.type = "module";
  analyticsScript.src = `${root}assets/analytics.js`;
  document.head.appendChild(analyticsScript);
  renderHeader();
  renderFooter();
  enhanceInteractions();

})();

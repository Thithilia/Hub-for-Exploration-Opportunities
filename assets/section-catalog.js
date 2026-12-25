(function () {
  const sections = {
    research: {
      pages: (page) => page === "research.html" || page.startsWith("fields/"),
      sidebarId: "research-sidebar",
      overviewId: "research-overview",
      heading: "Lĩnh vực nghiên cứu",
      ariaLabel: "Lĩnh vực nghiên cứu",
      mobilePrompt: "Chọn lĩnh vực",
      emptyText: "Chưa có lĩnh vực nào trong danh mục này.",
      overviewText: "Chọn một lĩnh vực trong danh mục để đi tới trang giới thiệu chi tiết, gồm bối cảnh, chủ đề nghiên cứu, nền tảng cần chuẩn bị, phương pháp, dữ liệu và nguồn bắt đầu.",
      items: [
        {
          href: "fields/astrophysics-and-cosmology.html",
          kicker: "Vật lý thiên văn",
          title: "Vật lý thiên văn và vũ trụ học",
          summary: "Từ quan sát đa bước sóng đến cấu trúc, lịch sử và tương lai của vũ trụ.",
          image: "image/crabglass-640.webp"
        },
        {
          href: "fields/satellite-technology.html",
          kicker: "Công nghệ vệ tinh",
          title: "Công nghệ vệ tinh",
          summary: "Thiết kế, vận hành và khai thác hệ thống vệ tinh cho khoa học và ứng dụng không gian.",
          image: "image/sate-640.webp"
        },
        {
          href: "fields/remote-sensing.html",
          kicker: "Viễn thám",
          title: "Viễn thám",
          summary: "Thu nhận, xử lý và phân tích thông tin từ xa bằng cảm biến quang học, radar, lidar và các hệ thống quan sát khác.",
          image: "image/remote-640.webp"
        },
        {
          href: "fields/earth-sciences.html",
          kicker: "Khoa học Trái Đất",
          title: "Khoa học Trái Đất",
          summary: "Nghiên cứu các hệ thống đất, nước, khí quyển, băng quyển, sinh quyển và những biến đổi của Trái Đất.",
          image: "image/earth-640.webp"
        },
        {
          href: "fields/space-physics.html",
          kicker: "Vật lý không gian",
          title: "Vật lý không gian",
          summary: "Môi trường plasma, gió Mặt Trời, từ quyển, tầng điện ly và thời tiết không gian.",
          image: "image/spacephy-640.webp"
        },
        {
          href: "fields/particle-physics.html",
          kicker: "Vật lý hạt",
          title: "Vật lý hạt",
          summary: "Các hạt cơ bản, tương tác nền tảng, máy gia tốc, detector và vật lý năng lượng cao.",
          image: "image/ALICE-640.webp"
        }
      ]
    },
    opportunities: {
      pages: (page) => page === "opportunities.html" || page.startsWith("opportunities/"),
      sidebarId: "opportunity-sidebar",
      overviewId: "opportunity-overview",
      heading: "Cơ hội",
      ariaLabel: "Các nhóm cơ hội",
      mobilePrompt: "Chọn nhóm cơ hội",
      emptyText: "Chưa có nhóm cơ hội nào trong danh mục này.",
      overviewText: "Chọn một nhóm cơ hội trong danh mục để xem thông tin định hướng, các điểm cần chuẩn bị và lưu ý khi theo dõi nguồn chính thức.",
      items: [
        {
          href: "opportunities/bachelor-programs.html",
          title: "Chương trình Cử nhân",
          summary: "Các chương trình cử nhân tại Việt Nam và những lộ trình du học đại học cho người học quan tâm đến khoa học và công nghệ vũ trụ."
        },
        {
          href: "opportunities/graduate-programs.html",
          title: "Chương trình học thạc sĩ / tiến sĩ",
          summary: "Các hướng học sau đại học liên quan đến khoa học vũ trụ, vật lý, viễn thám và công nghệ không gian."
        },
        {
          href: "opportunities/internships.html",
          title: "Cơ hội internship",
          summary: "Thực tập, dự án hè và nghiên cứu ngắn hạn để làm quen với môi trường nghiên cứu."
        },
        {
          href: "opportunities/scholarships.html",
          title: "Các chương trình học bổng",
          summary: "Nguồn hỗ trợ học phí, sinh hoạt phí, nghiên cứu và trao đổi học thuật."
        },
        {
          href: "opportunities/summer-schools-workshops-conferences.html",
          title: "Trường hè/Hội thảo/Hội nghị",
          summary: "Các trường hè, hội thảo và hội nghị về khoa học vũ trụ và công nghệ không gian."
        },
        {
          href: "opportunities/competitions.html",
          title: "Các cuộc thi",
          summary: "Thiên văn, Vật lý, Khoa học Trái đất, Khoa học và công nghệ không gian và Toán."
        }
      ]
    }
  };

  const body = document.body;
  const locale = body.dataset.locale;
  const page = body.dataset.page || "";
  const root = body.dataset.root || "../";

  if (locale !== "vi") return;

  const section = Object.values(sections).find((candidate) => candidate.pages(page));
  if (!section) return;

  const sidebarTarget = document.getElementById(section.sidebarId);
  if (!sidebarTarget) return;
  const compactNavigation = window.matchMedia("(max-width: 1199px), (hover: none) and (pointer: coarse)");

  function activeHref() {
    if (page.startsWith("fields/astrophysics/")) return "fields/astrophysics-and-cosmology.html";
    if (page.startsWith("fields/earth-sciences/")) return "fields/earth-sciences.html";
    return page;
  }

  function renderSidebar() {
    const currentHref = activeHref();
    const currentItem = section.items.find((item) => item.href === currentHref);
    const links = section.items.map((item) => {
      const activeClass = item.href === currentHref ? " is-active" : "";
      const currentAttr = item.href === currentHref ? ' aria-current="page"' : "";
      return `<a class="resource-link${activeClass}" href="${root}vi/${item.href}"${currentAttr}><span>${item.title}</span><span aria-hidden="true">›</span></a>`;
    }).join("");

    sidebarTarget.innerHTML = `
      <div class="resource-sidebar">
        <details class="resource-sidebar__disclosure"${compactNavigation.matches ? "" : " open"}>
          <summary class="resource-sidebar__heading">
            <h2>${section.heading}</h2>
            <span class="resource-sidebar__mobile-label">
              <span class="resource-sidebar__prompt">${section.mobilePrompt}</span>
              <span class="resource-sidebar__current">${currentItem ? currentItem.title : section.heading}</span>
            </span>
          </summary>
          <nav class="resource-list" aria-label="${section.ariaLabel}">
            <div class="resource-list__group">${links || `<div class="resource-empty">${section.emptyText}</div>`}</div>
          </nav>
        </details>
      </div>
    `;

    const disclosure = sidebarTarget.querySelector("details");
    const summary = disclosure.querySelector("summary");
    function syncSidebar() {
      disclosure.open = !compactNavigation.matches;
      summary.tabIndex = compactNavigation.matches ? 0 : -1;
    }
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
    compactNavigation.addEventListener("change", syncSidebar);
    syncSidebar();
  }

  function renderOverview() {
    const overviewTarget = document.getElementById(section.overviewId);
    if (!overviewTarget) return;

    const cards = section.items.map((item) => {
      return `<a class="resource-overview-link" href="${root}vi/${item.href}"><span>${item.title}</span><span>${item.summary}</span></a>`;
    }).join("");

    overviewTarget.innerHTML = `
      <section class="resource-summary">
        <p>${section.overviewText}</p>
        <div class="resource-overview-list">${cards || `<div class="resource-empty">${section.emptyText}</div>`}</div>
      </section>
    `;
  }

  function renderMoreFields() {
    if (section !== sections.research) return;
    const main = document.querySelector("main.field-page--quanta");
    if (!main || main.querySelector(".field-more")) return;

    const currentHref = activeHref();
    const otherItems = section.items.filter((item) => item.href !== currentHref);
    if (!otherItems.length) return;

    const cardsHtml = otherItems.map((item) => {
      const thumb = item.image
        ? `<div class="field-more__thumb"><img src="${root}${item.image}" alt="${item.title}" loading="lazy"></div>`
        : `<div class="field-more__thumb" aria-hidden="true"></div>`;
      return `
        <article class="field-more__card">
          <a class="field-more__card-link" href="${root}${locale}/${item.href}">
            ${thumb}
            <h3 class="field-more__title">${item.title}</h3>
            <p class="field-more__excerpt">${item.summary}</p>
          </a>
        </article>`;
    }).join("");

    const sectionEl = document.createElement("section");
    sectionEl.className = "field-more";
    sectionEl.setAttribute("aria-labelledby", "field-more-heading");
    sectionEl.innerHTML = `
      <div class="field-more__inner">
        <h2 id="field-more-heading" class="field-more__heading">Xem thêm</h2>
        <button type="button" class="field-more__nav field-more__nav--prev" aria-label="Lĩnh vực trước">←</button>
        <div class="field-more__viewport">
          <div class="field-more__track">${cardsHtml}</div>
        </div>
        <button type="button" class="field-more__nav field-more__nav--next" aria-label="Lĩnh vực tiếp theo">→</button>
      </div>
    `;
    main.appendChild(sectionEl);

    const track = sectionEl.querySelector(".field-more__track");
    const prevBtn = sectionEl.querySelector(".field-more__nav--prev");
    const nextBtn = sectionEl.querySelector(".field-more__nav--next");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let isAnimating = false;

    function getStep() {
      const firstCard = track.firstElementChild;
      if (!firstCard) return 0;
      const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 0;
      return firstCard.getBoundingClientRect().width + gap;
    }

    function slideNext() {
      if (isAnimating || track.children.length < 2) return;
      if (reducedMotion.matches) {
        track.appendChild(track.firstElementChild);
        return;
      }
      const step = getStep();
      isAnimating = true;
      track.style.transition = "transform 0.38s cubic-bezier(0.22, 1, 0.36, 1)";
      track.style.transform = `translate3d(-${step}px, 0, 0)`;
      let done = false;
      const finish = () => {
        if (done) return;
        done = true;
        track.removeEventListener("transitionend", finish);
        track.style.transition = "none";
        track.appendChild(track.firstElementChild);
        track.style.transform = "translate3d(0, 0, 0)";
        isAnimating = false;
      };
      track.addEventListener("transitionend", finish, { once: true });
      window.setTimeout(finish, 460);
    }

    function slidePrev() {
      if (isAnimating || track.children.length < 2) return;
      if (reducedMotion.matches) {
        track.insertBefore(track.lastElementChild, track.firstElementChild);
        return;
      }
      const step = getStep();
      isAnimating = true;
      track.style.transition = "none";
      track.insertBefore(track.lastElementChild, track.firstElementChild);
      track.style.transform = `translate3d(-${step}px, 0, 0)`;
      void track.offsetWidth;
      track.style.transition = "transform 0.38s cubic-bezier(0.22, 1, 0.36, 1)";
      track.style.transform = "translate3d(0, 0, 0)";
      let done = false;
      const finish = () => {
        if (done) return;
        done = true;
        track.removeEventListener("transitionend", finish);
        track.style.transition = "none";
        isAnimating = false;
      };
      track.addEventListener("transitionend", finish, { once: true });
      window.setTimeout(finish, 460);
    }

    nextBtn.addEventListener("click", slideNext);
    prevBtn.addEventListener("click", slidePrev);
  }

  function slugifyHeading(text, fallbackIndex) {
    const slug = text
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .replace(/Đ/g, "D")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
    return slug || `section-${fallbackIndex + 1}`;
  }

  function renderArticleToc(quantaMain) {
    const headings = Array.from(quantaMain.querySelectorAll(".field-page__inner h2"));
    if (!headings.length) {
      renderSidebar();
      return;
    }

    const usedIds = new Set(
      Array.from(document.querySelectorAll("[id]"))
        .filter((el) => !headings.includes(el))
        .map((el) => el.id)
    );

    const items = headings.map((heading, index) => {
      let id = heading.id.trim();
      if (!id) {
        const base = slugifyHeading(heading.textContent.trim(), index);
        id = base;
        let suffix = 2;
        while (usedIds.has(id)) {
          id = `${base}-${suffix++}`;
        }
        heading.id = id;
      }
      usedIds.add(id);
      return { id, title: heading.textContent.trim(), el: heading };
    });

    const linksHtml = items.map((item) => {
      return `<a class="resource-link" href="#${item.id}" data-toc-target="${item.id}"><span>${item.title}</span></a>`;
    }).join("");

    sidebarTarget.innerHTML = `
      <div class="resource-sidebar">
        <details class="resource-sidebar__disclosure"${compactNavigation.matches ? "" : " open"}>
          <summary class="resource-sidebar__heading">
            <h2>Mục lục</h2>
            <span class="resource-sidebar__mobile-label">
              <span class="resource-sidebar__prompt">Mục lục bài viết</span>
              <span class="resource-sidebar__current">${items[0].title}</span>
            </span>
          </summary>
          <nav class="resource-list" aria-label="Mục lục bài viết">
            <div class="resource-list__group">${linksHtml}</div>
          </nav>
        </details>
      </div>
    `;

    const disclosure = sidebarTarget.querySelector("details");
    const summary = disclosure.querySelector("summary");
    const currentLabel = sidebarTarget.querySelector(".resource-sidebar__current");
    const tocLinks = Array.from(sidebarTarget.querySelectorAll(".resource-link[data-toc-target]"));
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    let activeId = "";
    let pinnedId = "";
    let pinnedUntil = 0;
    let rafPending = false;

    function syncSidebar() {
      disclosure.open = !compactNavigation.matches;
      summary.tabIndex = compactNavigation.matches ? 0 : -1;
    }

    function setActive(id) {
      if (!id || id === activeId) return;
      activeId = id;
      const item = items.find((entry) => entry.id === id);
      if (item && currentLabel) currentLabel.textContent = item.title;
      tocLinks.forEach((link) => {
        const isActive = link.dataset.tocTarget === id;
        link.classList.toggle("is-active", isActive);
        if (isActive) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    }

    function updateActiveFromScroll() {
      rafPending = false;
      if (pinnedId && Date.now() < pinnedUntil) {
        setActive(pinnedId);
        return;
      }

      const threshold = 120;
      const passed = items
        .map((item) => ({ item, top: item.el.getBoundingClientRect().top }))
        .filter((entry) => entry.top <= threshold);

      if (!passed.length) {
        setActive(items[0].id);
        return;
      }

      const latestTop = Math.max(...passed.map((entry) => entry.top));
      const tied = passed.filter((entry) => Math.abs(entry.top - latestTop) < 12);
      const pinnedMatch = pinnedId ? tied.find((entry) => entry.item.id === pinnedId) : null;
      setActive(pinnedMatch ? pinnedMatch.item.id : tied[0].item.id);
    }

    function scheduleUpdate() {
      if (rafPending) return;
      rafPending = true;
      window.requestAnimationFrame(updateActiveFromScroll);
    }

    tocLinks.forEach((link) => {
      link.addEventListener("click", (event) => {
        const targetId = link.dataset.tocTarget;
        const targetItem = items.find((entry) => entry.id === targetId);
        if (!targetItem) return;

        pinnedId = targetId;
        pinnedUntil = Date.now() + 900;
        setActive(targetId);

        if (compactNavigation.matches && disclosure.open) {
          disclosure.open = false;
        }

        if (window.location.hash === `#${targetId}`) {
          event.preventDefault();
          targetItem.el.scrollIntoView({
            behavior: reducedMotion.matches ? "auto" : "smooth",
            block: "start"
          });
        }
      });
    });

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
    compactNavigation.addEventListener("change", syncSidebar);
    syncSidebar();

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    const initialHash = window.location.hash.replace(/^#/, "");
    const initialMatch = items.find((entry) => entry.id === initialHash);
    if (initialMatch) {
      pinnedId = initialMatch.id;
      pinnedUntil = Date.now() + 900;
      setActive(initialMatch.id);
    } else {
      updateActiveFromScroll();
    }
  }

  const quantaMain = section === sections.research ? document.querySelector("main.field-page--quanta") : null;
  if (quantaMain) {
    renderArticleToc(quantaMain);
  } else {
    renderSidebar();
  }
  renderOverview();
  renderMoreFields();
})();

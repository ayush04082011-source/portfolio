(function initPortfolioApp() {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const sections = data.sections;
  const pages = Array.from(document.querySelectorAll(".pp-page"));
  const navLinks = Array.from(document.querySelectorAll(".pp-navlink"));
  const mobileLinks = Array.from(document.querySelectorAll(".pp-mobile-link"));
  const progressBar = document.getElementById("progress-bar");
  const dotsWrap = document.getElementById("hud-dots");
  const prevBtn = document.getElementById("prev-btn");
  const nextBtn = document.getElementById("next-btn");
  const scrollCueText = document.getElementById("scroll-cue-text");
  const menuBtn = document.getElementById("mobile-menu-btn");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const loader = document.getElementById("loader");

  const projectsGrid = document.getElementById("projects-grid");
  const timelineItems = Array.from(document.querySelectorAll(".pp-timeline-item"));
  const modal = document.getElementById("project-modal");
  const modalCloseBtn = document.getElementById("modal-close-btn");
  const modalEyebrow = document.getElementById("modal-eyebrow");
  const modalTitle = document.getElementById("modal-title");
  const modalSummary = document.getElementById("modal-summary");
  const modalHighlights = document.getElementById("modal-highlights");
  const modalTags = document.getElementById("modal-tags");
  const modalLinks = document.getElementById("modal-links");
  const copyEmailBtn = document.getElementById("copy-email-btn");

  let activeIndex = 0;
  let lastTravelAt = 0;
  let wheelAccumulator = 0;
  let touchStartY = 0;
  let touchStartX = 0;
  let lastFocusedBeforeModal = null;

  function createSummaryFragment(parts) {
    const frag = document.createDocumentFragment();
    for (let i = 0; i < parts.length; i++) {
      const part = parts[i];
      if (part.bold) {
        const strong = document.createElement("strong");
        strong.textContent = part.text;
        frag.appendChild(strong);
      } else {
        frag.appendChild(document.createTextNode(part.text));
      }
    }
    return frag;
  }

  function createExternalAnchor(href, label, extraClass) {
    const a = document.createElement("a");
    a.href = href;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.className = extraClass;
    a.textContent = label;
    return a;
  }

  function renderProjects() {
    if (!projectsGrid) return;
    projectsGrid.innerHTML = "";

    data.projects.forEach((project) => {
      const card = document.createElement("article");
      card.className = `pp-project-card${project.featured ? " is-featured" : ""}`;

      const header = document.createElement("div");
      const topRow = document.createElement("div");
      topRow.className = "pp-project-top";

      const badge = document.createElement("span");
      badge.className = `pp-project-badge pp-project-badge--${project.accent}`;
      badge.textContent = project.badge;

      const langs = document.createElement("span");
      langs.className = "pp-project-langs";
      langs.textContent = project.languages;

      topRow.appendChild(badge);
      topRow.appendChild(langs);

      const title = document.createElement("h3");
      title.className = "pp-project-title";

      const titleBtn = document.createElement("button");
      titleBtn.type = "button";
      titleBtn.className = "pp-project-title-btn";
      titleBtn.textContent = project.title;
      titleBtn.setAttribute("aria-label", `Inspect ${project.title} project details`);
      titleBtn.addEventListener("click", () => openProjectModal(project, titleBtn));
      title.appendChild(titleBtn);

      const summary = document.createElement("p");
      summary.className = "pp-project-summary";
      summary.appendChild(createSummaryFragment(project.summaryParts));

      header.appendChild(topRow);
      header.appendChild(title);
      header.appendChild(summary);

      const foot = document.createElement("div");
      foot.className = "pp-project-foot";

      const tagList = document.createElement("div");
      tagList.className = "pp-tag-list";
      project.tags.forEach((tag) => {
        const span = document.createElement("span");
        span.className = "pp-tag";
        span.textContent = tag;
        tagList.appendChild(span);
      });

      const linkRow = document.createElement("div");
      linkRow.className = "pp-project-links";

      if (project.liveUrl) {
        const liveLink = createExternalAnchor(
          project.liveUrl,
          "Live Demo ↗",
          "pp-mini-link pp-mini-link--live"
        );
        linkRow.appendChild(liveLink);
      }

      if (project.repoUrl) {
        const repoLink = createExternalAnchor(project.repoUrl, "GitHub ↗", "pp-mini-link");
        linkRow.appendChild(repoLink);
      }

      const detailsBtn = document.createElement("button");
      detailsBtn.type = "button";
      detailsBtn.className = "pp-mini-link pp-mini-btn";
      detailsBtn.textContent = "Details";
      detailsBtn.addEventListener("click", () => openProjectModal(project, detailsBtn));
      linkRow.appendChild(detailsBtn);

      foot.appendChild(tagList);
      foot.appendChild(linkRow);

      card.appendChild(header);
      card.appendChild(foot);

      card.addEventListener("click", (e) => {
        if (!e.target.closest("a, button")) {
          openProjectModal(project, titleBtn);
        }
      });

      projectsGrid.appendChild(card);
    });
  }

  function openProjectModal(project, triggerEl) {
    if (!modal) return;
    lastFocusedBeforeModal = triggerEl || document.activeElement;

    modalEyebrow.className = `pp-eyebrow pp-eyebrow--${project.accent}`;
    modalEyebrow.textContent = `${project.badge} · ${project.languages}`;
    modalTitle.textContent = project.title;
    modalSummary.innerHTML = "";
    modalSummary.appendChild(createSummaryFragment(project.summaryParts));

    modalHighlights.innerHTML = "";
    project.highlights.forEach((line) => {
      const li = document.createElement("li");
      li.textContent = line;
      modalHighlights.appendChild(li);
    });

    modalTags.innerHTML = "";
    project.tags.forEach((tag) => {
      const span = document.createElement("span");
      span.className = "pp-tag";
      span.textContent = tag;
      modalTags.appendChild(span);
    });

    modalLinks.innerHTML = "";
    if (project.liveUrl) {
      modalLinks.appendChild(
        createExternalAnchor(project.liveUrl, "Open Live App ↗", "pp-btn pp-btn--primary")
      );
    }
    if (project.repoUrl) {
      modalLinks.appendChild(
        createExternalAnchor(project.repoUrl, "View Source on GitHub ↗", "pp-btn pp-btn--ghost")
      );
    }

    modal.hidden = false;
    modalCloseBtn.focus();
  }

  function closeProjectModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === "function") {
      lastFocusedBeforeModal.focus();
    }
  }

  function buildDots() {
    if (!dotsWrap) return;
    dotsWrap.innerHTML = "";
    sections.forEach((sec, index) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "pp-dot";
      dot.setAttribute("role", "tab");
      dot.setAttribute("aria-label", `Go to ${sec.label}`);
      dot.addEventListener("click", () => goToSection(index));
      dotsWrap.appendChild(dot);
    });
  }

  function revealTimeline() {
    timelineItems.forEach((item, idx) => {
      item.classList.remove("is-revealed");
      window.setTimeout(() => {
        item.classList.add("is-revealed");
      }, 90 + idx * 140);
    });
  }

  function setDrawerOpen(isOpen) {
    if (!menuBtn || !mobileDrawer) return;
    menuBtn.classList.toggle("is-open", isOpen);
    menuBtn.setAttribute("aria-expanded", String(isOpen));
    mobileDrawer.classList.toggle("is-open", isOpen);
    mobileDrawer.setAttribute("aria-hidden", String(!isOpen));
  }

  function updateHUD(index) {
    const current = sections[index];
    const progressPct = ((index + 1) / sections.length) * 100;
    if (progressBar) {
      progressBar.style.width = `${progressPct}%`;
    }

    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link.dataset.nav === current.id);
    });

    mobileLinks.forEach((link) => {
      link.classList.toggle("is-active", link.dataset.nav === current.id);
    });

    if (dotsWrap) {
      Array.from(dotsWrap.children).forEach((dot, i) => {
        const active = i === index;
        dot.classList.toggle("is-active", active);
        dot.setAttribute("aria-selected", String(active));
      });
    }

    if (prevBtn) {
      const prevSection = sections[index - 1];
      prevBtn.disabled = index === 0;
      prevBtn.textContent = prevSection ? `← ${prevSection.label}` : "← home";
    }

    if (nextBtn) {
      const nextSection = sections[index + 1];
      nextBtn.disabled = index === sections.length - 1;
      nextBtn.textContent = nextSection ? `${nextSection.label} →` : "end →";
    }

    if (scrollCueText) {
      scrollCueText.textContent =
        index === sections.length - 1 ? "BACK TO START · ↑" : "SCROLL TO TRAVEL · ↓";
    }
  }

  function goToSection(index, updateHash = true) {
    const clamped = Math.max(0, Math.min(sections.length - 1, index));
    activeIndex = clamped;
    const targetId = sections[clamped].id;

    pages.forEach((page, i) => {
      const isActive = i === clamped;
      page.classList.toggle("is-active", isActive);
      if (isActive) {
        page.scrollTop = 0;
      }
    });

    updateHUD(clamped);
    setDrawerOpen(false);

    if (targetId === "experience") {
      revealTimeline();
    }

    if (updateHash) {
      const desiredHash = `#/${targetId}`;
      if (window.location.hash !== desiredHash) {
        history.replaceState(null, "", desiredHash);
      }
    }
  }

  function resolveHashIndex() {
    const raw = window.location.hash.replace(/^#\/?/, "").trim().toLowerCase();
    if (!raw || raw === "blank") return 0;
    const found = sections.findIndex((s) => s.id === raw);
    return found >= 0 ? found : 0;
  }

  function handleNavClick(e) {
    const link = e.target.closest("[data-nav]");
    if (!link) return;
    const targetId = link.getAttribute("data-nav");
    const idx = sections.findIndex((s) => s.id === targetId);
    if (idx >= 0) {
      e.preventDefault();
      goToSection(idx);
    }
  }

  function handleWheel(e) {
    if (modal && !modal.hidden) return;
    if (mobileDrawer && mobileDrawer.classList.contains("is-open")) return;

    const activePage = pages[activeIndex];
    if (!activePage) return;

    const now = Date.now();
    if (now - lastTravelAt < 650) {
      wheelAccumulator = 0;
      return;
    }

    const canScroll = activePage.scrollHeight > activePage.clientHeight + 4;
    const atTop = activePage.scrollTop <= 4;
    const atBottom = activePage.scrollTop + activePage.clientHeight >= activePage.scrollHeight - 4;

    if (e.deltaY > 0 && canScroll && !atBottom) {
      wheelAccumulator = 0;
      return;
    }

    if (e.deltaY < 0 && canScroll && !atTop) {
      wheelAccumulator = 0;
      return;
    }

    wheelAccumulator += e.deltaY;
    if (Math.abs(wheelAccumulator) < 42) return;

    if (wheelAccumulator > 0 && activeIndex < sections.length - 1) {
      lastTravelAt = now;
      wheelAccumulator = 0;
      goToSection(activeIndex + 1);
    } else if (wheelAccumulator < 0 && activeIndex > 0) {
      lastTravelAt = now;
      wheelAccumulator = 0;
      goToSection(activeIndex - 1);
    } else {
      wheelAccumulator = 0;
    }
  }

  function setupCustomCursor() {
    const ring = document.getElementById("cursor-ring");
    const dot = document.getElementById("cursor-dot");
    if (!ring || !dot) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    window.addEventListener("pointermove", (e) => {
      ring.style.opacity = "1";
      dot.style.opacity = "1";
      ring.style.left = `${e.clientX}px`;
      ring.style.top = `${e.clientY}px`;
      dot.style.left = `${e.clientX}px`;
      dot.style.top = `${e.clientY}px`;

      const interactive = e.target.closest(
        "a, button, .pp-project-card, .pp-sphere, [role='button']"
      );
      ring.classList.toggle("is-hovering", Boolean(interactive));
    });

    document.addEventListener("mouseleave", () => {
      ring.style.opacity = "0";
      dot.style.opacity = "0";
    });
  }

  // Event Wiring
  document.addEventListener("click", handleNavClick);
  window.addEventListener("wheel", handleWheel, { passive: true });
  window.addEventListener("hashchange", () => goToSection(resolveHashIndex(), false));

  document.addEventListener("touchstart", (e) => {
    if (e.touches.length !== 1) return;
    touchStartY = e.touches[0].clientY;
    touchStartX = e.touches[0].clientX;
  }, { passive: true });

  document.addEventListener("touchend", (e) => {
    if (modal && !modal.hidden) return;
    if (mobileDrawer && mobileDrawer.classList.contains("is-open")) return;
    if (e.target.closest("#skill-sphere")) return;
    if (e.changedTouches.length !== 1) return;

    const dy = touchStartY - e.changedTouches[0].clientY;
    const dx = Math.abs(touchStartX - e.changedTouches[0].clientX);
    if (Math.abs(dy) < 55 || Math.abs(dy) < dx) return;

    const activePage = pages[activeIndex];
    const canScroll = activePage.scrollHeight > activePage.clientHeight + 4;
    const atTop = activePage.scrollTop <= 4;
    const atBottom = activePage.scrollTop + activePage.clientHeight >= activePage.scrollHeight - 4;

    if (dy > 0 && (!canScroll || atBottom) && activeIndex < sections.length - 1) {
      goToSection(activeIndex + 1);
    } else if (dy < 0 && (!canScroll || atTop) && activeIndex > 0) {
      goToSection(activeIndex - 1);
    }
  }, { passive: true });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (modal && !modal.hidden) {
        closeProjectModal();
        return;
      }
      if (mobileDrawer && mobileDrawer.classList.contains("is-open")) {
        setDrawerOpen(false);
        return;
      }
    }

    if (modal && !modal.hidden) return;

    if (e.key === "ArrowRight" || e.key === "PageDown") {
      e.preventDefault();
      goToSection(activeIndex + 1);
    } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
      e.preventDefault();
      goToSection(activeIndex - 1);
    }
  });

  if (prevBtn) {
    prevBtn.addEventListener("click", () => goToSection(activeIndex - 1));
  }
  if (nextBtn) {
    nextBtn.addEventListener("click", () => goToSection(activeIndex + 1));
  }
  if (menuBtn) {
    menuBtn.addEventListener("click", () => {
      const isOpen = mobileDrawer.classList.contains("is-open");
      setDrawerOpen(!isOpen);
    });
  }
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target.dataset.closeModal === "true") {
        closeProjectModal();
      }
    });
  }
  if (modalCloseBtn) {
    modalCloseBtn.addEventListener("click", closeProjectModal);
  }
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      const email = copyEmailBtn.dataset.email || "";
      try {
        await navigator.clipboard.writeText(email);
        copyEmailBtn.textContent = "Copied ✓";
        window.setTimeout(() => {
          copyEmailBtn.textContent = "Copy";
        }, 1800);
      } catch (_) {
        copyEmailBtn.textContent = "ayush04082011@gmail.com";
      }
    });
  }

  // Initialize
  renderProjects();
  buildDots();
  setupCustomCursor();
  goToSection(resolveHashIndex(), false);

  function hideLoader() {
    window.setTimeout(() => {
      if (loader) loader.classList.add("is-hidden");
    }, 320);
  }

  if (document.readyState === "complete") {
    hideLoader();
  } else {
    window.addEventListener("load", hideLoader);
  }
})();

const menuButton = document.querySelector(".menu-toggle");
    const navigation = document.querySelector("#nav-links");

    menuButton.addEventListener("click", () => {
      const isOpen = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "เปิดเมนู" : "ปิดเมนู");
      navigation.classList.toggle("is-open", !isOpen);
    });

    navigation.addEventListener("click", (event) => {
      if (event.target.closest("a")) {
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "เปิดเมนู");
        navigation.classList.remove("is-open");
      }
    });

    document.querySelector("#year").textContent = new Date().getFullYear();

    const projectTrack = document.querySelector("#projects-track");
    const projectCards = Array.from(projectTrack.querySelectorAll(".project-card"));
    const projectDots = document.querySelector("#projects-dots");
    const projectStatus = document.querySelector("#projects-status");
    const previousProjectButton = document.querySelector("#projects-prev");
    const nextProjectButton = document.querySelector("#projects-next");

    function getProjectStep() {
      const gap = parseFloat(getComputedStyle(projectTrack).gap) || 0;
      return projectCards[0].getBoundingClientRect().width + gap;
    }

    function getLastProjectIndex() {
      const visibleCount = Math.max(1, Math.round(projectTrack.clientWidth / getProjectStep()));
      return Math.max(0, projectCards.length - visibleCount);
    }

    function goToProject(index) {
      const target = Math.max(0, Math.min(index, getLastProjectIndex()));
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      projectTrack.scrollTo({
        left: target * getProjectStep(),
        behavior: reducedMotion ? "auto" : "smooth"
      });
    }

    function updateProjectCarousel() {
      const lastIndex = getLastProjectIndex();
      const activeIndex = Math.min(lastIndex, Math.round(projectTrack.scrollLeft / getProjectStep()));

      previousProjectButton.disabled = activeIndex === 0;
      nextProjectButton.disabled = activeIndex === lastIndex;
      projectStatus.textContent = `ผลงาน ${activeIndex + 1} จาก ${lastIndex + 1}`;

      projectDots.querySelectorAll(".carousel-dot").forEach((dot, index) => {
        dot.setAttribute("aria-current", String(index === activeIndex));
      });
    }

    function renderProjectDots() {
      const lastIndex = getLastProjectIndex();
      projectDots.replaceChildren();

      for (let index = 0; index <= lastIndex; index += 1) {
        const dot = document.createElement("button");
        dot.className = "carousel-dot";
        dot.type = "button";
        dot.setAttribute("aria-label", `แสดงผลงานชุดที่ ${index + 1} จาก ${lastIndex + 1}`);
        dot.setAttribute("aria-current", String(index === 0));
        dot.addEventListener("click", () => goToProject(index));
        projectDots.append(dot);
      }

      updateProjectCarousel();
    }

    previousProjectButton.addEventListener("click", () => {
      goToProject(Math.round(projectTrack.scrollLeft / getProjectStep()) - 1);
    });
    nextProjectButton.addEventListener("click", () => {
      goToProject(Math.round(projectTrack.scrollLeft / getProjectStep()) + 1);
    });
    projectTrack.addEventListener("scroll", updateProjectCarousel, { passive: true });
    window.addEventListener("resize", renderProjectDots);
    renderProjectDots();

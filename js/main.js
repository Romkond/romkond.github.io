(() => {
  const root = document.documentElement;
  const stored = localStorage.getItem("theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  root.dataset.theme = stored || (prefersDark ? "dark" : "light");

  const themeBtn = document.getElementById("theme-toggle");
  themeBtn?.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    localStorage.setItem("theme", root.dataset.theme);
  });

  const nav = document.getElementById("site-nav");
  document.getElementById("nav-toggle")?.addEventListener("click", () => {
    nav.classList.toggle("is-open");
  });
  nav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => nav.classList.remove("is-open"));
  });

  const sections = [...document.querySelectorAll("main section[id]")];
  const navLinks = [...document.querySelectorAll(".nav a[href^='#']")];
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    });
  }, { rootMargin: "-40% 0px -50% 0px", threshold: 0.01 });
  sections.forEach((section) => spy.observe(section));

  document.querySelectorAll(".task-toggle").forEach((btn) => {
    btn.addEventListener("click", () => {
      const task = btn.closest(".task");
      const open = !task.classList.contains("is-open");
      task.classList.toggle("is-open", open);
      btn.setAttribute("aria-expanded", String(open));
    });
  });

  const tasks = [...document.querySelectorAll(".task")];
  const typeRow = document.querySelector(".filters[data-axis='type']");
  const projectRow = document.querySelector(".filters[data-axis='project']");

  if (typeRow && projectRow) {
    let category = "all";
    let project = "all";
    const typeChips = [...typeRow.querySelectorAll(".chip")];
    const projectChips = [...projectRow.querySelectorAll(".chip")];
    const paint = () => {
      typeChips.forEach((chip) => chip.classList.toggle("is-active", chip.dataset.filter === category));
      projectChips.forEach((chip) => chip.classList.toggle("is-active", chip.dataset.project === project));
      let shown = 0;
      tasks.forEach((task) => {
        const catOk = category === "all" || task.dataset.category === category;
        const projOk = project === "all" || task.dataset.project === project;
        task.hidden = !(catOk && projOk);
        if (!task.hidden) shown += 1;
      });
      const empty = document.getElementById("tasks-empty");
      if (empty) empty.hidden = shown !== 0;
    };
    typeChips.forEach((chip) => {
      chip.addEventListener("click", () => {
        category = chip.dataset.filter;
        paint();
      });
    });
    projectChips.forEach((chip) => {
      chip.addEventListener("click", () => {
        project = chip.dataset.project;
        paint();
      });
    });
    document.querySelectorAll("[data-filter-jump], [data-project-jump]").forEach((el) => {
      el.addEventListener("click", (event) => {
        event.preventDefault();
        category = el.dataset.filterJump || "all";
        project = el.dataset.projectJump || "all";
        paint();
        document.getElementById("tasks")?.scrollIntoView({ behavior: "smooth" });
      });
    });
  } else {
    const chips = [...document.querySelectorAll(".filters .chip")];
    const applyFilter = (value) => {
      chips.forEach((chip) => chip.classList.toggle("is-active", chip.dataset.filter === value));
      tasks.forEach((task) => {
        task.hidden = value !== "all" && task.dataset.category !== value;
      });
    };
    chips.forEach((chip) => {
      chip.addEventListener("click", () => applyFilter(chip.dataset.filter));
    });
    document.querySelectorAll("[data-filter-jump]").forEach((el) => {
      el.addEventListener("click", (event) => {
        event.preventDefault();
        applyFilter(el.dataset.filterJump);
        document.getElementById("tasks")?.scrollIntoView({ behavior: "smooth" });
      });
    });
  }

  document.querySelectorAll(".card-cut").forEach((btn) => {
    btn.addEventListener("click", () => {
      const proof = btn.closest(".card-proof");
      const open = !proof.classList.contains("is-open");
      proof.classList.toggle("is-open", open);
      btn.setAttribute("aria-expanded", String(open));
    });
  });

  const lightbox = document.createElement("div");
  lightbox.className = "lightbox";
  lightbox.hidden = true;
  lightbox.innerHTML = '<button type="button" class="lightbox-close" aria-label="Close">&times;</button><img alt="">';
  document.body.appendChild(lightbox);
  const lightImg = lightbox.querySelector("img");
  const lightClose = lightbox.querySelector(".lightbox-close");
  let lightFrom = null;

  const closeLightbox = () => {
    if (lightbox.hidden) return;
    lightbox.hidden = true;
    lightImg.removeAttribute("src");
    document.body.classList.remove("lightbox-open");
    lightFrom?.focus();
    lightFrom = null;
  };

  document.querySelectorAll(".shot-open").forEach((btn) => {
    btn.addEventListener("click", () => {
      const img = btn.querySelector("img");
      lightImg.src = img.currentSrc || img.src;
      lightImg.alt = img.alt;
      lightbox.hidden = false;
      document.body.classList.add("lightbox-open");
      lightFrom = btn;
      lightClose.focus();
    });
  });

  lightClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeLightbox();
  });

  const hashed = document.getElementById(location.hash.slice(1));
  if (hashed && hashed.classList.contains("task")) {
    hashed.hidden = false;
    hashed.classList.add("is-open");
    const toggle = hashed.querySelector(".task-toggle");
    if (toggle) toggle.setAttribute("aria-expanded", "true");
  }

  const cal = document.getElementById("gh-cal");
  if (cal) {
    const levels = "00000000000000000001000000000000000010010000101100000000001000000111000410220000000000001000100100011111001000000010000000000000000000110000000010000000000000010011121000000000000000011112100102200111110021011001110200111220002221001221100021010012100001131100101020001101001111100011010012000001111200132210002214002111300413120000001001221000021120034330001030000111000";
    const frag = document.createDocumentFragment();
    for (let i = 0; i < levels.length; i += 1) {
      const cell = document.createElement("i");
      cell.dataset.level = levels[i];
      if (i >= 368) cell.className = "is-future";
      frag.appendChild(cell);
    }
    cal.appendChild(frag);
  }
})();

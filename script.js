(function () {
  "use strict";

  const C = window.CONTENT;
  const root = document.documentElement;
  const PDF = { ru: "cv/Grigorii_Kruchinin_CV_RU.pdf", en: "cv/Grigorii_Kruchinin_CV_EN.pdf" };

  const get = (obj, path) => path.split(".").reduce((o, k) => (o == null ? o : o[k]), obj);

  function el(tag, attrs, children) {
    const node = document.createElement(tag);
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) {
        if (v == null || v === false) continue;
        if (k === "class") node.className = v;
        else if (k === "text") node.textContent = v;
        else node.setAttribute(k, v);
      }
    }
    (children || []).forEach((c) => c && node.append(c));
    return node;
  }

  function formatPeriod(period, lang, presentLabel) {
    const fmt = new Intl.DateTimeFormat(lang === "ru" ? "ru-RU" : "en-US", { month: "short", year: "numeric" });
    const toText = (ym) => {
      if (!ym) return presentLabel;
      const [y, m] = ym.split("-").map(Number);
      return fmt.format(new Date(y, m - 1, 1)).replace(" г.", "");
    };
    return `${toText(period[0])} — ${toText(period[1])}`;
  }

  function safeUrl(url) {
    return /^https:\/\//.test(url || "") ? url : null;
  }

  function render(lang) {
    const t = C[lang];

    root.setAttribute("lang", lang);
    document.title = t.meta.title;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", t.meta.description);

    document.querySelectorAll("[data-k]").forEach((node) => {
      const v = get(t, node.getAttribute("data-k"));
      if (typeof v === "string") node.textContent = v;
    });
    document.querySelector(".avatar-img").alt = t.name;

    // About
    const about = document.getElementById("aboutBody");
    about.replaceChildren(...t.about.map((p) => el("p", { text: p })));

    // Skills
    document.getElementById("skillsBody").replaceChildren(
      ...t.skills.map((s) =>
        el("div", { class: "skill-block" }, [
          el("h3", { class: "skill-badge", text: s.title }),
          el("ul", null, s.items.map((i) => el("li", { text: i }))),
        ])
      )
    );

    // Experience
    document.getElementById("expBody").replaceChildren(
      ...t.experience.map((job) => {
        const company = safeUrl(job.url)
          ? el("a", { href: job.url, target: "_blank", rel: "noopener", text: job.company })
          : document.createTextNode(job.company);
        return el("article", { class: "job-card" }, [
          el("header", { class: "job-header" }, [
            el("div", { class: "job-title-row" }, [
              el("h3", { class: "job-company" }, [company]),
              el("span", { class: "job-years", text: formatPeriod(job.period, lang, t.ui.present) }),
            ]),
            el("p", { class: "job-role", text: `${job.role} · ${job.place}` }),
            el("p", { class: "job-sub", text: job.summary }),
          ]),
          el("ul", { class: "job-bullets" }, job.bullets.map((b) => el("li", { text: b }))),
          job.stack ? el("p", { class: "job-stack", text: job.stack }) : null,
        ]);
      })
    );

    // Projects
    document.getElementById("projectsBody").replaceChildren(
      ...t.projects.map((p) => {
        const url = safeUrl(p.url);
        return el("article", { class: "project-card" }, [
          el("h3", { class: "project-name", text: p.name }),
          el("p", { class: "project-tag", text: p.tag }),
          el("p", { class: "project-text", text: p.text }),
          url
            ? el("a", { class: "project-link", href: url, target: "_blank", rel: "noopener", text: `${t.ui.source} →` })
            : el("span", { class: "project-link muted", text: t.ui.private }),
        ]);
      })
    );

    // Learning & education
    const line = (title, org, extra) =>
      el("li", null, [
        el("span", { class: "pl-title", text: title }),
        el("span", { class: "pl-meta", text: [org, extra].filter(Boolean).join(" · ") }),
      ]);
    document.getElementById("learningBody").replaceChildren(...t.learning.map((x) => line(x.title, x.org, x.year)));
    document.getElementById("educationBody").replaceChildren(...t.education.map((x) => line(x.title, x.org, x.years)));
    document.getElementById("languagesBody").replaceChildren(...t.languages.map((x) => line(x.title, x.level)));

    // Controls
    const dl = document.getElementById("downloadResume");
    dl.setAttribute("href", PDF[lang]);
    const langBtn = document.getElementById("langToggle");
    langBtn.setAttribute("aria-label", t.ui.langSwitch);
    langBtn.dataset.lang = lang;
    updateThemeLabel();

    try { localStorage.setItem("lang", lang); } catch (e) { /* private mode */ }
  }

  // ===== Theme =====
  const themeBtn = document.getElementById("themeToggle");
  const currentLang = () => (root.getAttribute("lang") === "en" ? "en" : "ru");

  function updateThemeLabel() {
    const dark = root.getAttribute("data-theme") !== "light";
    const ui = C[currentLang()].ui;
    themeBtn.setAttribute("aria-label", dark ? ui.themeToLight : ui.themeToDark);
    themeBtn.setAttribute("title", dark ? ui.themeToLight : ui.themeToDark);
  }

  themeBtn.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    root.setAttribute("data-theme", next);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", next === "light" ? "#f6f6f8" : "#0d0d0f");
    try { localStorage.setItem("theme", next); } catch (e) { /* private mode */ }
    updateThemeLabel();
  });

  // ===== Language =====
  document.getElementById("langToggle").addEventListener("click", () => {
    render(currentLang() === "ru" ? "en" : "ru");
  });

  document.getElementById("year").textContent = new Date().getFullYear();
  render(currentLang());
})();

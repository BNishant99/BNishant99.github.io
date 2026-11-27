/* Renders every page from SITE (content.js). You normally don't need to edit this file. */
(function () {
  "use strict";
  const S = SITE;
  const page = document.body.dataset.page;
  const params = new URLSearchParams(location.search);
  const $ = (sel, root = document) => root.querySelector(sel);

  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const topicBySlug = (slug) => S.topics.find((t) => t.slug === slug);
  const projectsIn = (slug) => S.projects.filter((p) => p.topic === slug);
  const projUrl = (p) => `project.html?p=${encodeURIComponent(p.slug)}`;
  const topicUrl = (t) => `topic.html?t=${encodeURIComponent(t.slug)}`;
  const arrow = '<span aria-hidden="true">&rsaquo;</span>';

  /* ------------------------------------------------------------------
     Illustrated placeholder art (used when no image/video is supplied)
     ------------------------------------------------------------------ */
  let gid = 0;
  function art(kind) {
    const id = "g" + ++gid;
    const W = 320, H = 180;
    let body = "";
    const bg = `<defs><radialGradient id="${id}" cx="50%" cy="45%" r="75%">
      <stop offset="0" stop-color="#14406a"/><stop offset="1" stop-color="#0a1729"/></radialGradient></defs>
      <rect width="${W}" height="${H}" fill="url(#${id})"/>`;

    const streamlines = (cx, cy, rx, ry, n = 22, op = 0.45) => {
      let s = "";
      for (let i = 0; i < n; i++) {
        const y0 = 14 + (i * (H - 28)) / (n - 1);
        const d = y0 - cy, sign = d >= 0 ? 1 : -1;
        const amp = Math.max(0, ry + 8 - Math.abs(d)) * 0.9;
        let pts = [];
        for (let x = 6; x <= W - 6; x += 8) {
          const g = Math.exp(-Math.pow((x - cx) / (rx * 1.15), 2));
          pts.push(`${x},${(y0 + sign * amp * g).toFixed(1)}`);
        }
        s += `<polyline points="${pts.join(" ")}" fill="none" stroke="#3fd0dc" stroke-width="0.6" opacity="${op}"/>`;
      }
      return s;
    };

    if (kind === "stalactite") {
      body = `<path d="M118 0 L202 0 L182 52 L168 108 L160 136 L152 108 L138 52 Z" fill="#a3afbd" stroke="#dbe4ec" stroke-width="1"/>`;
      for (let i = 1; i <= 7; i++) {
        const r = 14 + i * 7;
        body += `<path d="M${160 - r} ${150 - r * 0.15} A ${r} ${r * 0.9} 0 0 0 ${160 + r} ${150 - r * 0.15}" fill="none" stroke="#3fd0dc" stroke-width="0.6" opacity="${0.5 - i * 0.05}"/>`;
      }
      body += `<ellipse cx="160" cy="150" rx="13" ry="17" fill="#1b7f99" fill-opacity="0.75" stroke="#5ee6ef" stroke-width="1.6"/>`;
    } else if (kind === "bubbles") {
      body = `<rect x="0" y="150" width="${W}" height="30" fill="#1b3550"/>`;
      for (let x = 0; x < W; x += 8) body += `<line x1="${x}" y1="152" x2="${x + 5}" y2="148" stroke="#6b8bab" stroke-width="0.7"/>`;
      [[70, 126, 22], [140, 100, 42], [212, 118, 30], [272, 66, 12], [104, 48, 8], [236, 36, 6]].forEach(([cx, cy, r]) => {
        body += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#1b6f8c" fill-opacity="0.35" stroke="#5ee6ef" stroke-width="1.2"/>
          <path d="M${cx - r * 0.6} ${cy - r * 0.45} A ${r * 0.75} ${r * 0.75} 0 0 1 ${cx + r * 0.1} ${cy - r * 0.75}" fill="none" stroke="#bff6fa" stroke-width="0.9" opacity="0.8"/>`;
      });
    } else if (kind === "wave") {
      const wave = (off) => {
        let d = `M0 ${H}`;
        for (let x = 0; x <= W; x += 4) {
          const y = 112 + off + 10 * Math.sin(x / 26) + 7 * Math.sin(x / 11 + 1.3) + 5 * Math.sin(x / 47 + 0.4);
          d += ` L${x} ${y.toFixed(1)}`;
        }
        return d + ` L${W} ${H} Z`;
      };
      body = `<path d="${wave(0)}" fill="#11506e" stroke="#5ee6ef" stroke-width="1.4"/>`;
      for (let k = 1; k <= 8; k++) body += `<path d="${wave(k * 6)}" fill="none" stroke="#3fd0dc" stroke-width="0.5" opacity="${0.45 - k * 0.04}"/>`;
    } else {
      body = streamlines(160, 90, 44, 56);
      for (let k = 0; k < 6; k++) body += `<ellipse cx="${160 - k * 1.5}" cy="${90 + k * 1.2}" rx="${44 - k * 6}" ry="${56 - k * 7}" fill="none" stroke="#3fd0dc" stroke-width="0.5" opacity="0.35"/>`;
      body += `<ellipse cx="160" cy="90" rx="44" ry="56" fill="#1b6f8c" fill-opacity="0.35" stroke="#46dbe6" stroke-width="2"/>
        <ellipse cx="155" cy="72" rx="13" ry="12" fill="#5ee6ef" fill-opacity="0.3"/>`;
    }
    return `<svg class="art" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${bg}${body}</svg>`;
  }

  /* Media: video file > YouTube > image > illustrated art */
  function media(item, { controls = false, hover = false, autoplay = false } = {}) {
    if (item.youtube) {
      return `<iframe src="https://www.youtube-nocookie.com/embed/${esc(item.youtube)}" title="${esc(item.caption || item.title || "Video")}"
        allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe>`;
    }
    if (item.video) {
      const poster = item.poster || item.cover || item.image;
      const attrs = [
        "muted", "playsinline", "loop", 'preload="metadata"',
        controls ? "controls" : "", autoplay ? "autoplay" : "",
        hover ? 'data-hover="1"' : "", poster ? `poster="${esc(poster)}"` : ""
      ].join(" ");
      return `<video ${attrs} src="${esc(item.video)}" aria-label="${esc(item.caption || item.title || "Simulation video")}"></video>`;
    }
    const img = item.cover || item.image;
    if (img) return `<img src="${esc(img)}" alt="${esc(item.caption || item.title || "")}" loading="lazy">`;
    return art(item.art);
  }

  /* ------------------------------------------------------------------
     Header & footer
     ------------------------------------------------------------------ */
  function header() {
    const nav = [
      ["home", "index.html", "Home"],
      ["research", "research.html", "Research"],
      ["experience", "experience.html", "Experience"],
      ...(S.publications.length ? [["publications", "publications.html", "Publications"]] : []),
      ["about", "about.html", "About"]
    ];
    const active = page === "topic" || page === "project" ? "research" : page;
    $("#site-header").innerHTML = `
      <header class="site-header">
        <div class="wrap nav-wrap">
          <a class="logo" href="index.html">${esc(S.name.toUpperCase())}</a>
          <button class="nav-toggle" aria-label="Menu" aria-expanded="false"><span></span><span></span><span></span></button>
          <nav class="nav" aria-label="Main">
            ${nav.map(([k, href, label]) => `<a href="${href}"${k === active ? ' class="active" aria-current="page"' : ""}>${label}</a>`).join("")}
            ${S.cv ? `<a href="${esc(S.cv)}" target="_blank" rel="noopener" class="nav-cv">CV</a>` : ""}
          </nav>
        </div>
      </header>`;
    const btn = $(".nav-toggle");
    btn.addEventListener("click", () => {
      const open = document.body.classList.toggle("nav-open");
      btn.setAttribute("aria-expanded", open);
    });
  }

  function socialLinks() {
    const names = { scholar: "Google Scholar", github: "GitHub", linkedin: "LinkedIn", orcid: "ORCID", researchgate: "ResearchGate" };
    return Object.entries(S.links || {}).filter(([, v]) => v)
      .map(([k, v]) => `<a href="${esc(v)}" target="_blank" rel="noopener">${names[k] || k}</a>`).join("");
  }

  function footer() {
    $("#site-footer").innerHTML = `
      <footer class="site-footer">
        <div class="wrap footer-wrap">
          <div>
            <div class="logo">${esc(S.fullName)}</div>
            <p class="muted small">${esc(S.role)}<br>${esc(S.affiliation)}</p>
          </div>
          <div class="footer-links">
            <a href="mailto:${esc(S.email)}">${esc(S.email)}</a>
            ${socialLinks()}
          </div>
        </div>
        <div class="wrap small muted copyright">&copy; ${new Date().getFullYear()} ${esc(S.fullName)}</div>
      </footer>`;
  }

  /* ------------------------------------------------------------------
     Reusable cards
     ------------------------------------------------------------------ */
  const topicCard = (t) => {
    const n = projectsIn(t.slug).length;
    const up = (t.upcoming || []).length;
    const label = n ? `View ${n} project${n === 1 ? "" : "s"}` : up ? "See upcoming work" : "View";
    return `
    <a class="topic-card" href="${topicUrl(t)}">
      <div class="thumb">${media(t)}</div>
      <div class="topic-body">
        <h3>${esc(t.title)}</h3>
        <p>${esc(t.short)}</p>
        <span class="link">${label} ${arrow}</span>
      </div>
    </a>`;
  };

  const projectCard = (p) => `
    <a class="project-card" href="${projUrl(p)}">
      <div class="thumb">${media(p, { hover: true })}${p.video ? '<span class="badge">Video</span>' : ""}</div>
      <div class="project-body">
        <h3>${esc(p.cardTitle || p.title)}</h3>
        <p>${esc(p.short)}</p>
        <span class="link">Open project ${arrow}</span>
      </div>
    </a>`;

  function notFound(what, back, label) {
    document.title = `Not found | ${S.name}`;
    return `<section class="wrap page-head"><h1>${what} not found</h1>
      <p class="lead">It may have been moved or renamed.</p><p><a class="btn btn-dark" href="${back}">${label}</a></p></section>`;
  }

  /* ------------------------------------------------------------------
     Pages
     ------------------------------------------------------------------ */
  const pages = {};

  pages.home = () => {
    const h = S.hero;
    const featured = S.projects.filter((p) => p.featured);
    return `
    <section class="wrap hero">
      <div class="hero-text">
        ${h.kicker ? `<p class="kicker">${esc(h.kicker)}</p>` : ""}
        <h1>${esc(h.title).replace(/\^(\w)/g, "<sup>$1</sup>")}</h1>
        ${(h.keywords || []).length ? `<p class="keywords">${h.keywords.map(esc).join('<span class="sep">|</span>')}</p>` : ""}
        <p class="intro">${esc(S.intro)}</p>
        <div class="btn-row">
          <a class="btn btn-dark" href="research.html">Explore Research</a>
          ${S.cv ? `<a class="btn btn-light" href="${esc(S.cv)}" target="_blank" rel="noopener">Download CV</a>` : `<a class="btn btn-light" href="mailto:${esc(S.email)}">Contact</a>`}
        </div>
      </div>
      <figure class="hero-media">
        <div class="frame">${media(h, { autoplay: true })}</div>
        ${h.caption ? `<figcaption class="kicker">${esc(h.caption)}</figcaption>` : ""}
      </figure>
    </section>

    <section class="wrap quicklinks">
      <a href="#vision"><span class="num">01</span>Research vision</a>
      <a href="research.html"><span class="num">02</span>Research topics</a>
      <a href="#selected"><span class="num">03</span>Selected projects</a>
    </section>

    ${S.vision ? `
    <section class="wrap section vision" id="vision">
      <p class="kicker">${esc(S.vision.kicker)}</p>
      <h2 class="vision-title">${esc(S.vision.title)}</h2>
      <p class="vision-lead">${esc(S.vision.lead)}</p>
      <div class="pillars">
        ${S.vision.pillars.map((p, i) => `
          <div class="pillar"><span class="num">0${i + 1}</span><h3>${esc(p.name)}</h3><p>${esc(p.text)}</p></div>`).join("")}
      </div>
      ${(S.vision.goals || []).length ? `<h3 class="goals-title">${esc(S.vision.goalsTitle)}</h3>
      <ul class="goals">${S.vision.goals.map((g) => `<li>${esc(g)}</li>`).join("")}</ul>` : ""}
    </section>` : ""}

    <section class="wrap section">
      <div class="section-head"><h2>Research areas</h2><a class="link" href="research.html">All topics ${arrow}</a></div>
      <div class="topic-grid">${S.topics.map(topicCard).join("")}</div>
    </section>

    ${featured.length ? `
    <section class="wrap section" id="selected">
      <div class="section-head"><h2>Selected projects</h2></div>
      <div class="project-grid">${featured.map(projectCard).join("")}</div>
    </section>` : ""}`;
  };

  pages.research = () => {
    document.title = `Research | ${S.name}`;
    return `
    <section class="wrap page-head">
      <h1>Research</h1>
      <p class="lead">Explore research areas and the projects within each topic.</p>
    </section>
    <section class="wrap section-tight"><div class="topic-grid">${S.topics.map(topicCard).join("")}</div></section>`;
  };

  pages.topic = () => {
    const t = topicBySlug(params.get("t"));
    if (!t) return notFound("Topic", "research.html", "Back to Research");
    document.title = `${t.title} | ${S.name}`;
    const ps = projectsIn(t.slug);
    return `
    <section class="wrap page-head">
      <nav class="crumbs" aria-label="Breadcrumb"><a href="research.html">Research</a><span>/</span><span>${esc(t.title)}</span></nav>
      <h1>${esc(t.title)}</h1>
      <p class="lead">${esc(t.description)}</p>
    </section>
    <section class="wrap section-tight">
      ${ps.length ? `<div class="project-grid">${ps.map(projectCard).join("")}</div>` : ((t.upcoming || []).length ? "" : '<p class="muted">Projects coming soon.</p>')}
    </section>
    ${(t.upcoming || []).length ? `
    <section class="wrap section-tight upcoming">
      <h2 class="h2-rule">Upcoming</h2>
      <div class="upcoming-grid">
        ${t.upcoming.map((x) => `
          <div class="upcoming-card"><span class="tag">Upcoming</span><h3>${esc(x.title)}</h3><p>${esc(x.short)}</p></div>`).join("")}
      </div>
    </section>` : ""}`;
  };

  pages.project = () => {
    const p = S.projects.find((x) => x.slug === params.get("p"));
    if (!p) return notFound("Project", "research.html", "Back to Research");
    const t = topicBySlug(p.topic) || { title: "", slug: "" };
    document.title = `${p.title} | ${S.name}`;
    const siblings = projectsIn(p.topic);
    const i = siblings.indexOf(p);
    const prev = siblings[i - 1], next = siblings[i + 1];
    const gallery = p.gallery || [];
    return `
    <section class="wrap page-head">
      <nav class="crumbs kicker" aria-label="Breadcrumb"><a href="research.html">Research</a><span>/</span><a href="${topicUrl(t)}">${esc(t.title)}</a></nav>
      <h1 class="h1-sm">${esc(p.title)}</h1>
      <p class="lead">${esc(p.subtitle || p.short)}</p>
    </section>
    <section class="wrap project-main">
      <div class="main-media-wrap"><div class="frame main-media">${media(p, { controls: true })}</div>${p.note ? `<p class="media-note">${esc(p.note)}</p>` : ""}</div>
      <aside class="about-project">
        <p class="kicker">About this project</p>
        ${String(p.description).split(/\n\s*\n/).map((para) => `<p>${esc(para)}</p>`).join("")}
        ${p.links ? `<div class="pub-links">${Object.entries(p.links).filter(([, v]) => v).map(([k, v]) => `<a href="${esc(v)}" target="_blank" rel="noopener">${esc(k)}</a>`).join("")}</div>` : ""}
      </aside>
    </section>
    ${(p.details || []).length ? `
    <section class="wrap section details">
      ${p.details.map((d) => `
        <div class="detail">
          <h2 class="h2-rule">${esc(d.heading)}</h2>
          ${d.text ? `<p>${esc(d.text)}</p>` : ""}
          ${(d.items || []).length ? `<ul>${d.items.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
        </div>`).join("")}
    </section>` : ""}
    ${gallery.length ? `
    <section class="wrap section">
      <h2 class="h2-rule">Videos and visualizations</h2>
      <div class="gallery">
        ${gallery.map((g, k) => `
          <figure>
            <button class="frame gallery-item" data-index="${k}" aria-label="Open ${esc(g.caption)}">${media(g, { hover: true })}${g.video || g.youtube ? '<span class="play" aria-hidden="true"></span>' : ""}</button>
            <figcaption>${esc(g.caption)}</figcaption>
          </figure>`).join("")}
      </div>
    </section>` : ""}
    <nav class="wrap pager" aria-label="More projects">
      ${prev ? `<a href="${projUrl(prev)}"><span class="muted small">Previous</span>${esc(prev.cardTitle || prev.title)}</a>` : "<span></span>"}
      ${next ? `<a class="right" href="${projUrl(next)}"><span class="muted small">Next</span>${esc(next.cardTitle || next.title)}</a>` : "<span></span>"}
    </nav>`;
  };

  pages.experience = () => {
    document.title = `Experience | ${S.name}`;
    return `
    <section class="wrap page-head">
      <h1>Professional Experience</h1>
      <p class="lead">Graduate research at IISc, following industry experience in operations and product design.</p>
    </section>
    <section class="wrap exp-layout">
      <ol class="timeline">
        ${S.experience.map((e) => `
          <li>
            <h3>${esc(e.role)}</h3>
            <p class="org">${esc(e.org)}${e.place ? ` <span>|</span> ${esc(e.place)}` : ""}${e.dates ? `<span class="dates">${esc(e.dates)}</span>` : ""}</p>
            <p class="muted">${esc(e.summary)}</p>
          </li>`).join("")}
      </ol>
      <aside class="side-card">
        <p class="kicker">About</p>
        <p>${esc(S.about.bio[0])}</p>
        <a class="link" href="about.html">More about me ${arrow}</a>
        ${S.cv ? `<a class="btn btn-dark btn-block" href="${esc(S.cv)}" target="_blank" rel="noopener">Download Full CV</a>` : ""}
      </aside>
    </section>`;
  };

  pages.publications = () => {
    document.title = `Publications | ${S.name}`;
    const types = [...new Set(S.publications.map((p) => p.type))];
    const years = [...new Set(S.publications.map((p) => p.year))].sort((a, b) => b - a);
    const me = S.fullName;
    const pub = (p) => `
      <li class="pub" data-type="${esc(p.type)}">
        <span class="tag">${esc(p.type)}</span>
        <h3>${esc(p.title)}</h3>
        <p class="authors">${esc(p.authors).replace(esc(me), `<strong>${esc(me)}</strong>`)}</p>
        <p class="venue">${esc(p.venue)}${p.year ? `, ${p.year}` : ""}</p>
        <div class="pub-links">${Object.entries(p.links || {}).filter(([, v]) => v).map(([k, v]) => `<a href="${esc(v)}" target="_blank" rel="noopener">${esc(k.toUpperCase())}</a>`).join("")}</div>
      </li>`;
    return `
    <section class="wrap page-head">
      <h1>Publications</h1>
      <p class="lead">Conference presentations and manuscripts in preparation.${S.links.scholar ? ` Full list on <a href="${esc(S.links.scholar)}" target="_blank" rel="noopener">Google Scholar</a>.` : ""}</p>
      ${types.length > 1 ? `<div class="filters" role="group" aria-label="Filter by type">
        <button class="chip active" data-filter="all">All</button>
        ${types.map((t) => `<button class="chip" data-filter="${esc(t)}">${esc(t)}</button>`).join("")}
      </div>` : ""}
    </section>
    <section class="wrap section-tight pubs">
      ${years.map((y) => `
        <div class="year-group">
          <h2 class="year">${y}</h2>
          <ol class="pub-list">${S.publications.filter((p) => p.year === y).map(pub).join("")}</ol>
        </div>`).join("")}
    </section>`;
  };

  pages.about = () => {
    document.title = `About | ${S.name}`;
    const a = S.about;
    return `
    <section class="wrap page-head about-head">
      ${a.photo ? `<img class="avatar" src="${esc(a.photo)}" alt="${esc(S.fullName)}">` : `<div class="avatar avatar-ph" aria-hidden="true">${esc(S.name[0])}</div>`}
      <div>
        <h1>${esc(S.fullName)}</h1>
        <p class="lead">${esc(S.role)} &middot; ${esc(S.affiliation)}</p>
      </div>
    </section>
    <section class="wrap about-grid">
      <div class="prose">
        ${a.bio.map((p) => `<p>${esc(p)}</p>`).join("")}
        <h2 class="h2-rule">Education</h2>
        <ul class="edu">${a.education.map((e) => `<li><strong>${esc(e.degree)}</strong><span>${esc(e.place)}</span><span class="dates">${esc(e.dates)}</span></li>`).join("")}</ul>
        ${(a.awards || []).length ? `<h2 class="h2-rule">Honors and awards</h2><ul>${a.awards.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
      </div>
      <aside>
        <div class="side-card">
          <p class="kicker">Research interests</p>
          <div class="chips">${a.interests.map((x) => `<span class="chip static">${esc(x)}</span>`).join("")}</div>
          <p class="kicker">Technical skills</p>
          <div class="chips">${a.skills.map((x) => `<span class="chip static">${esc(x)}</span>`).join("")}</div>
          <p class="kicker">Contact</p>
          <p><a href="mailto:${esc(S.email)}">${esc(S.email)}</a></p>
          <div class="footer-links">${socialLinks()}</div>
          ${S.cv ? `<a class="btn btn-dark btn-block" href="${esc(S.cv)}" target="_blank" rel="noopener">Download Full CV</a>` : ""}
        </div>
      </aside>
    </section>`;
  };

  /* ------------------------------------------------------------------
     Behaviour: hover-play, lightbox, filters
     ------------------------------------------------------------------ */
  function wireHoverVideos() {
    document.querySelectorAll("video[data-hover]").forEach((v) => {
      const host = v.closest("a, button") || v;
      host.addEventListener("mouseenter", () => v.play().catch(() => {}));
      host.addEventListener("mouseleave", () => { v.pause(); v.currentTime = 0; });
    });
  }

  function wireLightbox() {
    const p = S.projects.find((x) => x.slug === params.get("p"));
    if (!p) return;
    const box = document.createElement("div");
    box.className = "lightbox";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    box.hidden = true;
    document.body.appendChild(box);
    const close = () => { box.hidden = true; box.innerHTML = ""; document.body.style.overflow = ""; };
    document.querySelectorAll(".gallery-item").forEach((btn) => btn.addEventListener("click", () => {
      const g = p.gallery[+btn.dataset.index];
      box.innerHTML = `<div class="lb-inner"><button class="lb-close" aria-label="Close">&times;</button>
        <div class="frame">${media(g, { controls: true, autoplay: true })}</div><p>${esc(g.caption)}</p></div>`;
      box.hidden = false;
      document.body.style.overflow = "hidden";
      $(".lb-close", box).focus();
      $(".lb-close", box).addEventListener("click", close);
    }));
    box.addEventListener("click", (e) => { if (e.target === box) close(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !box.hidden) close(); });
  }

  function wireFilters() {
    document.querySelectorAll(".filters .chip").forEach((chip) => chip.addEventListener("click", () => {
      document.querySelectorAll(".filters .chip").forEach((c) => c.classList.toggle("active", c === chip));
      const f = chip.dataset.filter;
      document.querySelectorAll(".pub").forEach((li) => { li.hidden = f !== "all" && li.dataset.type !== f; });
      document.querySelectorAll(".year-group").forEach((g) => { g.hidden = !g.querySelector(".pub:not([hidden])"); });
    }));
  }

  /* ------------------------------------------------------------------ */
  if (page === "home") document.title = `${S.fullName} | Research Portfolio`;
  header();
  $("#app").innerHTML = (pages[page] || pages.home)();
  footer();
  wireHoverVideos();
  if (page === "project") wireLightbox();
  if (page === "publications") wireFilters();
})();

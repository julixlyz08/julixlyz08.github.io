/* =============================================================
   main.js: the BEHAVIOR of the page.

   It reads your content (data/content.js and data/projects.js),
   builds each section, and makes the project "View details"
   buttons open and close. You normally don't need to edit this.
   ============================================================= */

/* ---------- Small helper functions ---------- */

// Makes text safe to put in HTML (so characters like & or < display correctly).
function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// True when a value is a "TODO" reminder.
function isTodo(value) {
  return typeof value === "string" && value.trim().toUpperCase().startsWith("TODO");
}

// True when a value has real content (not empty).
function hasValue(value) {
  if (Array.isArray(value)) return value.length > 0;
  if (typeof value === "string") return value.trim() !== "";
  return Boolean(value);
}

// A highlighted reminder box, so missing info is easy to spot.
function todoNote(text, inline = false) {
  const tag = inline ? "span" : "p";
  return `<${tag} class="todo">${escapeHtml(text)}</${tag}>`;
}

// Text becomes a paragraph; a list becomes bullet points.
function textBlock(value) {
  if (isTodo(value)) return todoNote(value);
  if (Array.isArray(value)) {
    const items = value
      .map((item) => `<li>${isTodo(item) ? todoNote(item, true) : escapeHtml(item)}</li>`)
      .join("");
    return `<ul class="bullets">${items}</ul>`;
  }
  return `<p>${escapeHtml(value)}</p>`;
}

// Builds a button-style link. Empty links are hidden; TODO links show a reminder
// instead of a broken link.
function linkButton({ label, href, style = "primary", external = false, download = false }) {
  if (isTodo(href)) return todoNote(href, true);
  if (!hasValue(href)) return "";

  const newTab = external ? ' target="_blank" rel="noopener noreferrer"' : "";
  const downloadAttr = download ? " download" : "";
  // Screen readers announce that the link opens a new tab.
  const hint = external ? '<span class="visually-hidden"> (opens in a new tab)</span>' : "";

  return `<a class="btn btn-${style}" href="${escapeHtml(href)}"${newTab}${downloadAttr}>${escapeHtml(label)}${hint}</a>`;
}

// Puts HTML inside the element with the given id.
function fill(id, html) {
  const element = document.getElementById(id);
  if (element) element.innerHTML = html;
}

/* ---------- Sections ---------- */

function renderHero(content) {
  document.querySelectorAll('[data-fill="name"]').forEach((el) => {
    el.textContent = content.name;
  });
  fill("hero-label", escapeHtml(content.heroLabel));
  fill("hero-tagline", escapeHtml(content.tagline));
  fill("hero-skills", `<span class="visually-hidden">Top skills: </span>${content.topSkills.map(escapeHtml).join(" · ")}`);

  // Photo is optional: only shown when photo.src is filled in.
  if (hasValue(content.photo.src) && !isTodo(content.photo.src)) {
    fill(
      "hero-photo",
      `<img class="hero-photo" src="${escapeHtml(content.photo.src)}" alt="${escapeHtml(content.photo.alt)}" width="160" height="160">`
    );
  }

  fill("hero-actions", contactButtons(content.links));
}

// The same row of buttons is used at the top and bottom of the page,
// so they always stay in the same order.
function contactButtons(links) {
  return (
    linkButton({ label: "Resume (PDF)", href: links.resume, external: true }) +
    linkButton({ label: "LinkedIn", href: links.linkedin, style: "secondary", external: true }) +
    linkButton({ label: "GitHub", href: links.github, style: "secondary", external: true }) +
    linkButton({ label: "Email", href: `mailto:${links.email}`, style: "secondary" })
  );
}

function renderAbout(content) {
  fill("about-text", content.about.map((sentence) => textBlock(sentence)).join(""));
}

// The parts of every project's detail panel, in order ("parts" is only used by project series).
const DETAIL_SECTIONS = [
  { key: "question", heading: "Question" },
  { key: "parts", heading: "The parts" },
  { key: "data", heading: "Data" },
  { key: "whatIDid", heading: "What I did" },
  { key: "findings", heading: "Findings" },
  { key: "role", heading: "My role" },
];

// Numbered list of the projects in a series, each with its own GitHub link.
function partsList(parts) {
  const items = parts
    .map(
      (part) => `
      <li class="part">
        <div class="part-text">
          <p class="part-title">${escapeHtml(part.title)}</p>
          <p class="part-finding">${escapeHtml(part.finding)}</p>
        </div>
        ${
          hasValue(part.github)
            ? `<a class="part-link" href="${escapeHtml(part.github)}" target="_blank" rel="noopener noreferrer">GitHub<span class="visually-hidden">: ${escapeHtml(part.title)} (opens in a new tab)</span></a>`
            : ""
        }
      </li>`
    )
    .join("");
  return `<ol class="parts-list">${items}</ol>`;
}

function renderProjectCard(project) {
  const panelId = `details-${project.id}`;
  const tier = project.tier || "main"; // "featured" = big card, "main" = medium card

  // Use a placeholder image until a real screenshot is added.
  const hasImage = hasValue(project.image.src) && !isTodo(project.image.src);
  const imageSrc = hasImage ? project.image.src : "assets/images/placeholder.svg";
  const imageAlt = hasImage ? project.image.alt : `Screenshot coming soon for ${project.title}`;

  const meta = [project.context]
    .filter(hasValue)
    .map((part) => (isTodo(part) ? todoNote(part, true) : escapeHtml(part)))
    .join(" · ");

  const tools = project.tags.map(escapeHtml).join(" · ");

  const links =
    linkButton({ label: "View on GitHub", href: project.links.github, style: "secondary", external: true }) +
    linkButton({ label: "View on Tableau", href: project.links.tableau, style: "secondary", external: true }) +
    (project.links.extra || [])
      .map((link) => linkButton({ label: link.label, href: link.href, style: "secondary", external: true }))
      .join("");

  // Sections left empty ("") are skipped entirely.
  const details = DETAIL_SECTIONS.filter((section) => hasValue(project.details[section.key]))
    .map(
      (section) => `
        <div class="detail-block detail-${section.key}">
          <h4>${section.heading}</h4>
          ${section.key === "parts" ? partsList(project.details.parts) : textBlock(project.details[section.key])}
        </div>`
    )
    .join("");

  return `
    <article class="project-card project-${tier}" id="project-${escapeHtml(project.id)}"
             data-categories="${escapeHtml((project.categories || []).join(" "))}">
      <div class="project-main">
        ${
          hasImage
            ? `<button type="button" class="project-image-button"
                       data-full="${escapeHtml(project.image.full || project.image.src)}"
                       data-alt="${escapeHtml(imageAlt)}"
                       aria-label="Enlarge screenshot: ${escapeHtml(project.title)}">
                 <img class="project-image" src="${escapeHtml(imageSrc)}" alt="${escapeHtml(imageAlt)}"
                      width="1600" height="1000" loading="lazy">
                 <span class="enlarge-hint" aria-hidden="true">Click to enlarge</span>
               </button>`
            : `<img class="project-image" src="${escapeHtml(imageSrc)}" alt="${escapeHtml(imageAlt)}"
                    width="1600" height="1000" loading="lazy">`
        }
        <div class="project-body">
          <p class="project-meta">${meta}</p>
          <h3 class="project-title">${escapeHtml(project.title)}</h3>
          <p class="project-description">${escapeHtml(project.description)}</p>
          ${hasValue(project.highlight) ? `<p class="project-highlight">${escapeHtml(project.highlight)}</p>` : ""}
          <p class="project-tools"><span class="visually-hidden">Tools used: </span>${tools}</p>
          <div class="button-row">
            ${
              tier === "featured"
                ? `<button type="button" class="btn btn-primary project-toggle"
                           aria-expanded="false" aria-controls="${panelId}">
                     <span class="toggle-label">View details</span>
                     <span class="chevron" aria-hidden="true"></span>
                   </button>`
                : `<button type="button" class="btn btn-primary project-open"
                           data-panel="${panelId}" data-title="${escapeHtml(project.title)}">Read more</button>`
            }
            ${links}
          </div>
        </div>
      </div>
      <div class="project-details${hasValue(project.details.parts) ? " has-parts" : ""}" id="${panelId}" hidden>
        ${details}
      </div>
    </article>`;
}

function renderProjects(projects) {
  const featured = projects.filter((p) => p.tier === "featured");
  fill("project-featured", featured.map(renderProjectCard).join(""));

  // The featured project also gets a regular-size copy at the start of the grid.
  // It stays hidden under "All" and replaces the big card when a filter is on
  // (see setupProjectFilters). The copy gets its own id so nothing is duplicated.
  const compactCopies = featured
    .map((p) => renderProjectCard({ ...p, tier: "main", id: `${p.id}-compact`, description: p.shortDescription || p.description }))
    .map((html) => html.replace("<article ", '<article data-compact-copy="true" hidden '));
  fill("project-main", compactCopies.join("") + projects.filter((p) => p.tier !== "featured").map(renderProjectCard).join(""));
}

// Smaller projects: one compact row each, then a link to everything on GitHub.
function renderMoreProjects(projects, githubUrl) {
  const rows = projects
    .map(
      (p) => `
      <li class="more-item" data-categories="${escapeHtml((p.categories || []).join(" "))}">
        <div class="more-text">
          <p class="more-title">${escapeHtml(p.title)}</p>
          <p class="more-summary">${escapeHtml(p.summary)}</p>
          <p class="project-tools"><span class="visually-hidden">Tools used: </span>${p.tools.map(escapeHtml).join(" · ")}</p>
        </div>
        <p class="more-links">${p.links
          .map((l) => `<a href="${escapeHtml(l.href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(l.label)}<span class="visually-hidden"> for ${escapeHtml(p.title)} (opens in a new tab)</span></a>`)
          .join("")}</p>
      </li>`
    )
    .join("");
  fill(
    "more-projects",
    `<h3 class="subsection-title">More projects</h3>
     <ul class="more-list">${rows}</ul>
     <p class="more-all"><a href="${escapeHtml(githubUrl)}" target="_blank" rel="noopener noreferrer">See all my projects on GitHub<span class="visually-hidden"> (opens in a new tab)</span></a></p>`
  );
}

function renderWriting(content) {
  const pieces = content.writing || [];
  const section = document.getElementById("writing");
  if (pieces.length === 0) {
    if (section) section.hidden = true; // no pieces: hide the whole section
    return;
  }
  const items = pieces
    .map(
      (piece) => `
      <li class="writing-item">
        <a class="writing-title" href="${escapeHtml(piece.link)}" target="_blank" rel="noopener noreferrer">${escapeHtml(piece.title)}<span class="visually-hidden"> (opens in a new tab)</span></a>
        <p class="writing-teaser">${escapeHtml(piece.teaser)}</p>
        <p class="writing-meta">${escapeHtml(piece.readTime)} · on GitHub</p>
      </li>`
    )
    .join("");
  fill("writing-list", items);
}

function renderExperience(content) {
  const items = content.experience
    .map(
      (job) => `
      <li class="timeline-item">
        <p class="timeline-date">${escapeHtml(job.dates)}</p>
        <h3 class="timeline-role">${escapeHtml(job.role)}</h3>
        <p class="timeline-org">${escapeHtml(job.organization)} · ${escapeHtml(job.location)}</p>
        ${textBlock(job.bullets)}
      </li>`
    )
    .join("");
  fill("experience-list", items);
}

function renderEducation(content) {
  const cards = content.education
    .map(
      (school) => `
      <article class="card">
        <p class="card-date">${escapeHtml(school.dates)}</p>
        <h3 class="card-title">${escapeHtml(school.degree)}</h3>
        <p class="card-subtitle">${[school.school, school.location].filter(hasValue).map(escapeHtml).join(" · ")}</p>
        ${hasValue(school.gpa) ? `<p class="card-gpa">GPA ${escapeHtml(school.gpa)}</p>` : ""}
        ${isTodo(school.details) ? todoNote(school.details) : ""}
        ${hasValue(school.details) && !isTodo(school.details) ? `<p class="card-details">${escapeHtml(school.details)}</p>` : ""}
      </article>`
    )
    .join("");
  fill("education-list", cards);
}

function renderCertifications(content) {
  const certs = content.certifications || [];

  // No certifications: hide the "Certifications" heading too.
  if (certs.length === 0) {
    const title = document.getElementById("certifications-title");
    if (title) title.hidden = true;
    return;
  }

  const items = certs
    .map(
      (cert) => `
      <li class="cert-item">
        <div>
          <p class="cert-name">${escapeHtml(cert.name)}</p>
          <p class="cert-meta">${escapeHtml(cert.issuer)} · ${escapeHtml(cert.date)}</p>
        </div>
        ${
          hasValue(cert.link)
            ? `<a class="cert-link" href="${escapeHtml(cert.link)}" target="_blank" rel="noopener noreferrer">View credential<span class="visually-hidden"> for ${escapeHtml(cert.name)} (opens in a new tab)</span></a>`
            : ""
        }
      </li>`
    )
    .join("");
  fill("certifications-list", items);
}

function renderSkills(content) {
  const groups = content.skills
    .map(
      (group) => `
      <div class="skill-group">
        <h3>${escapeHtml(group.group)}</h3>
        <ul class="tag-list">
          ${group.items.map((item) => `<li class="tag">${escapeHtml(item)}</li>`).join("")}
        </ul>
      </div>`
    )
    .join("");
  fill("skills-list", groups);
}

function renderContact(content) {
  fill("contact-text", escapeHtml(content.contact.text));
  fill("contact-actions", contactButtons(content.links));
  fill("footer-year", String(new Date().getFullYear()));
  if (hasValue(content.lastUpdated)) fill("footer-updated", ` · Last updated ${escapeHtml(content.lastUpdated)}`);
}

/* ---------- Project panels: open / close ---------- */

function setupProjectToggles() {
  document.querySelectorAll(".project-toggle").forEach((button) => {
    button.addEventListener("click", () => {
      const panel = document.getElementById(button.getAttribute("aria-controls"));
      const isOpen = button.getAttribute("aria-expanded") === "true";

      button.setAttribute("aria-expanded", String(!isOpen));
      button.querySelector(".toggle-label").textContent = isOpen ? "View details" : "Hide details";
      panel.hidden = isOpen;
    });
  });
}

/* ---------- Project filters ---------- */
// Buttons above the projects. Each card lists its categories in data-categories;
// a filter hides the cards that don't have it. The choice is kept in the address
// (e.g. #projects/supply-chain) so a pre-filtered link can be shared.

function setupProjectFilters() {
  const bar = document.getElementById("filter-bar");
  const filters = typeof PROJECT_FILTERS === "undefined" ? [] : PROJECT_FILTERS;
  if (!bar || filters.length === 0) return;

  const all = [{ id: "all", label: "All" }, ...filters];
  bar.innerHTML = all
    .map((f) => `<button type="button" class="filter-button" data-filter="${escapeHtml(f.id)}" aria-pressed="false">${escapeHtml(f.label)}</button>`)
    .join("");

  function applyFilter(id, updateAddress) {
    const items = document.querySelectorAll("#projects [data-categories]");
    let shown = 0;
    let total = 0;
    let shownMore = 0; // how many of the shown projects are in the "More projects" list
    items.forEach((item) => {
      const match = id === "all" || item.dataset.categories.split(" ").includes(id);
      // Featured project: big card under "All", regular-size copy under a filter
      const isCopy = item.dataset.compactCopy === "true";
      const isFeatured = item.classList.contains("project-featured");
      item.hidden = !match || (isCopy && id === "all") || (isFeatured && id !== "all");
      if (!isCopy) total += 1;
      if (match && !isCopy) shown += 1;
      if (match && item.classList.contains("more-item")) shownMore += 1;
    });

    // Hide the "More projects" heading when none of its rows match
    const more = document.getElementById("more-projects");
    if (more) {
      const anyMore = more.querySelector(".more-item:not([hidden])") !== null;
      more.querySelectorAll(".subsection-title, .more-list").forEach((el) => (el.hidden = !anyMore));
      // Name the heading after the active filter, e.g. "More in Finance & Valuation"
      const heading = more.querySelector(".subsection-title");
      if (heading) heading.textContent = id === "all" ? "More projects" : `More in ${all.find((f) => f.id === id).label}`;
    }

    bar.querySelectorAll(".filter-button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.filter === id)));
    const label = all.find((f) => f.id === id).label;
    document.getElementById("filter-status").textContent =
      id === "all"
        ? ""
        : `Showing ${shown} of ${total} projects in ${label}` +
          (shownMore > 0 ? ` (${shownMore} in More projects below).` : ".");

    if (updateAddress) history.replaceState(null, "", id === "all" ? "#projects" : `#projects/${id}`);
  }

  bar.addEventListener("click", (event) => {
    const button = event.target.closest(".filter-button");
    if (button) applyFilter(button.dataset.filter, true);
  });

  // Open with a filter already chosen when the link asks for one, e.g. #projects/finance
  function fromAddress() {
    const match = location.hash.match(/^#projects\/([a-z-]+)$/);
    const id = match && all.some((f) => f.id === match[1]) ? match[1] : "all";
    applyFilter(id, false);
    if (match) document.getElementById("projects").scrollIntoView();
  }
  window.addEventListener("hashchange", fromAddress);
  fromAddress();
}

/* ---------- Reading panel: details of the medium-size project cards ---------- */

function setupDetailsViewer() {
  const viewer = document.getElementById("details-viewer");
  if (!viewer) return;
  const body = document.getElementById("details-viewer-body");

  document.querySelectorAll(".project-open").forEach((button) => {
    button.addEventListener("click", () => {
      const panel = document.getElementById(button.dataset.panel);
      document.getElementById("details-viewer-title").textContent = button.dataset.title;
      body.className = panel.className; // keeps the same layout rules as the inline panels
      body.innerHTML = panel.innerHTML;
      viewer.showModal();
    });
  });

  document.getElementById("details-viewer-close").addEventListener("click", () => viewer.close());
  viewer.addEventListener("click", (event) => {
    if (event.target === viewer) viewer.close();
  });
}

/* ---------- Screenshot viewer: click a screenshot to see it full-size ---------- */

function setupImageViewer() {
  const viewer = document.getElementById("image-viewer");
  const viewerImage = document.getElementById("image-viewer-img");
  if (!viewer || !viewerImage) return; // viewer missing from index.html: skip safely

  document.querySelectorAll(".project-image-button").forEach((button) => {
    button.addEventListener("click", () => {
      viewerImage.src = button.dataset.full;
      viewerImage.alt = button.dataset.alt;
      viewer.showModal(); // the Escape key also closes it
    });
  });

  // Close with the button, or by clicking the dark area around the image.
  document.getElementById("image-viewer-close").addEventListener("click", () => viewer.close());
  viewer.addEventListener("click", (event) => {
    if (event.target === viewer) viewer.close();
  });
}

/* ---------- Experience: one circle that follows your scrolling ---------- */

function setupTimelineMarker() {
  const wrap = document.getElementById("timeline-wrap");
  const marker = document.getElementById("timeline-marker");
  const items = document.querySelectorAll(".timeline-item");
  if (!wrap || !marker || items.length === 0) return;

  wrap.classList.add("has-marker"); // hides the per-job circles (see styles.css)

  function update() {
    // The "reading line" is 40% down the screen. The circle sits where that
    // line crosses the timeline, but never above the first job or below the last.
    const readingLine = window.innerHeight * 0.4;
    const first = items[0].offsetTop;
    const last = items[items.length - 1].offsetTop;
    const position = readingLine - wrap.getBoundingClientRect().top;
    const y = Math.min(Math.max(position, first), last);

    marker.style.transform = `translateY(${y + 5}px)`;

    // Highlight the job the circle has reached.
    items.forEach((item, index) => {
      const next = items[index + 1];
      const reached = y >= item.offsetTop - 1;
      const notPastNext = !next || y < next.offsetTop - 1;
      item.classList.toggle("is-active", reached && notPastNext);
    });
  }

  // Run at most once per screen refresh while scrolling.
  let waiting = false;
  function onScroll() {
    if (waiting) return;
    waiting = true;
    requestAnimationFrame(() => {
      update();
      waiting = false;
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  update();
}

/* ---------- Build the page ---------- */

renderHero(SITE_CONTENT);
renderAbout(SITE_CONTENT);
renderProjects(PROJECTS);
renderMoreProjects(typeof MORE_PROJECTS === "undefined" ? [] : MORE_PROJECTS, SITE_CONTENT.links.github);
renderWriting(SITE_CONTENT);
renderExperience(SITE_CONTENT);
renderEducation(SITE_CONTENT);
renderCertifications(SITE_CONTENT);
renderSkills(SITE_CONTENT);
renderContact(SITE_CONTENT);
setupProjectToggles();
setupProjectFilters();
setupDetailsViewer();
setupImageViewer();
setupTimelineMarker();

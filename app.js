"use strict";

// Add a public GitHub username here to load repositories, primary languages, and topics.
const GITHUB_USERNAME = "Johnny-hub-beep";
const CONTACT_EMAIL = "johnnyjacquet301@gmail.com";
const FEATURED_REPOSITORIES = [
  {
    name: "PaySummit-Employee-Center",
    description: "A responsive employee self-service portal for time tracking, work schedules, pay information, and benefits.",
    languages: ["HTML", "CSS", "JavaScript"],
    tools: ["Responsive UI"],
  },
  {
    name: "jeatlrental.com",
    description: "A chair and table booking page for JohnnyEnterpriseEvent Rentals.",
    languages: ["HTML", "CSS"],
    tools: ["Booking page"],
  },
  {
    name: "Worldcup-database-project",
    description: "A Bash and PostgreSQL ETL pipeline that processes historical World Cup CSV data into a relational database for analysis.",
    languages: ["Bash", "PostgreSQL", "SQL", "CSV"],
    tools: ["ETL", "Data analysis"],
  },
  {
    name: "Sales-Data-Visualization",
    description: "Sales data visualization using Python, pandas, and Matplotlib.",
    languages: ["Python", "Jupyter Notebook", "pandas", "Matplotlib"],
    tools: ["Data visualization"],
  },
  {
    name: "Exploratory--Data-Analysis",
    description: "An exploratory data analysis project using Python.",
    languages: ["Python", "Jupyter Notebook"],
    tools: ["Data analysis"],
  },
  {
    name: "Web-Scraping",
    description: "A web scraping project built with Python.",
    languages: ["Python"],
    tools: ["Web scraping"],
  },
];
const TECHNOLOGIES = [
  "HTML", "CSS", "JavaScript", "Bash", "Python", "PostgreSQL", "SQL",
  "Jupyter Notebook", "pandas", "Matplotlib", "JSON", "CSV", "Git", "GitHub",
];

const requestDialog = document.querySelector("#request-dialog");
const dialogBackdrop = document.querySelector("#dialog-backdrop");
const requestForm = document.querySelector("#request-form");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector("#nav-links");

document.querySelector("#year").textContent = String(new Date().getFullYear());

function openRequestDialog() {
  requestDialog.showModal();
  dialogBackdrop.hidden = false;
  document.body.classList.add("dialog-open");
}

function closeRequestDialog() {
  requestDialog.close();
  dialogBackdrop.hidden = true;
  document.body.classList.remove("dialog-open");
}

document.querySelectorAll("[data-open-request]").forEach((button) => {
  button.addEventListener("click", openRequestDialog);
});

document.querySelector(".dialog-close").addEventListener("click", closeRequestDialog);
dialogBackdrop.addEventListener("click", closeRequestDialog);
requestDialog.addEventListener("close", () => {
  dialogBackdrop.hidden = true;
  document.body.classList.remove("dialog-open");
});

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  navLinks.classList.toggle("is-open", !isExpanded);
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// requestForm.addEventListener("submit", (event) => {
//   event.preventDefault();
//   if (!requestForm.reportValidity()) return;

requestForm.addEventListener("submit", async (event) => {
event.preventDefault();
if (!requestForm.reportValidity()) return;
const d = new FormData(requestForm);
d.append("access_key", "6aa419e8-198b-4465-9d4f-69662cec8b37");
d.append("subject", "Devtio service request");
const r = await fetch("https://api.web3forms.com/submit", {method:"POST", body:d});
if (r.ok) { alert("Request sent! We'll get back to you."); requestForm.reset(); closeRequestDialog(); }
else alert("Something went wrong. Call (678) 756-7043");
});

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character]);
}

function renderRepositories(repositories) {
  const repoGrid = document.querySelector("#repo-grid");
  const repositoriesByName = new Map(repositories.map((repository) => [repository.name, repository]));
  const visibleRepositories = FEATURED_REPOSITORIES.map((featured) => ({
    ...repositoriesByName.get(featured.name),
    ...featured,
    html_url: `https://github.com/${GITHUB_USERNAME}/${encodeURIComponent(featured.name)}`,
  }));

  if (visibleRepositories.length === 0) {
    repoGrid.innerHTML = '<div class="repo-empty"><span class="empty-mark" aria-hidden="true">&lt;/&gt;</span><h3>No public projects to show yet.</h3><p>Once public repositories are available, they will appear here automatically.</p></div>';
    return;
  }

  repoGrid.innerHTML = visibleRepositories.map((repository) => {
    const tools = repository.languages
      .concat(repository.tools)
      .slice(0, 6)
      .map((tool) => `<span class="repo-topic">${escapeHtml(tool)}</span>`)
      .join("");

    return `
      <article class="repo-card">
        <div class="repo-card-top">
          <h3><a href="${escapeHtml(repository.html_url)}" target="_blank" rel="noreferrer">${escapeHtml(repository.name)}</a></h3>
          <span class="repo-visibility">GITHUB</span>
        </div>
        <p>${escapeHtml(repository.description)}</p>
        <div class="repo-meta">${tools}</div>
      </article>`;
  }).join("");
}

function renderTechnologies() {
  const technologyList = document.querySelector("#technology-list");
  technologyList.innerHTML = TECHNOLOGIES
    .map((technology) => `<span class="technology-chip">${escapeHtml(technology)}</span>`)
    .join("");
}

async function loadGitHubRepositories() {
  if (!GITHUB_USERNAME) return;

  const repoStatus = document.querySelector("#repo-status");
  const profileLink = document.querySelector("#github-profile-link");
  profileLink.href = `https://github.com/${encodeURIComponent(GITHUB_USERNAME)}`;
  repoStatus.textContent = `@${GITHUB_USERNAME.toUpperCase()} / FEATURED PUBLIC PROJECTS`;

  try {
    const response = await fetch(`https://api.github.com/users/${encodeURIComponent(GITHUB_USERNAME)}/repos?sort=updated&per_page=100`, {
      headers: { Accept: "application/vnd.github+json" },
    });
    if (!response.ok) {
      throw new Error(`GitHub returned ${response.status}`);
    }

    const repositories = await response.json();
    renderRepositories(repositories.filter((repository) => !repository.fork));
  } catch (error) {
    console.error("Could not load GitHub repositories:", error);
    repoStatus.textContent = `@${GITHUB_USERNAME.toUpperCase()} / FEATURED PROJECTS`;
  }
}

renderRepositories(FEATURED_REPOSITORIES);
renderTechnologies();
loadGitHubRepositories();

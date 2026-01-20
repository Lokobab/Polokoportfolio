const state = { projects: [], filter: "all" };

async function loadProjects() {
  const res = await fetch("data/projects.json");
  state.projects = await res.json();
  render();
}

function render() {
  const grid = document.getElementById("projectsGrid");
  if (!grid) return;

  const items = state.filter === "all"
    ? state.projects
    : state.projects.filter(p => p.tags.includes(state.filter));

  grid.innerHTML = items.map(p => {
    const tags = p.tags.map(t => `<span class="tag">${escapeHtml(t)}</span>`).join("");
    return `
      <article class="project-card">
        <h2 class="h3">${escapeHtml(p.title)}</h2>
        <div class="tags">${tags}</div>
        <p>${escapeHtml(p.summary)}</p>
        <a class="btn secondary" href="project.html?id=${encodeURIComponent(p.id)}">View details</a>
      </article>
    `;
  }).join("");
}

function wireFilters() {
  document.querySelectorAll(".chip").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".chip").forEach(b => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      state.filter = btn.dataset.filter;
      render();
    });
  });
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

wireFilters();
loadProjects().catch(console.error);

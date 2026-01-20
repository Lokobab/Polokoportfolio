function getId() {
  return new URLSearchParams(location.search).get("id");
}

async function loadProject() {
  const id = getId();
  const root = document.getElementById("projectRoot");
  if (!root) return;

  if (!id) {
    root.innerHTML = `<h1>Project not found</h1><p>Missing project id.</p>`;
    return;
  }

  const res = await fetch("data/projects.json");
  const projects = await res.json();
  const p = projects.find(x => x.id === id);

  if (!p) {
    root.innerHTML = `<h1>Project not found</h1><p>No project matches "${escapeHtml(id)}".</p>`;
    return;
  }

  document.title = `${p.title} | Poloko Baboile`;

  root.innerHTML = `
    <h1>${escapeHtml(p.title)}</h1>
    <p class="lead">${escapeHtml(p.summary)}</p>

    <div class="detail-grid">
      <section class="card">
        <h2 class="h3">Problem</h2>
        <p>${escapeHtml(p.problem)}</p>
      </section>

      <section class="card">
        <h2 class="h3">Architecture</h2>
        <p>${escapeHtml(p.architecture)}</p>
      </section>

      <section class="card">
        <h2 class="h3">Tools</h2>
        <ul>${p.tools.map(t => `<li>${escapeHtml(t)}</li>`).join("")}</ul>
      </section>

      <section class="card">
        <h2 class="h3">Outcomes</h2>
        <ul>${p.outcomes.map(o => `<li>${escapeHtml(o)}</li>`).join("")}</ul>
      </section>
    </div>
  `;
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

loadProject().catch(console.error);

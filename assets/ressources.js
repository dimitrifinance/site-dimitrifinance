/* Affiche les cartes de ressources à partir de data/ressources.js.
   <div data-ressources data-limit="3"></div> : grille (limit optionnel)
   <div data-filters></div> : boutons de filtre par catégorie */
{
  const root = document.body.dataset.root || "";
  const all = window.DF_RESSOURCES || [];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const label = { fichier: "Fichier gratuit", simulateur: "Simulateur", newsletter: "Newsletter" };
  const fmt = (n) => n.toLocaleString("fr-FR");
  const card = (r) => `<a class="card" href="${root}${esc(r.slug)}/">
      <span class="tag">${r.type === "newsletter" ? "Newsletter" : (label[r.type] || "Ressource") + " · " + esc(r.categorie)}${r.nouveau ? " · Nouveau" : ""}</span>
      <h3>${esc(r.titre)}</h3>
      <p>${esc(r.description)}</p>
      ${r.telechargements >= 200 ? `<span class="muted" style="font-size:14px">${fmt(r.telechargements)} téléchargements</span>` : ""}
      <span class="go">${r.type === "simulateur" ? "Ouvrir le simulateur" : r.type === "newsletter" ? "M'inscrire" : "Recevoir le fichier"} →</span>
    </a>`;

  for (const grid of document.querySelectorAll("[data-ressources]")) {
    const limit = +grid.dataset.limit || all.length;
    const render = (filter) => {
      const list = all.filter((r) => !filter || filter === "Tout" || r.categorie === filter || label[r.type] === filter).slice(0, limit);
      grid.innerHTML = list.length ? list.map(card).join("") : `<p class="muted">Rien ici pour l'instant.</p>`;
    };
    render();
    const bar = document.querySelector("[data-filters]");
    if (bar) {
      const cats = ["Tout", ...new Set(all.filter((r) => r.type !== "newsletter").map((r) => r.categorie))];
      bar.innerHTML = cats.map((c, i) => `<button class="chip" aria-pressed="${i === 0}">${esc(c)}</button>`).join("");
      bar.addEventListener("click", (e) => {
        const b = e.target.closest(".chip");
        if (!b) return;
        for (const x of bar.children) x.setAttribute("aria-pressed", x === b);
        render(b.textContent);
      });
    }
  }
}

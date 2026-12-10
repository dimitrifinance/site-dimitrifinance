/* En-tête, pied de page, formulaires email et petites animations,
   communs à toutes les pages. Chaque page indique sa profondeur avec
   <body data-root="../"> (vide pour l'accueil). */
{
  const root = document.body.dataset.root || "";
  const cfg = window.DF_CONFIG || { forms: {}, socials: {} };
  const here = location.pathname.replace(/index\.html$/, "");
  const links = [
    ["Commencer", "commencer/"],
    ["Comparatifs", "comparatifs/"],
    ["Outils", "outils/"],
    ["Ressources", "ressources/"],
    ["À propos", "a-propos/"]
  ];

  const header = document.createElement("header");
  header.className = "top";
  header.innerHTML = `<div class="wrap">
    <a class="logo" href="${root || "./"}" aria-label="Dimitri Finance, accueil"><i></i>Dimitri Finance</a>
    <button class="menu-btn" aria-expanded="false" aria-controls="nav">Menu</button>
    <nav class="nav" id="nav">
      ${links.map(([t, h]) => `<a href="${root}${h}"${here.endsWith("/" + h) ? ' aria-current="page"' : ""}>${t}</a>`).join("")}
      <a class="btn small" href="${root}la-newsletter-de-dimitri-finance/">Newsletter</a>
    </nav></div>`;
  document.body.prepend(header);
  const btn = header.querySelector(".menu-btn"), nav = header.querySelector(".nav");
  btn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    btn.setAttribute("aria-expanded", open);
    btn.textContent = open ? "Fermer" : "Menu";
  });

  const footer = document.createElement("footer");
  footer.className = "foot";
  footer.innerHTML = `<div class="wrap">
    <div class="cols">
      <div><a class="logo" href="${root || "./"}"><i></i>Dimitri Finance</a>
        <p style="margin-top:12px;max-width:300px">L'argent expliqué simplement, avec des chiffres et des sources. Depuis l'Auvergne.</p></div>
      <div><h5>Apprendre</h5><a href="${root}commencer/">Commencer</a><a href="${root}comparatifs/">Comparatifs</a><a href="${root}outils/">Outils</a></div>
      <div><h5>Gratuit</h5><a href="${root}ressources/">Ressources</a><a href="${root}la-newsletter-de-dimitri-finance/">Newsletter</a><a href="${root}offres-de-parrainage/">Bonus & parrainages</a></div>
      <div><h5>Me suivre</h5><a href="${cfg.socials.youtube}" target="_blank" rel="noopener">YouTube</a><a href="${cfg.socials.instagram}" target="_blank" rel="noopener">Instagram</a><a href="${root}contact/">Contact</a></div>
    </div>
    <div class="legal">
      <p>Investir comporte un risque de perte en capital. Les performances passées ne préjugent pas des performances futures. Les contenus de ce site sont pédagogiques et ne constituent pas un conseil en investissement personnalisé. Certains liens sont affiliés : ils sont toujours signalés et ne te coûtent rien de plus.</p>
      <p>© ${new Date().getFullYear()} Dimitri Finance · <a href="${root}a-propos/">À propos</a> · <a href="${root}mentions-legales/">Mentions légales</a> · <a href="${root}confidentialite/">Confidentialité</a></p>
    </div></div>`;
  document.body.append(footer);

  /* Provenance de l'inscrit : ?src=video-etf-decembre dans le lien,
     sinon utm_source, sinon le site d'où il arrive. Gardée pour la visite. */
  let source = "direct";
  try {
    const q = new URLSearchParams(location.search);
    source = q.get("src") || q.get("utm_source") || sessionStorage.getItem("df_src") ||
      (document.referrer && new URL(document.referrer).hostname !== location.hostname ? new URL(document.referrer).hostname : "direct");
    sessionStorage.setItem("df_src", source);
  } catch {}

  /* Formulaires email : <form class="form" data-form="cle" data-ressource="slug"> */
  for (const form of document.querySelectorAll("form[data-form]")) {
    const msg = document.createElement("p");
    msg.className = "form-msg";
    msg.setAttribute("role", "status");
    form.after(msg);
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const email = form.querySelector("input[type=email]").value.trim();
      const consent = form.parentElement.querySelector(".consent input");
      msg.className = "form-msg";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { msg.textContent = "Vérifie ton adresse email."; msg.classList.add("err"); return; }
      if (consent && !consent.checked) { msg.textContent = "Coche la case pour recevoir mes emails."; msg.classList.add("err"); return; }
      // Chaque lead magnet a son propre formulaire Brevo (=> sa propre liste).
      // À défaut, on retombe sur le formulaire général (liste principale seule).
      const forms = cfg.forms || {};
      const url = (form.dataset.ressource && (forms.byResource || {})[form.dataset.ressource]) || forms[form.dataset.form];
      if (!url) { msg.textContent = "Ce formulaire arrive très bientôt."; msg.classList.add("err"); return; }
      const data = new FormData();
      data.append("EMAIL", email);
      if (form.dataset.ressource) data.append("RESSOURCE", form.dataset.ressource);
      data.append("SOURCE", source);
      data.append("email_address_check", "");
      data.append("locale", "fr");
      data.append("html_type", "simple");
      const btn = form.querySelector("button");
      btn.disabled = true;
      try {
        await fetch(url, { method: "POST", body: data, mode: "no-cors" });
        form.reset();
        const file = form.dataset.ressource && (cfg.files || {})[form.dataset.ressource];
        if (file) {
          form.hidden = true;
          if (consent) consent.closest(".consent").hidden = true;
          msg.innerHTML = `C'est bon, ton fichier est prêt.<br><a class="btn" style="margin-top:16px" href="${encodeURI(file)}" target="_blank" rel="noopener">Télécharger</a><span class="form-note" style="display:block">Tu le recevras aussi par email, pour le retrouver plus tard.</span>`;
        } else {
          msg.textContent = form.dataset.success || (form.dataset.ressource ? "C'est noté ! Le fichier arrive très bientôt." : "C'est fait, bienvenue ! Tu recevras mes prochains emails.");
        }
        msg.classList.add("ok");
      } catch {
        msg.textContent = "Petit souci réseau, réessaie dans un instant.";
        msg.classList.add("err");
      } finally { btn.disabled = false; }
    });
  }

  /* Bouton « Copier » des codes promo */
  for (const b of document.querySelectorAll("[data-copy]")) {
    b.addEventListener("click", async () => {
      try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = "Copié"; }
      catch { b.textContent = b.dataset.copy; }
      setTimeout(() => (b.textContent = "Copier"), 1800);
    });
  }

  /* Apparition douce au défilement */
  const io = "IntersectionObserver" in window ? new IntersectionObserver((es) => {
    for (const en of es) if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
  }, { rootMargin: "0px 0px -60px" }) : null;
  for (const el of document.querySelectorAll(".reveal")) io ? io.observe(el) : el.classList.add("in");
}

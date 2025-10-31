/* ===========================
   Helpers
   =========================== */
const $ = (q) => document.querySelector(q);
const resultsDiv = $("#results");
let entreprises = [];

/* ===========================
   Recherche
   =========================== */
const searchBtn = $("#search-btn");
if (searchBtn) {
  searchBtn.addEventListener("click", async () => {
    const secteur = $("#secteur").value.trim();
    const ville   = $("#ville").value.trim();
    if (!secteur || !ville) {
      alert("Merci d’indiquer un secteur et une ville.");
      return;
    }
    resultsDiv.innerHTML = `<div class="glass-card">🔍 Recherche d'entreprises en cours...</div>`;
    try {
      const res = await fetch("/search", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({ secteur, ville })
      });
      const data = await res.json();
      if (data.error) {
        resultsDiv.innerHTML = `<div class="glass-card">❌ ${data.error}</div>`;
        return;
      }
      entreprises = data.results || [];
      if (!entreprises.length) {
        resultsDiv.innerHTML = `<div class="glass-card">Aucune entreprise trouvée.</div>`;
        $("#generate-btn").setAttribute("disabled", "disabled");
        return;
      }
      renderCards(entreprises);
      $("#generate-btn").removeAttribute("disabled");
    } catch (err) {
      resultsDiv.innerHTML = `<div class="glass-card">❌ Erreur: ${err.message}</div>`;
    }
  });
}

/* ===========================
   Analyse IA
   =========================== */
const genBtn = $("#generate-btn");
if (genBtn) {
  genBtn.addEventListener("click", async () => {
    if (!entreprises.length) {
      alert("Faites d’abord une recherche !");
      return;
    }
    resultsDiv.innerHTML = `
      <div class="glass-card">
        <div>🤖 Analyse IA en cours... (quelques secondes)</div>
      </div>`;
    try {
      const res = await fetch("/generate_report", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({ entreprises })
      });
      const data = await res.json();
      if (data.error) {
        resultsDiv.innerHTML = `<div class="glass-card">❌ ${data.error}</div>`;
        return;
      }
      renderAnalysis(data.results || []);
    } catch (err) {
      resultsDiv.innerHTML = `<div class="glass-card">❌ Erreur IA: ${err.message}</div>`;
    }
  });
}

/* ===========================
   Rendu des cartes entreprises
   =========================== */
function renderCards(list) {
  let html = "";
  list.slice(0, 12).forEach((e, i) => {
    html += `
    <article class="card">
      <h3>${i+1}. ${escapeHtml(e.name || "Entreprise")}</h3>
      <div class="meta">📍 ${escapeHtml(e.address || "Adresse inconnue")}</div>
      <div class="meta">📞 ${escapeHtml(e.phone || "Non disponible")}</div>
      <div class="meta">🌐 ${e.website && e.website.startsWith("http") ? `<a class="link" target="_blank" href="${e.website}">${e.website}</a>` : escapeHtml(e.website || "Non disponible")}</div>
      <div class="divider"></div>
      <div class="meta">Cliquez sur "Analyse IA" pour générer un audit.</div>
    </article>`;
  });
  resultsDiv.innerHTML = html || `<div class="glass-card">Aucune entreprise trouvée.</div>`;
}

function renderAnalysis(list) {
  let html = "";
  list.forEach((e, i) => {
    html += `
    <article class="card">
      <h3>${i+1}. ${escapeHtml(e.name || "Entreprise")}</h3>
      <div class="meta">📍 ${escapeHtml(e.address || "Adresse inconnue")}</div>
      <div class="meta">📞 ${escapeHtml(e.phone || "Non disponible")}</div>
      <div class="meta">🌐 ${e.website && e.website.startsWith("http") ? `<a class="link" target="_blank" href="${e.website}">${e.website}</a>` : escapeHtml(e.website || "Non disponible")}</div>
      <div class="divider"></div>
      <div class="kicker">Résultat d'analyse</div>
      <div class="analysis">${formatAnalysis(e.analysis || "Aucune analyse disponible")}</div>
    </article>`;
  });
  resultsDiv.innerHTML = html;
}

/* ===========================
   Utils
   =========================== */
function escapeHtml(str) {
  return (str || "").replace(/[&<>"']/g, (m) => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"
  }[m]));
}

function formatAnalysis(str) {
  // Convertit quelques sections en gras souligné
  return escapeHtml(str)
    .replace(/(^|\n)\s*(Note SEO)/gi, '\n<b><u>$2</u></b>')
    .replace(/(^|\n)\s*(Note Design)/gi, '\n<b><u>$2</u></b>')
    .replace(/(^|\n)\s*(Conseils en ligne)/gi, '\n<b><u>$2</u></b>')
    .replace(/(^|\n)\s*(Message de prospection)/gi, '\n<b><u>$2</u></b>')
    .replace(/\n/g, "<br>");
}

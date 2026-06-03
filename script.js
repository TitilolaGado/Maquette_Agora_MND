const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const roleOutput = document.getElementById("roleOutput");
const agreementsGrid = document.getElementById("agreementsGrid");
const filterButtons = document.querySelectorAll(".filter-btn");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

document.querySelectorAll(".actor-chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    const role = chip.dataset.role;
    roleOutput.innerHTML = `<strong>${chip.textContent}</strong> — ${role}`;
  });
});

const agreements = [
  {
    title: "Accord de coopération Bénin–Rwanda dans le domaine du numérique",
    country: "Rwanda",
    maturity: "structurant",
    label: "Structurant et opérationnel",
    decision: "Consolider, capitaliser et suivre régulièrement.",
  },
  {
    title: "Convention séparée au Contrat d’Aide Financière — PRSCG II / KfW",
    country: "Allemagne",
    maturity: "structurant",
    label: "Structurant et opérationnel",
    decision: "Consolider, suivre et valoriser les acquis en cybersécurité.",
  },
  {
    title: "MoU spécifique SRTB–NRTA dans le cadre du projet DREAM",
    country: "Chine",
    maturity: "structurant",
    label: "Structurant et opérationnel",
    decision: "Consolider et documenter les résultats médias.",
  },
  {
    title: "Projet BEN006 Luxembourg",
    country: "Luxembourg",
    maturity: "formalise",
    label: "Formalisé mais peu opérationnel",
    decision: "Accélérer et produire une feuille de route opérationnelle.",
  },
  {
    title: "Déclaration d’établissement de la Smart Africa Trust Alliance",
    country: "Smart Africa",
    maturity: "formalise",
    label: "Formalisé mais peu opérationnel",
    decision: "Structurer la gouvernance technique et les livrables.",
  },
  {
    title: "Blueprint continental Smart Women & Girls in ICT",
    country: "Panafricain",
    maturity: "formalise",
    label: "Formalisé mais peu opérationnel",
    decision: "Accélérer l’appropriation nationale.",
  },
  {
    title: "Accord Cadre de Coopération Bénin–UIT",
    country: "International",
    maturity: "formalise",
    label: "Formalisé mais peu opérationnel",
    decision: "Produire des notes de saisine ciblées.",
  },
  {
    title: "Convention Cadre de Partenariat CCIB–MND",
    country: "Bénin",
    maturity: "non-applicable",
    label: "Non applicable",
    decision: "Clôturer ou renégocier si un besoin actuel est confirmé.",
  },
  {
    title: "Projet de MoU Inde–Bénin — IT Centre and English Language Learning Centre",
    country: "Inde",
    maturity: "non-applicable",
    label: "Non applicable",
    decision: "Maintenir en observation documentaire jusqu’à signature.",
  },
];

function renderAgreements(filter = "all") {
  agreementsGrid.innerHTML = "";

  const filteredAgreements =
    filter === "all"
      ? agreements
      : agreements.filter((agreement) => agreement.maturity === filter);

  filteredAgreements.forEach((agreement) => {
    const card = document.createElement("article");
    card.className = "agreement-card";

    card.innerHTML = `
      <span class="badge ${agreement.maturity}">
        ${agreement.label}
      </span>

      <h3>${agreement.title}</h3>

      <p>${agreement.decision}</p>

      <div class="card-meta">
        <span>Pays / zone</span>
        <strong>${agreement.country}</strong>
      </div>
    `;

    agreementsGrid.appendChild(card);
  });
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    renderAgreements(button.dataset.filter);
  });
});

renderAgreements();
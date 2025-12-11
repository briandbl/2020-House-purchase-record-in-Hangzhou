const FALLBACK_CURRICULUM = {
  tracks: [
    {
      id: "foundations",
      title: "Retail AI Foundations",
      duration_weeks: 2,
      description:
        "Baseline literacy on AI value, governance, and KPI translation for retail leaders.",
      modules: [
        {
          title: "AI Value Frames",
          outcomes: ["Map AI use cases to revenue, cost, and experience levers"]
        },
        {
          title: "Data & Governance",
          outcomes: ["Score data readiness and design guardrails"]
        }
      ]
    },
    {
      id: "store-operations",
      title: "Store Operations & CV",
      duration_weeks: 3,
      description:
        "Computer vision shelf monitoring and predictive labor planning for store teams.",
      modules: [
        {
          title: "Shelf Intelligence",
          outcomes: ["Deploy lightweight CV models with human-in-loop"]
        },
        {
          title: "Predictive Scheduling",
          outcomes: ["Forecast traffic + recommend labor plans"]
        }
      ]
    },
    {
      id: "merchandising",
      title: "Merchandising & Pricing",
      duration_weeks: 4,
      description:
        "Demand forecasting, promotion lifts, and assortment decisions grounded in data.",
      modules: [
        {
          title: "Demand Forecasting",
          outcomes: ["Choose the right architecture for each SKU"]
        },
        {
          title: "Promo Optimization",
          outcomes: ["Quantify promo ROI with uplift modeling"]
        }
      ]
    }
  ],
  datasets: [
    {
      name: "Omnichannel Transactions",
      description: "Unified POS + eCommerce order table for uplift analysis."
    },
    {
      name: "Planogram Image Set",
      description: "Shelf imagery with bounding boxes + masks."
    },
    {
      name: "Footfall Time Series",
      description: "Door-counter data enriched with weather features."
    }
  ],
  labs: [
    {
      name: "Opportunity Radar",
      track: "Foundations",
      tooling: "Miro/Slides"
    },
    {
      name: "On-Shelf Availability",
      track: "Store Ops",
      tooling: "Jupyter + PyTorch"
    },
    {
      name: "Promo Lift",
      track: "Merchandising",
      tooling: "Notebook + causal models"
    }
  ]
};

async function loadCurriculum() {
  try {
    const response = await fetch("../content/curriculum.json", { cache: "no-store" });
    if (!response.ok) throw new Error("Failed to fetch curriculum");
    return await response.json();
  } catch (error) {
    console.warn("Falling back to bundled curriculum", error);
    return FALLBACK_CURRICULUM;
  }
}

function renderTracks(tracks) {
  const container = document.getElementById("trackList");
  container.innerHTML = "";

  tracks.forEach((track) => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <h3>${track.title}</h3>
      <p>${track.description}</p>
      <p class="meta">Duration: ${track.duration_weeks} weeks</p>
      <ul>
        ${track.modules
          .map((module) => `<li><strong>${module.title}:</strong> ${module.outcomes[0]}</li>`)
          .join("")}
      </ul>
    `;
    container.appendChild(card);
  });
}

function renderDatasets(datasets) {
  const list = document.getElementById("datasetList");
  list.innerHTML = "";
  datasets.forEach((dataset) => {
    const item = document.createElement("li");
    item.innerHTML = `<strong>${dataset.name}</strong><br/>${dataset.description || dataset.schema?.join(", ")}`;
    list.appendChild(item);
  });
}

function renderLabs(labs) {
  const list = document.getElementById("labList");
  list.innerHTML = "";
  labs.forEach((lab) => {
    const item = document.createElement("li");
    item.innerHTML = `<strong>${lab.name}</strong> · ${lab.track} · ${lab.tooling}`;
    list.appendChild(item);
  });
}

function wireCtas() {
  document.getElementById("viewTracks").addEventListener("click", () => {
    document.getElementById("trackList").scrollIntoView({ behavior: "smooth" });
  });

  document.getElementById("bookDemo").addEventListener("click", () => {
    document.querySelector(".contact").scrollIntoView({ behavior: "smooth" });
  });
}

function wireForm() {
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());
    status.textContent = "Sending...";

    setTimeout(() => {
      status.textContent = `Thanks ${payload.company}! We'll reach out to ${payload.email} within 1 business day.`;
      form.reset();
    }, 600);
  });
}

async function bootstrap() {
  const curriculum = await loadCurriculum();
  renderTracks(curriculum.tracks);
  renderDatasets(curriculum.datasets || []);
  renderLabs(curriculum.labs || []);
  wireCtas();
  wireForm();
}

bootstrap();

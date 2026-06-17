const app = document.querySelector("#app");
const year = document.querySelector("#current-year");
const navLinks = [...document.querySelectorAll(".nav-link")];

year.textContent = new Date().getFullYear();

const facts = [
  { label: "Name", value: "Erol Rosca", text: "Sehr nett und sportlich" },
  { label: "Alter", value: "21", text: "Geboren: 14.04.2005." },
  { label: "Klasse", value: "4CAIF", text: "Man könne sagen; mein Größter Fehler." },
];

const hobbies = [
  {
    title: "Fußball spielen",
    body: "Teamgeist, schnelle Entscheidungen und saubere Technik machen Fußball für mich besonders.",
    metrics: ["Linker Flügel", "Sehr schnell", "Man nennt mich Speedy Rosca", "Nummer 7"],
  },
  {
    title: "Muay Thai",
    body: "Muay Thai tut weh",
    metrics: ["Kampf-IQ", "Respekt", "Stärke"],
  },
  {
    title: "Laufen",
    body: "Beim Laufen bekomme ich den Kopf frei.",
    metrics: ["Ausdauer", "Geduld"],
  },
];

const goals = [
  "WMC Positiv bestehen",
  "Mich verbessern in jeglicher Hinsicht",
  "Technisch besser werden in allen Richtungen",
];

const apiIdeas = [
  "Öffentliche Daten können eine Website lebendiger machen.",
  "Kleine API-Karten wirken wie ein Dashboard.",
  "Gute Interfaces zeigen Daten kurz, klar und aktuell.",
];

const pages = [
  { id: "home", title: "Start", render: renderHome },
  { id: "profil", title: "Profil", render: renderProfile },
  { id: "github", title: "GitHub", render: renderGithub },
];

function el(tagName, options = {}, children = []) {
  const node = document.createElement(tagName);

  Object.entries(options).forEach(([key, value]) => {
    if (key === "className") node.className = value;
    else if (key === "text") node.textContent = value;
    else if (key === "html") node.innerHTML = value;
    else if (key === "dataset") Object.assign(node.dataset, value);
    else if (key === "ariaLabel") node.setAttribute("aria-label", value);
    else node.setAttribute(key, value);
  });

  children.forEach((child) => {
    if (typeof child === "string") node.append(document.createTextNode(child));
    else if (child) node.append(child);
  });

  return node;
}

function renderHome() {
  const hero = el("section", { className: "hero" }, [
    el("div", { className: "hero-content" }, [
      el("p", { className: "eyebrow", text: "4CAIF" }),
      el("h1", { text: "Erol Rosca" }),
      el("p", {
        className: "hero-copy",
        text:
          "Ich bin 21 Jahre alt, gehe in die 4CAIF und spiele gern Fußball und mache Muay Thai (Kämpfen)",
      }),
      el("div", { className: "hero-actions" }, [
        el("a", { className: "button primary", href: "#profil", text: "Profil ansehen" }),
        el("a", { className: "button ghost", href: "#github", text: "GitHub Impuls" }),
      ]),
    ]),
  ]);

  const factCards = facts.map((fact) =>
    el("article", { className: "fact-card" }, [
      el("span", { className: "fact-label", text: fact.label }),
      el("strong", { text: fact.value }),
      el("p", { text: fact.text }),
    ]),
  );

  const intro = el("section", { className: "content-band" }, [
    el("div", { className: "section-heading" }, [
      el("h2", { text: "Kurzprofil" }),
      el("p", {
        text:
          "Meine wichtigen Daten",
      }),
    ]),
    el("div", { className: "grid" }, factCards),
  ]);

  return el("div", { className: "page" }, [hero, intro]);
}

function renderProfile() {
  const meta = el("div", { className: "profile-meta" }, [
    el("div", {}, [el("span", { className: "meta-label", text: "Geboren" }), el("strong", { text: "14.04.2005" })]),
    el("div", {}, [el("span", { className: "meta-label", text: "Alter" }), el("strong", { text: "21 Jahre" })]),
    el("div", {}, [el("span", { className: "meta-label", text: "Klasse" }), el("strong", { text: "4CAIF" })]),
  ]);

  const profile = el("aside", { className: "profile-panel" }, [
    el("h2", { text: "Über mich" }),
      el("p", {
        text:
          "Ich bin E. Rosca. Selten zu sehen, doch sehr Lieb.",
    }),
    meta,
  ]);

  const hobbyDetail = el("article", { className: "hobby-detail info-card" });
  const hobbyButtons = hobbies.map((hobby, index) => {
    const button = el("button", {
      className: `hobby-tab${index === 0 ? " is-active" : ""}`,
      type: "button",
      text: hobby.title,
    });

    button.addEventListener("click", () => {
      hobbyButtons.forEach((tab) => tab.classList.remove("is-active"));
      button.classList.add("is-active");
      showHobby(hobbyDetail, hobby);
    });

    return button;
  });

  showHobby(hobbyDetail, hobbies[0]);

  const hobbyArea = el("section", {}, [
    el("div", { className: "section-heading" }, [
      el("h2", { text: "Sportlicher Fokus" }),
      el("p", {
        text:
          "Meine Hobbies geben mir Abwechslung: mal Team, mal Kampfkunst, mal ruhiger Rhythmus auf der Laufstrecke.",
      }),
    ]),
    el("div", { className: "hobby-tabs" }, hobbyButtons),
    hobbyDetail,
  ]);

  const goalList = el(
    "ul",
    { className: "goal-list" },
    goals.map((goal, index) => createGoal(goal, index)),
  );

  const goalsSection = el("section", { className: "content-band alt" }, [
    el("div", { className: "section-heading" }, [
      el("h2", { text: "Aktuelle Ziele" }),
      el("p", { text: "Kleine Ziele, die im Alltag sichtbar bleiben." }),
    ]),
    goalList,
  ]);

  const profileSection = el("section", { className: "content-band" }, [
    el("div", { className: "two-column" }, [profile, hobbyArea]),
  ]);

  return el("div", { className: "page" }, [profileSection, goalsSection]);
}

function showHobby(target, hobby) {
  const metrics = hobby.metrics.map((metric) => el("span", { className: "metric", text: metric }));

  target.replaceChildren(
    el("span", { className: "card-index", text: "Hobby" }),
    el("h3", { text: hobby.title }),
    el("p", { text: hobby.body }),
    el("div", {}, metrics),
  );
}

function createGoal(goal, index) {
  const item = el("li", { className: "goal-item" }, [
    el("div", {}, [
      el("span", { className: "card-index", text: String(index + 1).padStart(2, "0") }),
      el("p", { text: goal }),
    ]),
  ]);

  const removeButton = el("button", {
    className: "remove-goal",
    type: "button",
    ariaLabel: "Ziel ausblenden",
    text: "x",
  });

  removeButton.addEventListener("click", () => item.remove());
  item.append(removeButton);

  return item;
}

function renderGithub() {
  const ideaCards = apiIdeas.map((idea, index) =>
    el("article", { className: "info-card" }, [
      el("span", { className: "card-index", text: String(index + 1).padStart(2, "0") }),
      el("h3", { text: "API Idee" }),
      el("p", { text: idea }),
    ]),
  );

  const apiPanel = el("div", { className: "api-panel", dataset: { apiPanel: "github" } });

  const apiSection = el("section", { className: "content-band" }, [
    el("div", { className: "api-layout" }, [
      el("article", { className: "quote-card" }, [
        el("span", { className: "meta-label", text: "GitHub" }),
        el("h2", { text: "Live-Daten" }),
        el("p", {
          text:
            "Meine Seite holt einen kurzen GitHub-Impuls und öffentliche GitHub-Profildaten.",
        }),
        el("button", { className: "button primary", type: "button", text: "Neu laden", id: "reload-api" }),
      ]),
      apiPanel,
    ]),
  ]);

  const ideaSection = el("section", { className: "content-band alt" }, [
    el("div", { className: "section-heading" }, [
      el("h2", { text: "Vom API-Gedanken inspiriert" }),
      el("p", { text: "Die Karten zeigen, wie externe Daten in ein persönliches Webdesign passen." }),
    ]),
    el("div", { className: "grid" }, ideaCards),
  ]);

  return el("div", { className: "page" }, [apiSection, ideaSection]);
}

async function loadGithubData() {
  const panel = document.querySelector("[data-api-panel='github']");
  if (!panel) return;

  const loadingNode = el("p", { className: "api-status", text: "GitHub-Daten werden geladen..." });
  panel.replaceChildren(loadingNode);

  try {
    const [zenResponse, profileResponse] = await Promise.all([
      fetch("https://api.github.com/zen"),
      fetch("https://api.github.com/users/github"),
    ]);

    if (!zenResponse.ok || !profileResponse.ok) {
      throw new Error("GitHub ist gerade nicht erreichbar.");
    }

    const [zen, profile] = await Promise.all([zenResponse.text(), profileResponse.json()]);

    if (loadingNode.isConnected) loadingNode.remove();
    panel.replaceChildren(createGithubCard(zen, profile));
  } catch (error) {
    if (loadingNode.isConnected) loadingNode.remove();
    panel.append(createApiFallback(error));
  }
}

function createGithubCard(zen, profile) {
  const stats = [
    { label: "Repos", value: profile.public_repos },
    { label: "Follower", value: profile.followers },
    { label: "Following", value: profile.following },
  ];

  return el("article", { className: "api-card" }, [
    el("div", {}, [
      el("span", { className: "meta-label", text: "api.github.com" }),
      el("h3", { text: profile.name || profile.login }),
      el("p", { text: profile.bio || "GitHub Public API" }),
    ]),
    el(
      "div",
      { className: "api-stats" },
      stats.map((stat) =>
        el("div", { className: "api-stat" }, [
          el("span", { className: "meta-label", text: stat.label }),
          el("strong", { text: String(stat.value) }),
        ]),
      ),
    ),
    el("p", { className: "zen", text: `"${zen}"` }),
    el("a", { className: "button secondary", href: profile.html_url, target: "_blank", rel: "noreferrer", text: "Profil ansehen" }),
  ]);
}

function createApiFallback(error) {
  return el("article", { className: "api-card" }, [
    el("span", { className: "meta-label", text: "Offline Fallback" }),
    el("h3", { text: "GitHub-Impuls" }),
    el("p", {
      text:
        "Auch ohne Verbindung bleibt die Seite stabil. Die API-Karte wird später beim Neuladen wieder aktualisiert.",
    }),
    el("p", { className: "zen", text: error.message }),
  ]);
}

function getCurrentPage() {
  const route = location.hash.replace("#", "") || "home";
  return pages.find((page) => page.id === route) || pages[0];
}

function setActiveNavigation(pageId) {
  navLinks.forEach((link) => {
    if (link.dataset.route === pageId) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
}

function renderPage() {
  const currentPage = getCurrentPage();
  document.title = `${currentPage.title} | Erol Rosca`;
  setActiveNavigation(currentPage.id);
  app.replaceChildren(currentPage.render());

  if (currentPage.id === "github") {
    loadGithubData();
    document.querySelector("#reload-api")?.addEventListener("click", loadGithubData);
  }
}

window.addEventListener("hashchange", renderPage);
renderPage();

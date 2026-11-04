const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));

const emailAddress = "ulricrandrianiaina@gmail.com";

const translations = {
  fr: {
    nav: {
      about: "À propos",
      projects: "Projets",
      skills: "Compétences",
      contact: "Contact",
    },
    hero: {
      eyebrow: "Étudiant en Génie Logiciel",
      title: "Développeur <span>Web &amp; Mobile</span>",
      text: "Étudiant en Licence 3 Service Informatique aux Organisations (SIO), spécialisation Génie Logiciel à ESMIA Innovation. Je recherche un stage de 6 mois à partir de décembre 2026 en développement logiciel. Mes compétences couvrent le développement web, les bases de données, la programmation et la conception d’applications.",
      projects: "Voir mes projets",
      cv: "Télécharger le CV",
      contact: "Me contacter",
      available: "Disponible à partir du 21 décembre 2026",
    },
    about: {
      title: "À propos",
      text: "Étudiant en Licence 3 SIO, spécialisation Génie Logiciel à ESMIA Innovation, je développe des solutions web et mobiles. Rigoureux, autonome et curieux, je cherche à contribuer à des projets concrets tout en approfondissant mes compétences techniques.",
    },
    projects: {
      title: "Projets",
      subtitle: "Réalisations académiques et expériences associées",
      toggle: { show: "Voir tous les projets", hide: "Voir moins de projets" },
      card1: {
        tag: "React / Python",
        title: "Coopératives de transport",
        text: "React, React Native, Python, PostgreSQL",
      },
      card2: {
        tag: "PHP / MySQL",
        title: "Site de vote étudiant",
        text: "PHP, MySQL, HTML/CSS, JavaScript",
      },
      card3: {
        tag: "Hackathon",
        title: "Système médical de gestion du stress",
        text: "Python, React",
      },
      card4: {
        tag: "Java / JSP",
        title: "Gestion de parking",
        text: "Réservation, prise de parking, paiement simulé",
      },
      card5: {
        tag: "Java / JSP",
        title: "Gestion textile",
        text: "Commande, file, expédition",
      },
      card6: {
        tag: "Nginx / React",
        title: "Réservation d’hôtel",
        text: "Nginx, Python, React",
      },
      card7: {
        tag: "React",
        title: "Portfolio personnel",
        text: "React, CSS, GitHub Pages",
      },
    },
    skills: {
      title: "Compétences",
      subtitle: "Langages, frameworks, bases de données, méthodes et outils",
      languages: "Langages",
      frameworks: "Frameworks",
      databases: "Bases de données",
      tools: "Outils",
      relationalDesign: "Conception relationnelle",
      softSkills: "Méthodes & soft skills",
      autonomy: "Autonomie",
      teamwork: "Travail d’équipe",
      analysis: "Esprit d’analyse",
      calm: "Calme",
      problemSolving: "Résolution de problèmes",
      adaptability: "Adaptabilité",
      organisation: "Organisation",
      communication: "Communication",
      patience: "Patience",
    },
    contact: {
      title: "Contact",
      subtitle: "Envoyez-moi un message ou retrouvez-moi sur LinkedIn",
      name: "Nom",
      email: "Email",
      message: "Message",
      namePlaceholder: "Votre nom",
      emailPlaceholder: "votre@email.com",
      messagePlaceholder: "Décrivez votre projet ou votre message...",
      send: "Envoyer",
      sending: "Envoi...",
      success: "Message envoyé !",
      emailFallback: "Le client email a été ouvert pour finaliser l’envoi.",
      emailFallbackToast:
        "Votre messagerie a été ouverte pour finaliser l’envoi.",
      validation: {
        name: "Le nom doit contenir au moins 4 caractères.",
        email: "L’adresse email est invalide.",
        message: "Le message doit contenir au moins 20 caractères.",
      },
    },
    extras: {
      languagesTitle: "Langues",
      communication: "Communication",
      malagasy: "Malagasy",
      french: "Français",
      english: "Anglais",
      spanish: "Espagnol",
      native: "— Native",
      levelB2: "— B2 (DELF)",
      intermediate: "— Intermédiaire",
      beginner: "— Débutant",
      miniLab: "Mini-lab",
      gameTitle: "Pierre · Feuille · Ciseaux",
      gameText:
        "Une petite zone interactive pour rappeler que coder, c'est aussi expérimenter.",
      gameStart: "Lancer une partie",
    },
    game: {
      eyebrow: "Mini-jeu",
      title: "3 manches. Que le meilleur gagne.",
      rock: "Pierre",
      paper: "Feuille",
      scissors: "Ciseaux",
      chooseMove: "Choisis ton coup.",
      round: "Manche {round}/3 — {result} ({player} vs {computer})",
      draw: "Égalité.",
      playerWins: "Tu remportes la manche.",
      botWins: "Le bot remporte la manche.",
      finalTie: "Match nul.",
      finalWin: "Bravo, victoire finale !",
      finalLose: "Le bot gagne cette partie.",
      reset: "Recommencer",
      close: "Fermer",
    },
  },
  en: {
    nav: {
      about: "About",
      projects: "Projects",
      skills: "Skills",
      contact: "Contact",
    },
    hero: {
      eyebrow: "Software Engineering Student",
      title: "Web &amp; Mobile <span>Developer</span>",
      text: "Student in the 3rd year of the SIO program, specializing in Software Engineering at ESMIA Innovation. I am looking for a 6-month internship starting in December 2026 in software development. My skills cover web development, databases, programming, and application design.",
      projects: "See my projects",
      cv: "Download CV",
      contact: "Contact me",
      available: "Available from December 21, 2026",
    },
    about: {
      title: "About",
      text: "Student in the 3rd year of the SIO program, specializing in Software Engineering at ESMIA Innovation, I develop web and mobile solutions. Rigorous, autonomous and curious, I want to contribute to concrete projects while deepening my technical skills.",
    },
    projects: {
      title: "Projects",
      subtitle: "Academic work and related experiences",
      toggle: { show: "View all projects", hide: "View fewer projects" },
      card1: {
        tag: "React / Python",
        title: "Transport cooperatives",
        text: "React, React Native, Python, PostgreSQL",
      },
      card2: {
        tag: "PHP / MySQL",
        title: "Student voting website",
        text: "PHP, MySQL, HTML/CSS, JavaScript",
      },
      card3: {
        tag: "Hackathon",
        title: "Stress management medical system",
        text: "Python, React",
      },
      card4: {
        tag: "Java / JSP",
        title: "Parking management",
        text: "Reservation, parking access, simulated payment",
      },
      card5: {
        tag: "Java / JSP",
        title: "Textile management",
        text: "Orders, queue, shipping",
      },
      card6: {
        tag: "Nginx / React",
        title: "Hotel booking",
        text: "Nginx, Python, React",
      },
      card7: {
        tag: "React",
        title: "Personal portfolio",
        text: "React, CSS, GitHub Pages",
      },
    },
    skills: {
      title: "Skills",
      subtitle: "Languages, frameworks, databases, methods and tools",
      languages: "Languages",
      frameworks: "Frameworks",
      databases: "Databases",
      tools: "Tools",
      relationalDesign: "Relational design",
      softSkills: "Methods & soft skills",
      autonomy: "Autonomy",
      teamwork: "Teamwork",
      analysis: "Analytical thinking",
      calm: "Calm",
      problemSolving: "Problem solving",
      adaptability: "Adaptability",
      organisation: "Organization",
      communication: "Communication",
      patience: "Patience",
    },
    contact: {
      title: "Contact",
      subtitle: "Send me a message or find me on LinkedIn",
      name: "Name",
      email: "Email",
      message: "Message",
      namePlaceholder: "Your name",
      emailPlaceholder: "your@email.com",
      messagePlaceholder: "Describe your project or message...",
      send: "Send",
      sending: "Sending...",
      success: "Message sent!",
      emailFallback: "Your email client has been opened to finish sending.",
      emailFallbackToast:
        "Your email app has been opened to complete the send.",
      validation: {
        name: "The name must contain at least 4 characters.",
        email: "The email address is invalid.",
        message: "The message must contain at least 20 characters.",
      },
    },
    extras: {
      languagesTitle: "Languages",
      communication: "Communication",
      malagasy: "Malagasy",
      french: "French",
      english: "English",
      spanish: "Spanish",
      native: "— Native",
      levelB2: "— B2 (DELF)",
      intermediate: "— Intermediate",
      beginner: "— Beginner",
      miniLab: "Mini-lab",
      gameTitle: "Rock · Paper · Scissors",
      gameText:
        "A small interactive area to remind us that coding is also experimentation.",
      gameStart: "Start a round",
    },
    game: {
      eyebrow: "Mini-game",
      title: "3 rounds. May the best win.",
      rock: "Rock",
      paper: "Paper",
      scissors: "Scissors",
      chooseMove: "Choose your move.",
      round: "Round {round}/3 — {result} ({player} vs {computer})",
      draw: "Draw.",
      playerWins: "You win the round.",
      botWins: "The bot wins the round.",
      finalTie: "Draw game.",
      finalWin: "Congratulations, you win the match!",
      finalLose: "The bot wins this round.",
      reset: "Restart",
      close: "Close",
    },
  },
};

const normalizeLanguage = (value) => {
  if (!value) return "fr";
  return value.toLowerCase().startsWith("en") ? "en" : "fr";
};

let appLanguage = normalizeLanguage(
  localStorage.getItem("portfolio-language") ||
    navigator.language ||
    navigator.languages?.[0] ||
    "fr",
);

const resolveNested = (obj, path) => {
  let current = obj;
  for (const part of path.split(".")) {
    if (current == null) return undefined;
    current = current[part];
  }
  return current;
};

const t = (path, lang = appLanguage) => {
  const value = resolveNested(translations[lang], path);
  if (value !== undefined) return value;
  return resolveNested(translations.fr, path) ?? "";
};

const interpolate = (template, values = {}) =>
  template.replace(/\{(\w+)\}/g, (_, key) => values[key] ?? "");

const updateLanguageButton = () => {
  const langToggle = $("#langToggle");
  if (!langToggle) return;
  langToggle.textContent = appLanguage === "fr" ? "EN" : "FR";
  langToggle.setAttribute(
    "aria-label",
    appLanguage === "fr" ? "Switch to English" : "Passer en français",
  );
};

const applyTranslations = (lang) => {
  appLanguage = normalizeLanguage(lang);
  document.documentElement.lang = appLanguage;

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const text = t(element.dataset.i18n, appLanguage);
    if (typeof text === "string") {
      element.textContent = text;
    }
  });

  document.querySelectorAll("[data-i18n-html]").forEach((element) => {
    const html = t(element.dataset.i18nHtml, appLanguage);
    if (typeof html === "string") {
      element.innerHTML = html;
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    const placeholder = t(element.dataset.i18nPlaceholder, appLanguage);
    if (typeof placeholder === "string") {
      element.setAttribute("placeholder", placeholder);
    }
  });

  const cvLink = document.querySelector("a[download]");
  if (cvLink) {
    cvLink.setAttribute("aria-label", t("hero.cv", appLanguage));
  }

  updateLanguageButton();
};

$("#year").textContent = new Date().getFullYear();

const navToggle = $("#navToggle");
const header = document.querySelector(".site-header");
if (navToggle && header) {
  navToggle.addEventListener("click", () => header.classList.toggle("open"));
}
$$("#mainNav a").forEach((link) =>
  link.addEventListener(
    "click",
    () => header && header.classList.remove("open"),
  ),
);

const langToggle = $("#langToggle");
if (langToggle) {
  langToggle.addEventListener("click", () => {
    const nextLanguage = appLanguage === "fr" ? "en" : "fr";
    localStorage.setItem("portfolio-language", nextLanguage);
    applyTranslations(nextLanguage);
  });
}

applyTranslations(appLanguage);

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 },
);
$$(".reveal").forEach((el) => observer.observe(el));

const createParticles = () => {
  const particlesRoot = $("#particles");
  if (!particlesRoot) return;

  const fragment = document.createDocumentFragment();

  for (let index = 0; index < 18; index += 1) {
    const particle = document.createElement("span");
    particle.className = "particle";
    particle.style.setProperty("--left", `${Math.random() * 100}`);
    particle.style.setProperty("--top", `${Math.random() * 100}`);
    particle.style.setProperty(
      "--size",
      `${(Math.random() * 10 + 6).toFixed(2)}px`,
    );
    particle.style.animationDelay = `${(Math.random() * 12).toFixed(2)}s`;
    fragment.appendChild(particle);
  }

  particlesRoot.appendChild(fragment);
};

const updatePointerGlow = (event) => {
  document.documentElement.style.setProperty(
    "--pointer-x",
    `${event.clientX}px`,
  );
  document.documentElement.style.setProperty(
    "--pointer-y",
    `${event.clientY}px`,
  );
};

document.addEventListener("pointermove", updatePointerGlow);
createParticles();

const addTiltEffect = () => {
  const interactiveCards = $$(
    ".project-card, .hero-card, .extra-card, .game-card, .contact-form",
  );

  interactiveCards.forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      card.style.transform = `perspective(1000px) rotateX(${(0.5 - y) * 10}deg) rotateY(${(x - 0.5) * 12}deg) translateY(-4px)`;
      card.style.transition = "transform 0.12s ease, box-shadow 0.12s ease";
    });

    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
      card.style.transition = "transform 0.35s ease, box-shadow 0.35s ease";
    });
  });
};

addTiltEffect();

const projectsGrid = $(".projects-grid");
const projectsToggle = $("#projectsToggle");
if (projectsToggle && projectsGrid) {
  projectsToggle.addEventListener("click", () => {
    const isExpanded = projectsGrid.classList.toggle("expanded");
    projectsToggle.textContent = isExpanded
      ? t("projects.toggle.hide")
      : t("projects.toggle.show");
    projectsToggle.setAttribute("aria-expanded", String(isExpanded));
  });
}

const gameSection = $("#game");
let round = 0;
let playerScore = 0;
let computerScore = 0;

const resetGame = () => {
  round = 0;
  playerScore = 0;
  computerScore = 0;
  $("#playerScore").textContent = "0";
  $("#computerScore").textContent = "0";
  $("#gameMessage").textContent = t("game.chooseMove");
};

const gameStart = $("#gameStart");
if (gameStart && gameSection) {
  gameStart.addEventListener("click", () => {
    resetGame();
    gameSection.classList.remove("hidden");
    gameSection.scrollIntoView({ behavior: "smooth" });
  });
}

const choices = ["rock", "paper", "scissors"];

function getGameLabels() {
  return {
    rock: t("game.rock"),
    paper: t("game.paper"),
    scissors: t("game.scissors"),
  };
}

function play(player) {
  if (round >= 3) return;
  const computer = choices[Math.floor(Math.random() * choices.length)];
  const labels = getGameLabels();
  round += 1;

  let result;
  if (player === computer) {
    result = t("game.draw");
  } else if (
    (player === "rock" && computer === "scissors") ||
    (player === "paper" && computer === "rock") ||
    (player === "scissors" && computer === "paper")
  ) {
    playerScore += 1;
    result = t("game.playerWins");
  } else {
    computerScore += 1;
    result = t("game.botWins");
  }

  $("#playerScore").textContent = String(playerScore);
  $("#computerScore").textContent = String(computerScore);
  $("#gameMessage").textContent = interpolate(t("game.round"), {
    round,
    result,
    player: labels[player],
    computer: labels[computer],
  });

  if (round === 3) {
    const final =
      playerScore === computerScore
        ? t("game.finalTie")
        : playerScore > computerScore
          ? t("game.finalWin")
          : t("game.finalLose");
    $("#gameMessage").textContent += ` ${final}`;
  }
}

$$(".choices button").forEach((button) =>
  button.addEventListener("click", () => play(button.dataset.choice)),
);
$("#gameReset").addEventListener("click", resetGame);
$("#gameClose").addEventListener("click", () => {
  gameSection.classList.add("hidden");
  $("#gameStart").focus();
});

function showToast(message) {
  const toast = $("#toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 3200);
}

const formStatus = $("#formStatus");
const submitBtn = $("#submitBtn");
const contactForm = $("#contactForm");

const setFormMessage = (message, type = "info") => {
  if (!formStatus) return;
  formStatus.textContent = message;
  formStatus.classList.remove("error", "success");
  if (type === "error") {
    formStatus.classList.add("error");
  }
  if (type === "success") {
    formStatus.classList.add("success");
  }
};

const resetFieldStates = () => {
  if (!contactForm) return;
  contactForm.querySelectorAll("input, textarea").forEach((field) => {
    field.classList.remove("invalid");
    field.setAttribute("aria-invalid", "false");
  });
};

const validatePayload = (payload) => {
  if (!payload.name || payload.name.length < 4) {
    return t("contact.validation.name");
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(payload.email)) {
    return t("contact.validation.email");
  }

  if (!payload.message || payload.message.length < 20) {
    return t("contact.validation.message");
  }

  return "";
};

const markFieldError = (fieldName) => {
  if (!contactForm) return;
  const field = contactForm.querySelector(`[name="${fieldName}"]`);
  if (!field) return;
  field.classList.add("invalid");
  field.setAttribute("aria-invalid", "true");
  field.focus();
};

const setSubmitState = (isLoading) => {
  if (!submitBtn) return;
  submitBtn.disabled = isLoading;
  submitBtn.textContent = isLoading ? t("contact.sending") : t("contact.send");
};

const sendContactMessage = async (payload) => {
  const response = await fetch(`https://formsubmit.co/ajax/${emailAddress}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      name: payload.name,
      email: payload.email,
      message: payload.message,
      date: payload.date,
      _subject: `Nouveau message depuis le portfolio : ${payload.name}`,
      _replyto: payload.email,
      _template: "table",
    }),
  });

  if (!response.ok) {
    const errorText = await response.text().catch(() => "");
    throw new Error(errorText || "Erreur lors de l’envoi par email.");
  }

  return response.json();
};

if (contactForm) {
  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const form = contactForm;
    const formData = new FormData(form);
    const payload = {
      name: String(formData.get("name") || "").trim(),
      email: String(formData.get("email") || "").trim(),
      message: String(formData.get("message") || "").trim(),
      date: new Date().toISOString(),
    };

    resetFieldStates();
    const validationError = validatePayload(payload);
    if (validationError) {
      setFormMessage(validationError, "error");
      showToast(validationError);

      if (!payload.name || payload.name.length < 2) {
        markFieldError("name");
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) {
        markFieldError("email");
      } else {
        markFieldError("message");
      }
      return;
    }

    const immediateStatus = t("contact.success");
    setSubmitState(true);
    setFormMessage(immediateStatus, "success");
    showToast(immediateStatus);
    if (form) form.reset();

    try {
      await sendContactMessage(payload);
      localStorage.setItem("ulric_message_backup", JSON.stringify(payload));
    } catch (error) {
      localStorage.setItem("ulric_message_backup", JSON.stringify(payload));
      const subject = encodeURIComponent(`Nouveau message de ${payload.name}`);
      const locale = appLanguage === "en" ? "en-US" : "fr-FR";
      const body = encodeURIComponent(
        `Nom : ${payload.name}\nEmail : ${payload.email}\n\nMessage :\n${payload.message}\n\nEnvoyé le : ${new Date(payload.date).toLocaleString(locale)}`,
      );

      setFormMessage(t("contact.emailFallback"), "info");
      showToast(t("contact.emailFallbackToast"));
      setTimeout(() => {
        window.location.href = `mailto:${emailAddress}?subject=${subject}&body=${body}`;
      }, 200);
    } finally {
      setSubmitState(false);
    }
  });
}

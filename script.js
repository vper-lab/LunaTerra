const yearElement = document.getElementById("year");
const form = document.getElementById("lead-form");
const note = document.getElementById("form-note");
const pageTitle = document.getElementById("page-title");
const brandTagline = document.getElementById("brand-tagline");
const heroEyebrow = document.getElementById("hero-eyebrow");
const heroTitle = document.getElementById("hero-title");
const heroDescription = document.getElementById("hero-description");
const heroCtaPrimary = document.getElementById("hero-cta-primary");

const ACTIVE_HERO_VARIANT = "v2";

const HERO_VARIANTS = {
  v1: {
    pageTitle: "LunaTerra | Inspired by Earth",
    tagline: "Inspired by Earth",
    eyebrow: "Inspired by Earth",
    title: "Diseño natural con materiales de origen sostenible.",
    description:
      "Prendas streetwear de líneas limpias, inspiradas en montaña y tierra, creadas con algodón orgánico y producción responsable.",
    ctaPrimary: "Descubrir LunaTerra"
  },
  v2: {
    pageTitle: "LunaTerra | Nature in Motion",
    tagline: "Nature in Motion",
    eyebrow: "Nature in Motion",
    title: "Ropa nacida de la naturaleza, creada para moverse contigo.",
    description:
      "LunaTerra une estética minimalista y espíritu de exploración con una base sostenible: materiales responsables, series cortas y prendas pensadas para durar.",
    ctaPrimary: "Quiero mi primera prenda"
  },
  v3: {
    pageTitle: "LunaTerra | From Earth to Soul",
    tagline: "From Earth to Soul",
    eyebrow: "From Earth to Soul",
    title: "Viste con calma, autenticidad y conexión con el planeta.",
    description:
      "Colecciones pequeñas, diseño consciente y materiales de origen sostenible para quienes entienden la ropa como expresión personal y respeto por la naturaleza.",
    ctaPrimary: "Unirme a la comunidad"
  }
};

const selectedHeroVariant = HERO_VARIANTS[ACTIVE_HERO_VARIANT];

if (selectedHeroVariant) {
  if (pageTitle) {
    pageTitle.textContent = selectedHeroVariant.pageTitle;
  }
  if (brandTagline) {
    brandTagline.textContent = selectedHeroVariant.tagline;
  }
  if (heroEyebrow) {
    heroEyebrow.textContent = selectedHeroVariant.eyebrow;
  }
  if (heroTitle) {
    heroTitle.textContent = selectedHeroVariant.title;
  }
  if (heroDescription) {
    heroDescription.textContent = selectedHeroVariant.description;
  }
  if (heroCtaPrimary) {
    heroCtaPrimary.textContent = selectedHeroVariant.ctaPrimary;
  }
}

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

if (form && note) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    const email = (formData.get("email") || "").toString().trim();

    if (!email || !email.includes("@")) {
      note.textContent = "Revisa tu email para poder darte acceso prioritario.";
      note.style.color = "#8a2e2e";
      return;
    }

    note.textContent = "Perfecto. Te avisaremos del próximo drop antes del lanzamiento.";
    note.style.color = "#185f33";
    form.reset();
  });
}

const revealItems = document.querySelectorAll("[data-animate]");

if ("IntersectionObserver" in window && revealItems.length > 0) {
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.18 }
  );

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("in-view"));
}

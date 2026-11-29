const translations = {
    es: {
        nav_services: "Servicios",
        nav_portfolio: "Portafolio",
        nav_about: "Nosotros",
        nav_contact: "Contacto",
        hero_title: "Transformamos ideas en productos digitales.",
        hero_subtitle: "Somos un estudio independiente enfocado en soluciones a medida, código limpio y resultados medibles.",
        hero_cta: "Cotizar proyecto",
        hero_secondary: "Ver trabajos"
    },
    en: {
        nav_services: "Services",
        nav_portfolio: "Portfolio",
        nav_about: "About Us",
        nav_contact: "Contact",
        hero_title: "We turn ideas into digital products.",
        hero_subtitle: "We are an independent studio focused on custom solutions, clean code, and measurable results.",
        hero_cta: "Start a project",
        hero_secondary: "View work"
    }
};

let currentLang = localStorage.getItem("studio_lang") || "es";
const langBtn = document.getElementById("lang-toggle");
const spanEs = document.getElementById("lang-es");
const spanEn = document.getElementById("lang-en");

function updateLanguage(lang) {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(el => {
        const key = el.getAttribute("data-i18n");
        if (translations[lang][key]) {
            el.textContent = translations[lang][key];
        }
    });

    // Resaltar el idioma activo en el botón píldora
    if (lang === "es") {
        spanEs.className = "px-2 py-0.5 text-xs font-bold rounded-full bg-indigo-600 text-white transition";
        spanEn.className = "px-2 py-0.5 text-xs font-bold rounded-full text-slate-400 transition";
    } else {
        spanEn.className = "px-2 py-0.5 text-xs font-bold rounded-full bg-indigo-600 text-white transition";
        spanEs.className = "px-2 py-0.5 text-xs font-bold rounded-full text-slate-400 transition";
    }

    localStorage.setItem("studio_lang", lang);
}

langBtn.addEventListener("click", () => {
    currentLang = currentLang === "es" ? "en" : "es";
    updateLanguage(currentLang);
});

updateLanguage(currentLang);
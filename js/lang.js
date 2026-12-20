const translations = {
    es: {
        nav_services: "Servicios",
        nav_portfolio: "Portafolio",
        nav_about: "Nosotros",
        nav_contact: "Contacto",
        hero_title: "Transformamos ideas en productos digitales.",
        hero_subtitle: "Somos un estudio independiente enfocado en soluciones a medida, código limpio y resultados medibles.",
        hero_cta: "Cotizar proyecto",
        hero_secondary: "Ver trabajos",
        team_title: "Nuestro Equipo",
        team_subtitle: "Especialistas combinando diseño y desarrollo para entregar productos sólidos.",
        member1_role: "Programador / Game Designer / QA Tester",
        member1_bio: "Especializado en arquitectura de sistemas, jugabilidad y optimización.",
        member2_role: "Programador / Artista 3D",
        member2_bio: "Encargado de la dirección visual, modelado, animaciones e identidad gráfica.",
        member3_role: "Game Designer / QA",
        member3_bio: "Diseño de mecánicas, balance, pruebas de calidad y experiencia de usuario.",
        member4_role: "Compositor Musical / VFX",
        member4_bio: "Creación de música y VFX de óptima calidad.",
        contact_title: "Hablemos de tu proyecto",
        contact_subtitle: "Cuéntanos qué necesitas construir y te responderemos en menos de 24 horas con una propuesta.",
        contact_email_label: "Correo electrónico",
        contact_availability_label: "Modalidad",
        contact_availability: "100% Remoto — Trabajamos con clientes de todo el mundo.",
        form_name: "Nombre",
        form_email: "Correo electrónico",
        form_message: "Detalles del proyecto",
        form_submit: "Enviar mensaje",
        services_title: "Nuestros Servicios",
        services_subtitle: "Soluciones completas desde el concepto inicial hasta el producto final listo para lanzar.",
        service1_title: "Desarrollo & Programación",
        service1_desc: "Creación de prototipos jugables, sistemas a medida y arquitectura de código limpio, escalable y optimizado.",
        service2_title: "Arte 2D / 3D & UI",
        service2_desc: "Modelado 3D, ilustración, animaciones e interfaces visuales diseñadas para darle identidad propia a tu proyecto.",
        service3_title: "Diseño & QA Testing",
        service3_desc: "Diseño de mecánicas, balance de experiencia de usuario y pruebas de calidad exhaustivas para garantizar entregas sin fallos.",
        portfolio_title: "Nuestro Portafolio",
        portfolio_subtitle: "Algunos de los proyectos y prototipos que hemos desarrollado como equipo.",
        proj1_title: "Nombre del Proyecto 1",
        proj1_desc: "Breve descripción del proyecto, qué rol cumplió el estudio y qué problema resolvió.",
        proj2_title: "Nombre del Proyecto 2",
        proj2_desc: "Breve descripción del proyecto, mecánicas principales o dirección artística aplicada.",
        proj3_title: "Nombre del Proyecto 3",
        proj3_desc: "Breve descripción del proyecto, herramientas utilizadas y resultado final.",
        proj_link: "Ver proyecto →",
        footer_rights: "© 2026 Todos los derechos reservados."
        about_title: "¿Quiénes somos?",
        about_desc: "Somos un estudio independiente apasionado por crear videojuegos con personalidad propia. Combinamos programación, arte, diseño y música para transformar ideas locas en experiencias jugables divertidas, pulidas y hechas con mucho cariño — sin burocracia ni poses corporativas.",
        member5_role: "Especialidad del integrante",
        member5_bio: "Breve descripción de lo que aporta este integrante al equipo de JBR Studio.",
    },
    en: {
        nav_services: "Services",
        nav_portfolio: "Portfolio",
        nav_about: "About Us",
        nav_contact: "Contact",
        hero_title: "We turn ideas into digital products.",
        hero_subtitle: "We are an independent studio focused on custom solutions, clean code, and measurable results.",
        hero_cta: "Start a project",
        hero_secondary: "View work",
        team_title: "Our Team",
        team_subtitle: "Specialists combining design and development to deliver solid products.",
        member1_role: "Programmer / Game Designer / QA Tester",
        member1_bio: "Specialized in systems architecture, gameplay, and optimization.",
        member2_role: "Programmer / 3D Artist",
        member2_bio: "In charge of visual direction, modeling, animations, and graphic identity.",
        member3_role: "Game Designer / QA",
        member3_bio: "Mechanics design, balancing, quality assurance, and user experience.",
        member4_role: "Music Composer / VFX",
        member4_bio: "Creation of top-quality music and VFX.",
        contact_title: "Let's talk about your project",
        contact_subtitle: "Tell us what you need to build and we will get back to you within 24 hours with a proposal.",
        contact_email_label: "Email",
        contact_availability_label: "Availability",
        contact_availability: "100% Remote — Working with clients worldwide.",
        form_name: "Name",
        form_email: "Email address",
        form_message: "Project details",
        form_submit: "Send message",
        services_title: "Our Services",
        services_subtitle: "End-to-end solutions from initial concept to a launch-ready final product.",
        service1_title: "Development & Programming",
        service1_desc: "Playable prototypes, custom systems, and clean, scalable, and optimized code architecture.",
        service2_title: "2D / 3D Art & UI",
        service2_desc: "3D modeling, illustration, animations, and visual interfaces designed to give your project a unique identity.",
        service3_title: "Design & QA Testing",
        service3_desc: "Mechanics design, user experience balancing, and thorough quality assurance to ensure bug-free deliveries.",
        portfolio_title: "Our Portfolio",
        portfolio_subtitle: "Some of the projects and prototypes we have developed as a team.",
        proj1_title: "Project Name 1",
        proj1_desc: "Brief description of the project, the studio's role, and what problem it solved.",
        proj2_title: "Project Name 2",
        proj2_desc: "Brief description of the project, core mechanics, or visual direction applied.",
        proj3_title: "Project Name 3",
        proj3_desc: "Brief description of the project, tools used, and final result.",
        proj_link: "View project →",
        footer_rights: "© 2026 All rights reserved."
        about_title: "Who are we?",
        about_desc: "We are an independent studio passionate about crafting video games with a personality of their own. We combine programming, art, design, and music to turn wild ideas into fun, polished playable experiences — no corporate nonsense.",
        member5_role: "Member specialty",
        member5_bio: "Short description of what this member brings to the JBR Studio team.",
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
        spanEs.className = "px-2 py-0.5 text-xs font-bold rounded-full bg-black text-[#FFD23F] transition";
        spanEn.className = "px-2 py-0.5 text-xs font-bold rounded-full text-slate-400 transition";
    } else {
        spanEn.className = "px-2 py-0.5 text-xs font-bold rounded-full bg-black text-[#FFD23F] transition";
        spanEs.className = "px-2 py-0.5 text-xs font-bold rounded-full text-slate-400 transition";
    }

    localStorage.setItem("studio_lang", lang);
}

langBtn.addEventListener("click", () => {
    currentLang = currentLang === "es" ? "en" : "es";
    updateLanguage(currentLang);
});

updateLanguage(currentLang);
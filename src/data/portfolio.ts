import type {L, LList} from "../i18n";

/* ════════════════════════════════════════════════════════════════════
 *  CONTENIDO DEL PORTFOLIO — todo el texto del sitio vive aquí.
 *  Cada campo bilingüe tiene la forma { es: "...", en: "..." }.
 *
 *  Busca los comentarios "TODO" para encontrar lo que queda por rellenar.
 * ════════════════════════════════════════════════════════════════════ */

export type NavItem = { id: string; label: L };

export type SkillSubgroup = {
    label: L;
    /** Los nombres de tecnologías no se traducen. */
    items: string[];
};

export type SkillGroup = {
    id: string;
    index: string;
    title: L;
    blurb: L;
    /** Lista plana de tecnologías. Se ignora cuando el grupo define `subgroups`. */
    items?: string[];
    /** Desglose etiquetado; se dibuja en lugar de `items`. */
    subgroups?: SkillSubgroup[];
    /** Se renderiza como banda de ancho completo sobre el resto de la cuadrícula. */
    featured?: boolean;
};

export type ExperienceEntry = {
    id: string;
    role: L;
    company: string;
    period: L;
    summary: L;
    highlights: LList;
    stack: string[];
};

export type ProjectEntry = {
    id: string;
    index: string;
    name: string;
    tagline: L;
    description: L;
    stack: string[];
    year: string;
    /** Deja `null` mientras no tengas el enlace. */
    repo: string | null;
    demo: string | null;
};

export type EducationEntry = {
    id: string;
    degree: L;
    school: string;
    period: L;
    detail: L;
};

/* ------------------------------------------------------------------ *
 *  Navegación
 * ------------------------------------------------------------------ */
export const navItems: NavItem[] = [
    {id: "sobre-mi", label: {es: "Sobre mí", en: "About"}},
    {id: "habilidades", label: {es: "Habilidades", en: "Skills"}},
    {id: "experiencia", label: {es: "Experiencia", en: "Experience"}},
    {id: "proyectos", label: {es: "Proyectos", en: "Projects"}},
    {id: "formacion", label: {es: "Formación", en: "Education"}},
    {id: "contacto", label: {es: "Contacto", en: "Contact"}},
];

/* ------------------------------------------------------------------ *
 *  Hero
 * ------------------------------------------------------------------ */
export const hero = {
    role: {es: "Desarrollador de Software", en: "Software Developer"} satisfies L,
    roleAlt: {es: "Desarrollador Full-Stack", en: "Full-Stack Developer"} satisfies L,
    headline: {
        es: "Desarrollo software a medida, sólido y mantenible, listo para producción.",
        en: "I build custom software — solid, maintainable, and ready for production.",
    } satisfies L,
    tagline: {
        es: "Trabajo con clientes y equipos para acotar bien el alcance antes de escribir código, y cuido la claridad y el mantenimiento tanto como el resultado. Comunicación directa, entregas por etapas y cada decisión técnica explicada.",
        en: "I work with clients and teams to scope things properly before writing code, and I care about clarity and maintainability as much as about the outcome. Direct communication, staged delivery, and every technical decision explained.",
    } satisfies L,
    availability: {
        es: "Abierto a propuestas",
        en: "Open to opportunities",
    } satisfies L,
    ctaPrimary: {es: "Hablemos", en: "Let's talk"} satisfies L,
    ctaSecondary: {es: "Ver proyectos", en: "See projects"} satisfies L,
    scroll: {es: "Desliza", en: "Scroll"} satisfies L,
};

/* ------------------------------------------------------------------ *
 *  Cinta de tecnologías (marquee)
 * ------------------------------------------------------------------ */
export const tickerItems: string[] = [
    "TypeScript",
    "React",
    "Python",
    "Django",
    "Java",
    "Spring Boot",
    "Kotlin",
    "Android",
    "NestJS",
    "Express",
    "PostgreSQL",
    "MySQL",
    "Tailwind CSS",
    "REST APIs",
    "Git",
];

/* ------------------------------------------------------------------ *
 *  Sobre mí
 * ------------------------------------------------------------------ */
export const about = {
    eyebrow: {es: "Sobre mí", en: "About me"} satisfies L,
    title: {
        es: "Convierto ideas en software que funciona.",
        en: "I turn ideas into software that works.",
    } satisfies L,
    paragraphs: {
        es: [
            "Soy Samuel Salazar, Desarrollador de Software graduado de Ingeniería Informática en la Universidad de Holguín «Oscar Lucero Moya». Como desarrollador full-stack abarco el ciclo completo de un proyecto: entender el problema, modelar los datos, construir la solución y dejarla desplegada y funcionando, sea cual sea su tipo.",
            "Tengo experiencia con una amplia variedad de tecnologías y me desenvuelvo con la misma soltura en cualquier parte del stack: elijo la herramienta que mejor encaja en cada caso y la sostengo de principio a fin.",
            "Mi trabajo es materializar lo que imaginas: convertir tu idea en un producto real, funcional y listo para crecer. Cuéntame tu proyecto —o tu sueño— y lo llevo del papel a la pantalla.",
        ],
        en: [
            "I'm Samuel Salazar, a Software Developer with a degree in Computer Engineering from Universidad de Holguín «Oscar Lucero Moya». As a full-stack developer I cover a project's whole lifecycle: understanding the problem, modelling the data, building the solution, and shipping it running — whatever kind of project it is.",
            "I have experience with a wide range of technologies and I'm equally comfortable anywhere in the stack: I pick the tool that fits each case best and I own it from start to finish.",
            "My job is to materialise what you imagine: turning your idea into a real, working product that is ready to grow. Tell me about your project — or your dream — and I'll take it from paper to screen.",
        ],
    } satisfies LList,
    quote: {
        es: "La mejor manera de predecir el futuro es inventarlo.",
        en: "The best way to predict the future is to invent it.",
    } satisfies L,
    quoteAuthor: {
        name: "Alan Kay",
        role: {
            es: "Científico de la computación · 1971",
            en: "Computer scientist · 1971",
        } satisfies L,
    },
    stats: [
        {
            value: "Full-Stack",
            label: {es: "Web · Backend · Móvil", en: "Web · Backend · Mobile"} satisfies L,
        },
        {
            value: "B1",
            label: {
                es: "Inglés certificado por la universidad",
                en: "English certified by the university",
            } satisfies L,
        },
        {
            value: "Ing.",
            label: {
                es: "Ingeniería Informática, UHo «Oscar Lucero Moya»",
                en: "Computer Engineering, UHo «Oscar Lucero Moya»",
            } satisfies L,
        },
    ],
};

/* ------------------------------------------------------------------ *
 *  Habilidades
 *  TODO: borra las tecnologías que no uses y añade las que falten.
 * ------------------------------------------------------------------ */
export const skills = {
    eyebrow: {es: "Habilidades", en: "Skills"} satisfies L,
    title: {es: "Stack técnico", en: "Technical stack"} satisfies L,
    description: {
        es: "Lenguajes, frameworks y herramientas organizados por área de trabajo.",
        en: "Languages, frameworks and tools organized by area of work.",
    } satisfies L,
    groups: [
        {
            id: "lenguajes",
            index: "01",
            title: {es: "Lenguajes y frameworks", en: "Languages & frameworks"},
            blurb: {
                es: "Tecnologías principales para desarrollar aplicaciones web, backend y móviles.",
                en: "Core technologies for building web, backend and mobile applications.",
            },
            featured: true,
            subgroups: [
                {
                    label: {es: "Lenguajes", en: "Languages"},
                    items: ["TypeScript", "JavaScript", "Python", "Java", "Kotlin", "SQL"],
                },
                {
                    label: {es: "Frameworks y librerías", en: "Frameworks & libraries"},
                    items: ["React", "NestJS", "Express", "Django", "Django REST Framework", "Spring Boot", "Jetpack Compose"],
                },
            ],
        },
        {
            id: "frontend",
            index: "02",
            title: {es: "Frontend", en: "Frontend"},
            blurb: {
                es: "Interfaces modernas, adaptables y accesibles.",
                en: "Modern, responsive and accessible interfaces.",
            },
            items: ["React", "HTML5", "CSS3", "Tailwind CSS", "MUI", "Vite", "Diseño responsive", "Accesibilidad web"],
        },
        {
            id: "backend",
            index: "03",
            title: {es: "Backend y APIs", en: "Backend & APIs"},
            blurb: {
                es: "Servicios, integración de sistemas y lógica de negocio.",
                en: "Services, system integration and business logic.",
            },
            items: ["APIs REST", "Autenticación y JWT", "Django", "NestJS", "Express", "ORMs", "Arquitectura en capas"],
        },
        {
            id: "datos",
            index: "04",
            title: {es: "Datos", en: "Data"},
            blurb: {
                es: "Diseño y gestión de bases de datos relacionales.",
                en: "Design and management of relational databases.",
            },
            items: ["PostgreSQL", "MySQL", "SQLite", "Modelado relacional", "Optimización de consultas", "Migraciones"],
        },
        {
            id: "movil",
            index: "05",
            title: {es: "Desarrollo móvil", en: "Mobile development"},
            blurb: {
                es: "Aplicaciones Android nativas con Kotlin.",
                en: "Native Android applications with Kotlin.",
            },
            items: ["Android SDK", "Jetpack Compose", "MVVM", "Retrofit", "Room", "Material Design"],
        },
        {
            id: "herramientas",
            index: "06",
            title: {es: "Herramientas y entrega", en: "Tooling & delivery"},
            blurb: {
                es: "Herramientas para control de versiones, desarrollo y despliegue.",
                en: "Tools for version control, development and deployment.",
            },
            items: ["Git", "GitHub", "Linux", "Docker", "Bun", "Postman", "Vercel"],
        },
    ] satisfies SkillGroup[],
};

/* ------------------------------------------------------------------ *
 *  Experiencia
 *  TODO: sustituye estas entradas por tu experiencia real.
 *        Estructura: role | company | period | summary | highlights | stack
 * ------------------------------------------------------------------ */
export const experience = {
    eyebrow: {es: "Experiencia", en: "Experience"} satisfies L,
    title: {es: "Experiencia profesional", en: "Professional experience"} satisfies L,
    description: {
        es: "Experiencia en empresas de tecnología y proyecto de tesis de grado.",
        en: "Experience across technology companies and a degree thesis project.",
    } satisfies L,
    entries: [
        {
            id: "exp-thesis",
            role: {es: "Tesis de grado · Ingeniería Informática", en: "Degree thesis · Computer Engineering"},
            company: "Etecsa",
            period: {es: "2025 — 2026", en: "2025 — 2026"},
            summary: {
                es: "MODELO COMPUTACIONAL BASADO EN REDES NEURONALES PARA LA PREDICCIÓN DEL RENDIMIENTO DE LAZOS ADSL2 Y ADSL2+ EN LA RED DE ETECSA.",
                en: "COMPUTATIONAL MODEL BASED ON NEURAL NETWORKS FOR PREDICTING THE PERFORMANCE OF ADSL2 AND ADSL2+ LOOPS IN THE ETECSA NETWORK.",
            },
            highlights: {es: [], en: []},
            stack: [],
        },
        {
            id: "exp-ubuzalwane",
            role: {es: "Desarrollador de software", en: "Software Developer"},
            company: "UBUZALWANE",
            period: {es: "2023 — Actualidad", en: "2023 — Present"},
            summary: {
                es: "Desarrollo de diversos proyectos para la empresa, incluyendo plataformas web de gestión y un portal de empleo.",
                en: "Developing a range of projects for the company, including web management platforms and a job portal.",
            },
            highlights: {
                es: ["Aplicación web con Django, React, PostgreSQL y scrapers automatizados.", "Portal de empleos con React, NestJS y PostgreSQL, preparado para despliegue con Docker."],
                en: ["Web application built with Django, React, PostgreSQL and automated scrapers.", "Jobs portal built with React, NestJS and PostgreSQL, prepared for Docker deployment."],
            },
            stack: ["Django", "React", "TypeScript", "NestJS", "PostgreSQL", "Selenium", "Docker"],
        },
        {
            id: "exp-insolitapps",
            role: {es: "Desarrollador de software", en: "Software Developer"},
            company: "InsolitApps",
            period: {es: "2026", en: "2026"},
            summary: {
                es: "Experiencia profesional en InsolitApps.",
                en: "Professional experience at InsolitApps.",
            },
            highlights: {es: [], en: []},
            stack: [],
        },
        {
            id: "exp-sifizsoft",
            role: {es: "Desarrollador de software", en: "Software Developer"},
            company: "SifizSoft S.A",
            period: {es: "2024", en: "2024"},
            summary: {
                es: "Experiencia profesional en SifizSoft S.A.",
                en: "Professional experience at SifizSoft S.A.",
            },
            highlights: {es: [], en: []},
            stack: [],
        },
        {
            id: "exp-etecsa-2021",
            role: {es: "Experiencia profesional", en: "Professional experience"},
            company: "Etecsa",
            period: {es: "2021", en: "2021"},
            summary: {
                es: "Experiencia en Etecsa.",
                en: "Experience at Etecsa.",
            },
            highlights: {es: [], en: []},
            stack: [],
        },
    ] satisfies ExperienceEntry[],
};

/* ------------------------------------------------------------------ *
 *  Proyectos
 *  TODO: sustituye por tus proyectos reales y añade los enlaces.
 * ------------------------------------------------------------------ */
export const projects = {
    eyebrow: {es: "Proyectos", en: "Projects"} satisfies L,
    title: {es: "Proyectos destacados", en: "Selected projects"} satisfies L,
    description: {
        es: "Una selección de proyectos públicos que muestra distintas áreas de desarrollo.",
        en: "A selection of public projects across different areas of software development.",
    } satisfies L,
    viewRepo: {es: "Ver código", en: "View code"} satisfies L,
    viewDemo: {es: "Ver demo", en: "View demo"} satisfies L,
    repoPending: {es: "Repositorio próximamente", en: "Repository coming soon"} satisfies L,
    entries: [
        {
            id: "proj-obey",
            index: "01",
            name: "Obey",
            tagline: {
                es: "CLI de IA que convierte lenguaje natural en comandos de terminal.",
                en: "AI CLI that turns natural language into terminal commands.",
            },
            description: {
                es: "Asistente de terminal desarrollado principalmente con TypeScript y JavaScript.",
                en: "Terminal assistant developed primarily with TypeScript and JavaScript.",
            },
            stack: ["TypeScript", "JavaScript", "Node.js"],
            year: "2026",
            repo: "https://github.com/StinsonSamuel02/Obey",
            demo: null,
        },
        {
            id: "proj-yulishop",
            index: "02",
            name: "YuliShop",
            tagline: {
                es: "Tienda en línea desarrollada con TypeScript y desplegada en Vercel.",
                en: "Online shop built with TypeScript and deployed on Vercel.",
            },
            description: {
                es: "Aplicación web de comercio electrónico con demo pública.",
                en: "E-commerce web application with a public demo.",
            },
            stack: ["TypeScript", "JavaScript", "HTML", "CSS"],
            year: "2026",
            repo: "https://github.com/StinsonSamuel02/YuliShop",
            demo: "https://yulishop.vercel.app",
        },
        {
            id: "proj-cv-builder",
            index: "03",
            name: "CV Builder",
            tagline: {
                es: "Crea y personaliza tu currículum con vista previa en tiempo real.",
                en: "Build and customize your resume with a live preview.",
            },
            description: {
                es: "Aplicación bilingüe para editar currículums, elegir entre cinco diseños y guardarlos como PDF. Guarda los borradores localmente en el navegador.",
                en: "Bilingual app for editing resumes, choosing from five designs and saving them as PDFs. Drafts stay locally in the browser.",
            },
            stack: ["React", "Vite", "Bun", "Tailwind CSS"],
            year: "2026",
            repo: "https://github.com/StinsonSamuel02/CV-Builder",
            demo: "https://cv-builder-eight-puce.vercel.app",
        },
        {
            id: "proj-portfolio",
            index: "04",
            name: "SamuelStinson",
            tagline: {
                es: "Portfolio personal bilingüe, construido con TypeScript y desplegado en Vercel.",
                en: "Bilingual personal portfolio, built with TypeScript and deployed on Vercel.",
            },
            description: {
                es: "Sitio personal con proyectos, experiencia y tecnologías. Demo pública disponible.",
                en: "Personal site featuring projects, experience and technologies. Public demo available.",
            },
            stack: ["TypeScript", "React", "Vite", "Tailwind CSS"],
            year: "2026",
            repo: "https://github.com/StinsonSamuel02/SamuelStinson",
            demo: "https://samuel-stinson.vercel.app",
        },
    ] satisfies ProjectEntry[],
};

/* ------------------------------------------------------------------ *
 *  Formación, idiomas y certificaciones
 * ------------------------------------------------------------------ */
export const education = {
    eyebrow: {es: "Formación", en: "Education"} satisfies L,
    title: {es: "Estudios y credenciales", en: "Studies and credentials"} satisfies L,
    description: {
        es: "Formación académica, idiomas y certificaciones.",
        en: "Academic background, languages and certifications.",
    } satisfies L,
    entries: [
        {
            id: "degree",
            degree: {es: "Ingeniería Informática", en: "Computer Engineering"},
            school: "Universidad de Holguín «Oscar Lucero Moya»",
            // TODO: añade tus años reales, p. ej. "2019 — 2024".
            period: {es: "20XX — 20XX", en: "20XX — 20XX"},
            detail: {
                es: "Formación en algoritmia, estructuras de datos, ingeniería de software, bases de datos, redes e inteligencia artificial. Holguín, Cuba.",
                en: "Training in algorithms, data structures, software engineering, databases, networking and artificial intelligence. Holguín, Cuba.",
            },
        },
    ] satisfies EducationEntry[],
    languagesTitle: {es: "Idiomas", en: "Languages"} satisfies L,
    languages: [
        {
            name: {es: "Español", en: "Spanish"} satisfies L,
            level: {es: "Nativo", en: "Native"} satisfies L,
            value: 100,
        },
        {
            name: {es: "Inglés", en: "English"} satisfies L,
            level: {
                es: "B1 · Certificado por la universidad",
                en: "B1 · Certified by the university",
            } satisfies L,
            value: 60,
        },
    ],
    // TODO: añade tus certificaciones cuando las tengas.
    certificationsTitle: {es: "Certificaciones", en: "Certifications"} satisfies L,
    certifications: [
        {
            id: "cert-english",
            name: {
                es: "Inglés B1 — Certificación universitaria",
                en: "English B1 — University certification",
            } satisfies L,
            issuer: {
                es: "Universidad de Holguín «Oscar Lucero Moya»",
                en: "Universidad de Holguín «Oscar Lucero Moya»",
            } satisfies L,
        },
    ],
};

/* ------------------------------------------------------------------ *
 *  Contacto
 * ------------------------------------------------------------------ */
export const contact = {
    eyebrow: {es: "Contacto", en: "Contact"} satisfies L,
    title: {es: "¿Trabajamos juntos?", en: "Shall we work together?"} satisfies L,
    description: {
        es: "Estoy abierto a propuestas laborales, proyectos freelance y colaboraciones. Escríbeme y te respondo lo antes posible.",
        en: "I'm open to job offers, freelance projects and collaborations. Drop me a line and I'll get back to you as soon as I can.",
    } satisfies L,
    copyEmail: {es: "Copiar correo", en: "Copy email"} satisfies L,
    copied: {es: "¡Copiado!", en: "Copied!"} satisfies L,
    cta: {es: "Enviar un correo", en: "Send an email"} satisfies L,
    downloadCv: {es: "Descargar CV", en: "Download CV"} satisfies L,
    elseWhere: {es: "También por aquí", en: "Also around here"} satisfies L,
};

/* ------------------------------------------------------------------ *
 *  Interfaz
 * ------------------------------------------------------------------ */
export const ui = {
    skipToContent: {es: "Saltar al contenido", en: "Skip to content"},
    menu: {es: "Menú", en: "Menu"},
    close: {es: "Cerrar menú", en: "Close menu"},
    open: {es: "Abrir menú", en: "Open menu"},
    language: {es: "Idioma", en: "Language"},
    switchTo: {es: "Cambiar a inglés", en: "Switch to Spanish"},
    theme: {es: "Tema", en: "Theme"},
    backToTop: {es: "Volver arriba", en: "Back to top"},
    builtWith: {
        es: "Construido con React, TypeScript y Tailwind CSS",
        en: "Built with React, TypeScript and Tailwind CSS",
    },
    rights: {es: "Todos los derechos reservados", en: "All rights reserved"},
    sections: {es: "Secciones", en: "Sections"},
    contactHeading: {es: "Escríbeme", en: "Get in touch"},
} satisfies Record<string, L>;

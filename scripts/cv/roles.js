/**
 * roles.js
 * ------------------------------------------------------------------
 * Content of the CVs per role (npm run cv:roles).
 * Every text is a pair [English, Spanish]. Dates, contact and languages
 * come from src/data.js, and every skill must exist there (or in
 * EXTRA_SKILLS): resolveRole throws otherwise.
 * ------------------------------------------------------------------
 */
const WEBSITE = "https://christopher.it.com"

/** Skills backed by the projects or the experience, but without a card in technicalSkills. */
const EXTRA_SKILLS = {
    "Django REST Framework": 0,
    "Tailwind CSS": 0,
    "Swagger/OpenAPI": 0,
    Linux: 0,
    cron: 0,
    Vite: 0,
    Elementor: 0,
    Tkinter: 0,
    LoRA: 0,
    Vitest: 0,
    GSAP: 0,
    SQL: 0,
    Scrum: 0,
    "REST APIs": ["REST APIs", "APIs REST"],
    "Stored procedures": ["Stored procedures", "Procedimientos almacenados"],
    "Query optimization": ["Query optimization", "Optimización de consultas"],
    ETL: 0,
    "Web scraping": 0,
    OCR: 0,
    "Fine-tuning": 0,
    "Text classification": ["Text classification", "Clasificación de texto"],
    "Text summarization": ["Text summarization", "Resumen automático de texto"],
    "Exploratory data analysis": ["Exploratory data analysis", "Análisis exploratorio de datos"],
    "Responsive design": ["Responsive design", "Diseño responsive"]
}

/* ---------------------------- Shared text ---------------------------- */

const EDUCATION = {
    title: ["Technologist in Software Analysis and Development", "Tecnología en Análisis y Desarrollo de Software"],
    institution: ["National Learning Service (SENA)", "Servicio Nacional de Aprendizaje (SENA)"]
}

const CERTS = {
    bigdata: {
        name: [
            "Massive Data Systematization Using Analytical Methods and Technological Tools (Intermediate Level)",
            "Sistematización de Datos Masivos con Métodos Analíticos y Herramientas Tecnológicas (Nivel Intermedio)"
        ],
        issuer: ["IBM & SENA", "IBM y SENA"],
        year: "2025"
    },
    scrum: {
        name: [
            "Application of the Scrum Framework for Software Development Projects",
            "Aplicación del Marco de Trabajo Scrum en Proyectos de Desarrollo de Software"
        ],
        issuer: "SENA",
        year: "2025"
    },
    dba: { name: ["Relational Database Administrator", "Administrador de Bases de Datos Relacionales"], issuer: "Fundación C.S.", year: "2024" },
    eda: { name: ["Exploratory Data Analysis with Python", "Análisis Exploratorio de Datos con Python"], issuer: "SENA", year: "2024" },
    mysql: { name: ["Database Construction with MySQL", "Construcción de Bases de Datos con MySQL"], issuer: "SENA", year: "2024" }
}

const LANGUAGES = {
    "Spanish": ["Spanish", "Español"],
    "English": ["English", "Inglés"],
    "German": ["German", "Alemán"],
    "Native": ["Native", "Nativo"],
    "Upper Intermediate (B2)": ["Upper Intermediate (B2)", "Intermedio alto (B2)"],
    "Basic (A1)": ["Basic (A1)", "Básico (A1)"]
}

const WON = [
    "Winner of a national Artificial Intelligence competition judged by IBM (2025), with the highest score in the category.",
    "Ganador en una competencia nacional de Inteligencia Artificial con IBM como jurado (2025), con el puntaje más alto de la categoría."
]
const REAL_TESTS = [
    "Recognized as the only participant to validate the solution through real-world system testing during the competition.",
    "Reconocimiento por presentar la única solución validada con pruebas de sistema en condiciones reales durante la competencia."
]

/** Experience bullets reused by several roles. */
const B = {
    crm: [
        "Optimized the legacy CRM's database queries (60K+ records) with LIMIT/OFFSET pagination and stored procedures, cutting response time by 98.75% (from 40 s to 0.5 s).",
        "Optimicé las consultas del CRM heredado (más de 60.000 registros) con paginación LIMIT/OFFSET y procedimientos almacenados, reduciendo el tiempo de respuesta en un 98,75% (de 40 s a 0,5 s)."
    ],
    crmUi: [
        "Cut the legacy CRM's data loading time by 98.75% (from 40 s to 0.5 s on 60K+ records) through pagination and stored procedures.",
        "Reduje el tiempo de carga de datos del CRM heredado en un 98,75% (de 40 s a 0,5 s con más de 60.000 registros) mediante paginación y procedimientos almacenados."
    ],
    ocr: [
        "Built OCR Extractor, a tool that extracts text from PDFs and images and loads it into the database.",
        "Construí OCR Extractor, una herramienta que extrae texto de PDFs e imágenes y lo carga en la base de datos."
    ],
    bot: [
        "Developed a service and printer status reporting bot with network scanning, using Python, Playwright, Tkinter (GUI), Nmap, and Wireshark.",
        "Desarrollé un bot de reporte de estado de servicios e impresoras con escaneo de red, usando Python, Playwright, Tkinter (interfaz), Nmap y Wireshark."
    ],
    scrap: [
        "Built OnScrapping, a Python and Playwright bot that simulates a webhook to track client filing status on a legacy Flash 11.5 platform.",
        "Construí OnScrapping, un bot en Python y Playwright que simula un webhook para consultar el estado de radicación de clientes en una plataforma heredada en Flash 11.5."
    ],
    crc: [
        "Created CheckCRC, a Python and JavaScript application that validates in seconds whether a phone number may be contacted by message, call, or app under CRC rules.",
        "Creé CheckCRC, una aplicación en Python y JavaScript que valida en segundos si un número telefónico puede contactarse por mensaje, llamada o aplicación según las reglas de la CRC."
    ],
    wordpress: [
        "Managed the company's WordPress and Elementor landing page: responsive adjustments, conversion-focused sections, and security measures after an impersonation attempt.",
        "Gestioné la landing page de la empresa en WordPress y Elementor: ajustes responsive, secciones orientadas a conversión y medidas de seguridad tras un intento de suplantación."
    ],
    security: [
        "Implemented security measures on the company's WordPress site after an impersonation attempt.",
        "Implementé medidas de seguridad en el sitio WordPress de la empresa tras un intento de suplantación."
    ],
    dashboards: [
        "Developed financial dashboards and mass reporting tools in a collaborative team, turning operational data into information ready for decisions.",
        "Desarrollé dashboards financieros y herramientas de reportería masiva en un equipo colaborativo, convirtiendo datos operativos en información lista para decidir."
    ],
    invFull: [
        "Developed Expertos Inventario, an internal inventory and purchasing platform (Django REST Framework, React, PostgreSQL) with JWT authentication, roles and permissions, a real-time KPI dashboard, and low-stock alerts.",
        "Desarrollé Expertos Inventario, plataforma interna de inventario y compras (Django REST Framework, React, PostgreSQL) con autenticación JWT, roles y permisos, dashboard de KPIs en tiempo real y alertas de stock bajo."
    ],
    invData: [
        "Built the real-time KPI dashboard of the inventory platform: inventory value, stock levels, trends, and low-stock alerts that support purchasing decisions.",
        "Construí el dashboard de KPIs en tiempo real de la plataforma de inventario: valor del inventario, niveles de stock, tendencias y alertas de stock bajo para apoyar las decisiones de compra."
    ],
    senaDb: [
        "Managed databases and optimized queries for Excel-based data consolidation and analysis.",
        "Administré bases de datos y optimicé consultas para la consolidación y el análisis de datos en Excel."
    ],
    senaForms: ["Automated administrative forms and internal processes.", "Automaticé formularios administrativos y procesos internos."],
    senaReports: [
        "Designed reports and visual materials for institutional presentations.",
        "Diseñé reportes y material visual para presentaciones institucionales."
    ],
    senaDash: [
        "Created dashboard components for administrative tasks.",
        "Creé componentes de dashboards para tareas administrativas."
    ]
}

const HF = "https://huggingface.co/SenaSoft"
const P = {
    sentiment: {
        name: "CHDV Sentiment Analysis",
        url: `${HF}/chdv-sentiment-analysis`,
        detail: [
            "Sentiment classification model fine-tuned with Transformers and LoRA (PyTorch); returns class and confidence. Part of the model set that won the national competition.",
            "Modelo de clasificación de sentimientos ajustado con Transformers y LoRA (PyTorch); entrega clase y nivel de confianza. Parte del conjunto de modelos que ganó la competencia nacional."
        ]
    },
    summarization: {
        name: "CHDV Summarization",
        url: `${HF}/chdv-summarization`,
        detail: ["Automated text summarization model published on Hugging Face.", "Modelo de resumen automático de texto publicado en Hugging Face."]
    },
    portfolio: {
        name: ["Personal Portfolio", "Portafolio Personal"],
        url: WEBSITE,
        detail: [
            "Built from scratch with React, Tailwind CSS, Vite, and GSAP: dark mode, animations that respect reduced-motion settings, SEO metadata, and Storybook components.",
            "Creado desde cero con React, Tailwind CSS, Vite y GSAP: modo oscuro, animaciones que respetan la preferencia de movimiento reducido, metadatos SEO y componentes en Storybook."
        ]
    },
    inventory: {
        name: "Expertos Inventario",
        private: true,
        detail: [
            "Single dashboard for catalog, categories, suppliers, and purchase orders, from the low-stock alert to the completed order.",
            "Panel único para catálogo, categorías, proveedores y órdenes de compra, desde la alerta de stock bajo hasta la orden completada."
        ]
    },
    taskman: {
        name: "TaskMan Bot",
        private: true,
        detail: [
            "WAN monitoring bot (Python, Playwright, Bash, cron, Docker): scheduled service reports, device inventory (ports, MAC, IP, latency), and early printer incident detection.",
            "Bot de monitoreo WAN (Python, Playwright, Bash, cron, Docker): reportes programados de servicios, inventario de dispositivos (puertos, MAC, IP, latencia) y detección temprana de fallas en impresoras."
        ]
    },
    crc: {
        name: "CheckCRC",
        detail: [
            "Interface for one-off and batch checks of phone numbers, with results by contact channel (HTML5, CSS3, JavaScript, Python).",
            "Interfaz para consultas individuales y por lote de números telefónicos, con resultados por canal de contacto (HTML5, CSS3, JavaScript, Python)."
        ]
    },
    wissen: {
        name: "Wissen",
        private: true,
        detail: ["Student behavior tracking system.", "Sistema de seguimiento del comportamiento estudiantil."]
    }
}

const G = {
    languages: ["Languages", "Lenguajes"],
    databases: ["Databases", "Bases de datos"],
    tools: ["Tools", "Herramientas"],
    testing: ["Testing", "Pruebas"],
    analysis: ["Data Analysis", "Análisis de datos"],
    viz: ["Visualization and BI", "Visualización y BI"],
    automation: ["Automation", "Automatización"]
}

/* ------------------------------- Roles ------------------------------- */
/* skills: [group title, names]. job / sena: experience bullets.          */

export const roles = {
    frontend: {
        folder: "Frontend",
        headline: "Frontend Developer | React, JavaScript, TypeScript",
        summary: [
            "Frontend Developer with more than two years of experience building web applications, dashboards, and internal tools with React, JavaScript, and Tailwind CSS. Experienced in turning operational data into clear interfaces, documenting components in Storybook, and consuming REST APIs, with the backend knowledge to work smoothly across the whole product.",
            "Frontend Developer con más de dos años de experiencia construyendo aplicaciones web, dashboards y herramientas internas con React, JavaScript y Tailwind CSS. Experiencia convirtiendo datos operativos en interfaces claras, documentando componentes en Storybook y consumiendo APIs REST, con conocimientos de backend para trabajar con fluidez en todo el producto."
        ],
        skills: [
            [G.languages, ["JavaScript", "TypeScript", "HTML5", "CSS3"]],
            [["Frameworks and UI", "Frameworks y UI"], ["React", "Tailwind CSS", "Vite", "GSAP", "Chart.js", "Maizzle", "Responsive design"]],
            [G.testing, ["Storybook", "Vitest", "Playwright", "Postman"]],
            ["CMS", ["WordPress", "Elementor"]],
            [["Backend and Tools", "Backend y herramientas"], ["REST APIs", "JWT", "Python", "Django REST Framework", "Git", "GitHub", "Docker"]]
        ],
        job: [
            [
                "Developed the React interface of Expertos Inventario, an internal inventory and purchasing platform: real-time KPI dashboard with Chart.js, searchable catalog, product forms, and purchase order tracking.",
                "Desarrollé la interfaz en React de Expertos Inventario, plataforma interna de inventario y compras: dashboard de KPIs en tiempo real con Chart.js, catálogo con búsqueda, formularios de productos y seguimiento de órdenes de compra."
            ],
            [
                "Connected the interface to a Django REST Framework API with JWT authentication, roles, and permissions.",
                "Conecté la interfaz con una API en Django REST Framework con autenticación JWT, roles y permisos."
            ],
            B.wordpress,
            B.crc,
            B.crmUi
        ],
        sena: [B.senaDash, B.senaReports],
        projects: [P.portfolio, P.inventory, P.crc],
        achievements: [WON],
        certs: ["scrum", "mysql"]
    },

    backend: {
        folder: "Backend",
        headline: "Backend Developer | Python, Django REST Framework, SQL",
        summary: [
            "Backend Developer with more than two years of experience building REST APIs, process automations, and database solutions with Python and Django REST Framework. Proven results in performance: cut the queries of a legacy CRM from 40 s to 0.5 s. Also works with PostgreSQL, MySQL, MongoDB, PHP, and C#.",
            "Backend Developer con más de dos años de experiencia construyendo APIs REST, automatizaciones de procesos y soluciones de bases de datos con Python y Django REST Framework. Resultados comprobados en rendimiento: reducción de las consultas de un CRM heredado de 40 s a 0,5 s. También trabajo con PostgreSQL, MySQL, MongoDB, PHP y C#."
        ],
        skills: [
            [G.languages, ["Python", "PHP", "C#", "SQL", "JavaScript", "Bash"]],
            [["Frameworks and APIs", "Frameworks y APIs"], ["Django REST Framework", ".NET Framework", "REST APIs", "JWT", "Swagger/OpenAPI", "MongoEngine"]],
            [G.databases, ["PostgreSQL", "MySQL", "MongoDB", "Stored procedures", "Query optimization"]],
            [G.testing, ["PyTest", "Postman"]],
            [G.tools, ["Docker", "Linux", "Git", "GitHub", "n8n"]]
        ],
        job: [
            [
                "Developed the REST API of Expertos Inventario, an internal inventory and purchasing platform (Django REST Framework, PostgreSQL), with JWT authentication, roles and permissions, and supplier and purchase order management.",
                "Desarrollé la API REST de Expertos Inventario, plataforma interna de inventario y compras (Django REST Framework, PostgreSQL), con autenticación JWT, roles y permisos, y gestión de proveedores y órdenes de compra."
            ],
            B.crm,
            B.ocr,
            B.scrap,
            B.bot
        ],
        sena: [B.senaDb, B.senaForms],
        projects: [P.inventory, P.taskman, P.wissen],
        achievements: [WON],
        certs: ["dba", "mysql", "scrum"]
    },

    fullstack: {
        folder: "Full Stack",
        headline: "Full Stack Developer | Python, Django, React",
        summary: [
            "Full Stack Developer with more than two years of experience delivering complete web applications: databases, REST APIs with Django REST Framework, and React interfaces. Has developed 7+ internal tools covering inventory, OCR, monitoring, and automation, with measurable performance improvements on legacy systems.",
            "Full Stack Developer con más de dos años de experiencia entregando aplicaciones web completas: bases de datos, APIs REST con Django REST Framework e interfaces en React. He desarrollado 7+ herramientas internas de inventario, OCR, monitoreo y automatización, con mejoras de rendimiento medibles sobre sistemas heredados."
        ],
        skills: [
            ["Backend", ["Python", "Django REST Framework", "PHP", "C#", ".NET Framework", "JWT", "Swagger/OpenAPI"]],
            ["Frontend", ["JavaScript", "TypeScript", "React", "HTML5", "CSS3", "Tailwind CSS", "Chart.js", "WordPress"]],
            [G.databases, ["PostgreSQL", "MySQL", "MongoDB"]],
            [G.testing, ["PyTest", "Playwright", "Storybook", "Postman"]],
            [G.tools, ["Docker", "Linux", "Git", "GitHub", "Bash", "n8n"]]
        ],
        job: [B.invFull, B.crm, B.ocr, B.crc, B.bot, B.wordpress],
        sena: [B.senaDb, B.senaForms],
        projects: [P.inventory, P.portfolio, P.wissen],
        achievements: [WON],
        certs: ["scrum", "dba", "mysql"]
    },

    "data-science": {
        folder: "Data Science",
        headline: "Data Scientist | Python, Machine Learning, NLP",
        summary: [
            "Data Scientist and software developer with more than two years of experience in financial data analysis, process automation, and AI model training. Won a national Artificial Intelligence competition judged by IBM with text classification and summarization models. Able to take a solution from data exploration to a working application.",
            "Data Scientist con base en desarrollo de software y más de dos años de experiencia en análisis de datos financieros, automatización de procesos y entrenamiento de modelos de IA. Primer lugar en una competencia nacional de Inteligencia Artificial con IBM como jurado, con modelos de clasificación y resumen de texto. Capacidad para llevar una solución desde la exploración de datos hasta una aplicación funcional."
        ],
        skills: [
            ["Machine Learning", ["Scikit-Learn", "PyTorch", "Transformers", "LoRA", "MLFlow"]],
            [G.analysis, ["Python", "Pandas", "NumPy", "Exploratory data analysis", "Jupyter Notebook", "Google Colab"]],
            [G.viz, ["Matplotlib", "Seaborn", "Plotly", "Power BI", "Excel"]],
            [["Data and Databases", "Datos y bases de datos"], ["SQL", "ETL", "PostgreSQL", "MySQL", "MongoDB"]],
            [G.tools, ["Docker", "Git", "GitHub", "Django REST Framework"]]
        ],
        job: [B.dashboards, B.invData, B.ocr, B.crm, B.scrap],
        sena: [B.senaDb, B.senaReports],
        projects: [P.sentiment, P.summarization],
        achievements: [
            WON,
            [
                "Trained AI models for multivariate classification, emotion analysis, and automated text summarization.",
                "Entrené modelos de IA para clasificación multivariada, análisis de emociones y resumen automático de texto."
            ],
            REAL_TESTS
        ],
        certs: ["bigdata", "eda", "dba"]
    },

    "data-analysis": {
        folder: "Data Analysis",
        headline: ["Data Analyst | SQL, Python, Power BI, Excel", "Analista de Datos | SQL, Python, Power BI, Excel"],
        summary: [
            "Data Analyst with more than two years of experience in financial data analysis, dashboards, and reporting automation. Works with SQL, Python (Pandas), Excel, and Power BI to consolidate data, track KPIs, and present results clearly to the people who decide. A software development background makes it possible to automate the full reporting cycle.",
            "Analista de Datos con más de dos años de experiencia en análisis de datos financieros, dashboards y automatización de reportes. Manejo de SQL, Python (Pandas), Excel y Power BI para consolidar datos, hacer seguimiento de KPIs y presentar resultados claros a quienes toman las decisiones. Mi base en desarrollo de software me permite automatizar todo el ciclo de reportería."
        ],
        skills: [
            [G.analysis, ["Python", "Pandas", "NumPy", "Exploratory data analysis", "Jupyter Notebook", "Google Colab"]],
            [G.viz, ["Power BI", "Excel", "Plotly", "Matplotlib", "Seaborn", "Chart.js"]],
            [G.databases, ["SQL", "PostgreSQL", "MySQL", "MongoDB", "Stored procedures"]],
            [G.automation, ["ETL", "Web scraping", "OCR", "n8n", "Playwright"]],
            [G.tools, ["Git", "GitHub", "Draw.io"]]
        ],
        job: [B.dashboards, B.invData, B.crm, B.ocr, B.scrap],
        sena: [B.senaDb, B.senaForms, B.senaReports],
        projects: [P.inventory, P.sentiment],
        achievements: [WON],
        certs: ["bigdata", "eda", "dba", "mysql"]
    },

    "data-engineering": {
        folder: "Data Engineering",
        headline: "Data Engineer | Python, SQL, ETL",
        summary: [
            "Software developer focused on data, with more than two years of experience in ETL processes, data extraction, and database optimization with Python and SQL. Has built tools that collect data from documents, web platforms, and networks and make it available for analysis, and cut the queries of a legacy CRM from 40 s to 0.5 s.",
            "Perfil de desarrollo de software enfocado en datos, con más de dos años de experiencia en procesos ETL, extracción de datos y optimización de bases de datos con Python y SQL. He construido herramientas que recolectan datos de documentos, plataformas web y redes y los dejan disponibles para análisis, y reduje las consultas de un CRM heredado de 40 s a 0,5 s."
        ],
        skills: [
            [["Data Processing", "Procesamiento de datos"], ["Python", "SQL", "Pandas", "NumPy", "ETL", "OCR", "Web scraping"]],
            [G.databases, ["PostgreSQL", "MySQL", "MongoDB", "MongoEngine", "Stored procedures", "Query optimization"]],
            [["Automation and APIs", "Automatización y APIs"], ["n8n", "cron", "Bash", "Playwright", "Django REST Framework", "REST APIs"]],
            [["Analysis and BI", "Análisis y BI"], ["Jupyter Notebook", "Power BI", "Excel", "Plotly"]],
            [G.tools, ["Docker", "Linux", "Git", "GitHub"]]
        ],
        job: [
            B.ocr,
            B.crm,
            B.scrap,
            [
                "Developed the data layer and API of an internal inventory platform (PostgreSQL, Django REST Framework) that feeds a real-time KPI dashboard.",
                "Desarrollé la capa de datos y la API de una plataforma interna de inventario (PostgreSQL, Django REST Framework) que alimenta un dashboard de KPIs en tiempo real."
            ],
            B.dashboards
        ],
        sena: [B.senaDb, B.senaForms],
        projects: [P.taskman, P.sentiment],
        achievements: [WON],
        certs: ["bigdata", "dba", "mysql", "eda"]
    },

    "machine-learning": {
        folder: "Machine Learning & AI",
        headline: "Machine Learning Engineer | NLP, PyTorch, Transformers",
        summary: [
            "Machine Learning developer specialized in natural language processing, winner of a national Artificial Intelligence competition judged by IBM. Experienced in fine-tuning language models with Transformers and LoRA, publishing them on Hugging Face, and validating them in real conditions, with more than two years of software development experience to integrate them into applications.",
            "Perfil de Machine Learning enfocado en procesamiento de lenguaje natural, con primer lugar en una competencia nacional de Inteligencia Artificial con IBM como jurado. Experiencia en ajuste fino de modelos de lenguaje con Transformers y LoRA, su publicación en Hugging Face y su validación en condiciones reales, además de más de dos años desarrollando software para integrarlos en aplicaciones."
        ],
        skills: [
            ["Machine Learning", ["PyTorch", "Transformers", "LoRA", "Scikit-Learn", "MLFlow"]],
            ["NLP", ["Fine-tuning", "Text classification", "Text summarization"]],
            [["Data", "Datos"], ["Python", "Pandas", "NumPy", "SQL", "PostgreSQL", "MongoDB", "Plotly", "Seaborn"]],
            [["Environments", "Entornos"], ["Jupyter Notebook", "Google Colab", "Docker", "Linux"]],
            [["Integration", "Integración"], ["Django REST Framework", "REST APIs", "Swagger/OpenAPI", "PyTest", "Git", "GitHub"]]
        ],
        job: [
            B.ocr,
            [
                "Developed REST APIs with Django REST Framework and PostgreSQL for an internal inventory platform, with JWT authentication, roles, and permissions.",
                "Desarrollé APIs REST con Django REST Framework y PostgreSQL para una plataforma interna de inventario, con autenticación JWT, roles y permisos."
            ],
            B.crm,
            B.scrap,
            B.dashboards
        ],
        sena: [B.senaDb, B.senaForms],
        projects: [P.sentiment, P.summarization],
        achievements: [
            WON,
            REAL_TESTS
        ],
        certs: ["bigdata", "eda", "scrum"]
    },

    devops: {
        folder: "DevOps",
        headline: ["DevOps | Docker, Linux, Python Automation", "DevOps | Docker, Linux, Automatización con Python"],
        summary: [
            "Software developer oriented to DevOps, with more than two years of experience automating operations, monitoring services and networks, and working with containers. Hands-on with Docker, Linux, Bash, and Python to reduce manual work and detect incidents early, with a development background that helps bridge code and infrastructure.",
            "Perfil de desarrollo de software orientado a DevOps, con más de dos años de experiencia automatizando operaciones, monitoreando servicios y redes, y trabajando con contenedores. Uso práctico de Docker, Linux, Bash y Python para reducir el trabajo manual y detectar incidentes a tiempo, con una base de desarrollo que ayuda a conectar el código con la infraestructura."
        ],
        skills: [
            [["Containers and Systems", "Contenedores y sistemas"], ["Docker", "Linux", "Bash", "cron"]],
            [G.automation, ["Python", "Playwright", "n8n"]],
            [["Networking and Security", "Redes y seguridad"], ["Nmap", "Wireshark"]],
            [["Version Control", "Control de versiones"], ["Git", "GitHub"]],
            [G.databases, ["PostgreSQL", "MySQL", "MongoDB"]],
            [["Development and Testing", "Desarrollo y pruebas"], ["Django REST Framework", "REST APIs", "JavaScript", "PyTest", "Postman"]]
        ],
        job: [
            [
                "Developed a monitoring bot that reports the status of services and printers and scans the network, using Python, Playwright, Nmap, and Wireshark.",
                "Desarrollé un bot de monitoreo que reporta el estado de servicios e impresoras y escanea la red, usando Python, Playwright, Nmap y Wireshark."
            ],
            B.crm,
            B.security,
            [
                "Worked with Docker, Git, and GitHub in the development of an internal inventory platform (Django REST Framework, React, PostgreSQL).",
                "Trabajé con Docker, Git y GitHub en el desarrollo de una plataforma interna de inventario (Django REST Framework, React, PostgreSQL)."
            ],
            B.scrap,
            B.ocr
        ],
        sena: [B.senaForms, B.senaDb],
        projects: [
            P.taskman,
            {
                ...P.portfolio,
                detail: [
                    "React site published on GitHub Pages with a custom domain; build, CV generation, and deployment run from scripts, with automated tests in Vitest and Storybook.",
                    "Sitio en React publicado en GitHub Pages con dominio propio; compilación, generación del CV y despliegue mediante scripts, con pruebas automatizadas en Vitest y Storybook."
                ]
            }
        ],
        achievements: [WON],
        certs: ["scrum", "dba", "mysql"]
    },

    testing: {
        folder: "QA & Testing",
        headline: "QA Automation | Playwright, Selenium, PyTest",
        summary: [
            "Software developer focused on quality and test automation, with more than two years of experience building and testing web applications and APIs. Works with Playwright, Selenium, PyTest, Postman, and Storybook. Recognized in a national AI competition for presenting the only solution validated through real-world system testing.",
            "Perfil de desarrollo de software enfocado en calidad y automatización de pruebas, con más de dos años de experiencia construyendo y probando aplicaciones web y APIs. Manejo de Playwright, Selenium, PyTest, Postman y Storybook. Reconocimiento en una competencia nacional de IA por presentar la única solución validada con pruebas de sistema en condiciones reales."
        ],
        skills: [
            [["Test Automation", "Automatización de pruebas"], ["Playwright", "Selenium", "PyTest", "Vitest"]],
            [["APIs and Components", "APIs y componentes"], ["Postman", "Swagger/OpenAPI", "Storybook"]],
            [G.languages, ["Python", "JavaScript", "TypeScript", "SQL", "Bash"]],
            [G.databases, ["PostgreSQL", "MySQL", "MongoDB"]],
            [["Tools and Methods", "Herramientas y métodos"], ["Git", "GitHub", "Docker", "Linux", "Scrum"]]
        ],
        job: [
            [
                "Developed and tested Expertos Inventario, an internal inventory and purchasing platform, using PyTest for the backend, Postman for the API, and Storybook for interface components.",
                "Desarrollé y probé Expertos Inventario, plataforma interna de inventario y compras, usando PyTest para el backend, Postman para la API y Storybook para los componentes de interfaz."
            ],
            [
                "Automated browser flows with Python and Playwright on a legacy Flash 11.5 platform to track client filing status.",
                "Automaticé flujos de navegador con Python y Playwright sobre una plataforma heredada en Flash 11.5 para consultar el estado de radicación de clientes."
            ],
            [
                "Developed a bot that checks and reports the status of services and printers, helping to detect failures early (Python, Playwright, Nmap).",
                "Desarrollé un bot que verifica y reporta el estado de servicios e impresoras, ayudando a detectar fallas a tiempo (Python, Playwright, Nmap)."
            ],
            [
                "Diagnosed and fixed a performance bottleneck in the legacy CRM (60K+ records), cutting query time by 98.75% (from 40 s to 0.5 s).",
                "Diagnostiqué y corregí un cuello de botella de rendimiento en el CRM heredado (más de 60.000 registros), reduciendo el tiempo de consulta en un 98,75% (de 40 s a 0,5 s)."
            ],
            B.crc
        ],
        sena: [B.senaDb, B.senaForms],
        projects: [
            {
                ...P.portfolio,
                detail: [
                    "React site with unit tests in Vitest, interaction and accessibility tests in Storybook running on Playwright, and a custom HTML test report.",
                    "Sitio en React con pruebas unitarias en Vitest, pruebas de interacción y accesibilidad en Storybook ejecutadas con Playwright y un reporte HTML de pruebas propio."
                ]
            },
            P.taskman
        ],
        achievements: [REAL_TESTS, WON],
        certs: ["scrum", "dba", "mysql"]
    },

    automation: {
        folder: "Automation & RPA",
        headline: "Automation Developer | Python, Playwright, n8n",
        summary: [
            "Automation Developer with more than two years of experience replacing manual work with bots, scraping, OCR, and system integrations in Python. Has automated reporting, document reading, and status checks on platforms without an API, including legacy systems. Combines automation with backend development and databases.",
            "Automation Developer con más de dos años de experiencia reemplazando trabajo manual con bots, scraping, OCR e integraciones en Python. He automatizado reportes, lectura de documentos y consultas de estado en plataformas sin API, incluidos sistemas heredados. Combino la automatización con desarrollo backend y bases de datos."
        ],
        skills: [
            [G.automation, ["Python", "Playwright", "Selenium", "n8n", "Web scraping", "OCR", "Bash", "cron"]],
            [["Development", "Desarrollo"], ["Django REST Framework", "REST APIs", "C#", "PHP", "JavaScript", "Tkinter"]],
            [["Data", "Datos"], ["SQL", "PostgreSQL", "MySQL", "MongoDB", "Pandas", "Excel", "Power BI"]],
            [["Networking", "Redes"], ["Nmap", "Wireshark"]],
            [G.tools, ["Docker", "Linux", "Git", "GitHub", "Postman", "Draw.io"]]
        ],
        job: [B.scrap, B.ocr, B.bot, B.crc, B.dashboards, B.crm],
        sena: [B.senaForms, B.senaDb],
        projects: [P.taskman, P.inventory],
        achievements: [WON],
        certs: ["scrum", "bigdata", "dba"]
    },

    database: {
        folder: "Database Administration",
        headline: ["Database Administrator | PostgreSQL, MySQL, MongoDB", "Administración de Bases de Datos | PostgreSQL, MySQL, MongoDB"],
        summary: [
            "Database professional with a software development background and more than two years of experience optimizing queries, building stored procedures, and supporting business applications. Cut the queries of a legacy CRM with 60K+ records from 40 s to 0.5 s. Certified in relational database administration and MySQL.",
            "Perfil de bases de datos con formación en desarrollo de software y más de dos años de experiencia optimizando consultas, creando procedimientos almacenados y dando soporte a aplicaciones de negocio. Reduje las consultas de un CRM heredado con más de 60.000 registros de 40 s a 0,5 s. Certificación en administración de bases de datos relacionales y en MySQL."
        ],
        skills: [
            [G.databases, ["PostgreSQL", "MySQL", "MongoDB"]],
            ["SQL", ["Query optimization", "Stored procedures", "ETL"]],
            [["Development", "Desarrollo"], ["Python", "Django REST Framework", "MongoEngine", "PHP", "C#", ".NET Framework"]],
            [["Analysis and Reporting", "Análisis y reportes"], ["Pandas", "Excel", "Power BI"]],
            [G.tools, ["Docker", "Linux", "Bash", "Git", "GitHub", "Draw.io"]]
        ],
        job: [
            B.crm,
            [
                "Worked on the PostgreSQL database and API of an internal inventory and purchasing platform: products, categories, suppliers, purchase orders, roles, and permissions.",
                "Trabajé en la base de datos PostgreSQL y la API de una plataforma interna de inventario y compras: productos, categorías, proveedores, órdenes de compra, roles y permisos."
            ],
            B.ocr,
            B.dashboards,
            B.scrap
        ],
        sena: [B.senaDb, B.senaForms],
        projects: [P.inventory, P.taskman],
        achievements: [WON],
        certs: ["dba", "mysql", "bigdata", "eda"]
    }
}

/* ------------------------------ Resolver ----------------------------- */

const knownSkills = (technicalSkills) => new Set([...Object.values(technicalSkills).flat().map(([name]) => name), ...Object.keys(EXTRA_SKILLS)])

/** Role `id` in one language ("en" | "es"), ready for renderRoleCv. */
export const resolveRole = (id, data, lang) => {
    const role = roles[id]
    const i = lang === "es" ? 1 : 0
    const pick = (text) => (Array.isArray(text) ? text[i] : text)
    const known = knownSkills(data.technicalSkills)

    const skillName = (name) => {
        if (!known.has(name)) throw new Error(`Role "${id}": skill "${name}" is not in src/data.js`)
        return pick(EXTRA_SKILLS[name] || name)
    }

    return {
        fullName: data.cv.fullName,
        website: WEBSITE,
        location: "Bogotá D.C., Colombia",
        headline: pick(role.headline),
        summary: pick(role.summary),
        skills: role.skills.map(([title, names]) => [pick(title), names.map(skillName)]),
        experience: [
            { id: 3, position: "Full Stack Developer", company: "Expertos Consulting", bullets: role.job.map(pick) },
            { id: 1, position: "Monitor", company: pick(EDUCATION.institution), bullets: role.sena.map(pick) }
        ],
        projects: role.projects.map((p) => ({ ...p, name: pick(p.name), detail: pick(p.detail) })),
        achievements: role.achievements.map(pick),
        education: [{ title: pick(EDUCATION.title), institution: pick(EDUCATION.institution), period: data.cv.education[0].period }],
        certifications: role.certs.map((c) => ({ ...CERTS[c], name: pick(CERTS[c].name), issuer: pick(CERTS[c].issuer) })),
        languages: [...data.languages]
            .sort((a, b) => b.proficiency - a.proficiency)
            .map((l) => `${pick(LANGUAGES[l.language])} — ${pick(LANGUAGES[l.cvLevel])}`)
    }
}

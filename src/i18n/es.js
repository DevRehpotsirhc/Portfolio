/**
 * es.js
 * ------------------------------------------------------------------
 * Spanish texts of the site (/es/). Same structure as data.js, only with
 * what changes: links, icons, images and technologies come from there.
 * If you add a text to data.js, add it here too (content.test.js checks it).
 * ------------------------------------------------------------------
 */
export const profile = {
    summary: "Desarrollador de software full stack y científico de datos con más de 2 años de experiencia en automatizaciones, análisis de datos financieros, entrenamiento de modelos de machine learning e IA, y desarrollo backend y frontend.",
    tags: ["Proactivo", "Adaptable", "Orientado a resultados"],
    cvFileName: "Christopher_Aponte_CV_ES.pdf"
}

export const contact = {
    downloadCV: { label: "Descargar CV" },
    email: { title: "Correo" },
    whatsapp: { message: "Hola, vengo de tu portafolio y me interesaría hablar contigo" }
}

export const ui = {
    // Keep it equal to <title> in es/index.html
    pageTitle: "Christopher Aponte | Desarrollador Web y Científico de Datos",
    darkModeTitle: "Modo oscuro",
    languageLink: { title: "View in English", href: "/", lang: "en" },
    close: { title: "Cerrar", modal: "Cerrar ventana", alert: "Cerrar aviso" },
    welcome: { scrollMore: "Más" },
    header: {
        mobileMenuTitle: "Menú de acceso",
        navAriaLabel: "Navegación principal",
        links: { about: "Sobre mí", experience: "Experiencia", skills: "Habilidades", projects: "Proyectos" }
    },
    experience: { eyebrow: "Trayectoria", title: "Experiencia profesional", kpisLabel: "Resultados clave" },
    companies: { ariaLabel: "Empresas" },
    skills: {
        eyebrow: "Con qué trabajo",
        title: "Habilidades",
        tabsLabel: "Categorías de habilidades",
        technical: {
            title: "Habilidades técnicas",
            showAll: "Ver todas...",
            showAllTitle: "Abrir todas las habilidades técnicas",
            modalSubtitle: "Todas las tecnologías",
            modalTitle: "Habilidades técnicas por categoría"
        },
        soft: { title: "Habilidades blandas" },
        languages: { title: "Idiomas", levelPrefix: "Nivel", proficiency: "Dominio" }
    },
    projects: {
        eyebrow: "Trabajo destacado",
        title: "Proyectos",
        moreProjects: "Más proyectos",
        clickHint: "Haz clic en la imagen activa para ver los detalles.",
        openDetails: "Abrir detalles del proyecto",
        prevImage: "Imagen anterior",
        nextImage: "Imagen siguiente",
        prevProject: "Proyecto anterior",
        nextProject: "Proyecto siguiente",
        prevShort: "Ant.",
        nextShort: "Sig.",
        projectNavLabel: "Navegación de proyectos",
        slidesNavLabel: "Imágenes del proyecto",
        slideDotLabel: "Mostrar imagen {n} de {total}",
        modalFallbackTitle: "Proyecto",
        modalAriaLabel: "Detalles del proyecto",
        expandedImageLabel: "Imagen ampliada del proyecto",
        imageAlt: { slide: "imagen", collection: "imagen de la colección", expanded: "vista ampliada", preview: "vista previa" },
        sections: { stack: "Tecnologías", highlights: "Aspectos destacados", collection: "Galería", links: "Enlaces" },
        privateLinkAlert: {
            title: "Enlace privado",
            message: "Este enlace es privado y no se puede abrir en este momento."
        }
    },
    footer: {
        disclaimers: [
            {
                title: "Marcas, logos e íconos",
                text: "Todas las marcas, nombres comerciales, logos e íconos de tecnologías que aparecen en este portafolio pertenecen a sus respectivos dueños. Se usan únicamente para identificar las herramientas, tecnologías y servicios mencionados, con fines informativos."
            },
            {
                title: "Proyectos, capturas e imágenes",
                text: "Las capturas, imágenes y demás material de los proyectos pertenecen a sus respectivos dueños y clientes. Se publican solo para mostrar el trabajo que he realizado o en el que he participado, sin reclamar propiedad sobre las marcas o productos presentados."
            },
            {
                title: "Propósito y solicitudes de retiro",
                text: "Este portafolio es informativo y no tiene fines comerciales; no implica afiliación, patrocinio ni respaldo. Si eres titular de algún recurso y tienes una solicitud o inquietud, contáctame y lo retiraré o actualizaré cuanto antes."
            }
        ],
        thanks: "Gracias por tu visita",
        createdBy: "Creado por Christopher Aponte",
        credits: "Si usas código de este portafolio, por favor da crédito y menciona este sitio o el repositorio. Gracias"
    }
}

export const experience = {
    3: {
        position: "Desarrollador full stack",
        desc: "Desarrollo de aplicaciones web, dashboards financieros, automatización de flujos de trabajo, herramientas de reportería masiva y pruebas de software en un equipo colaborativo.",
        kpis: [
            { value: "98,75%", label: "Consultas del CRM más rápidas", detail: "de 40 s a 0,5 s con más de 60.000 registros en una base de datos antigua" },
            { label: "Herramientas internas desarrolladas", detail: "Inventario, OCR, bots de red y de estado, scraping" },
            { label: "Aplicaciones renovadas", detail: "Funcionalidades, interfaces y rendimiento" }
        ]
    },
    2: {
        position: "Competencia Nacional de IA",
        desc: "Ganador de la competencia nacional de IBM de entrenamiento de modelos de IA, con el puntaje más alto de la categoría. Reconocido como el único participante que validó su solución con pruebas de software en condiciones reales."
    },
    1: {
        position: "Monitor",
        desc: "Desarrollo de automatizaciones de oficina, optimización de procesos de bases de datos y creación de componentes de dashboards para tareas administrativas."
    }
}

/** Names of the technicalSkills categories (technology names are not translated). */
export const skillAreas = {
    Databases: "Bases de datos",
    "Data Analysis": "Análisis de datos",
    Testing: "Pruebas",
    "DevOps / Tools": "DevOps / Herramientas",
    Security: "Seguridad",
    "Spreadsheets and BI": "Hojas de cálculo y BI",
    Others: "Otros"
}

export const softSkills = {
    Leadership: { name: "Liderazgo", desc: "Capacidad de guiar, motivar y apoyar equipos para alcanzar metas comunes, fomentando la colaboración y la responsabilidad." },
    Adaptability: { name: "Adaptabilidad", desc: "Capacidad de ajustarme rápido a entornos, prioridades y retos cambiantes sin perder productividad." },
    Proactivity: { name: "Proactividad", desc: "Iniciativa para identificar oportunidades, resolver problemas y actuar antes de que surjan inconvenientes, sin esperar instrucciones." },
    "Strategic Thinking": { name: "Pensamiento estratégico", desc: "Capacidad de analizar situaciones, anticipar resultados y crear planes efectivos a largo plazo alineados con los objetivos." },
    Teamwork: { name: "Trabajo en equipo", desc: "Capacidad de colaborar de forma efectiva, compartir conocimiento y aportar a un ambiente de equipo positivo y productivo." },
    "Decision Making": { name: "Toma de decisiones", desc: "Capacidad de evaluar información, medir riesgos y tomar decisiones oportunas e informadas que apoyen los objetivos de la organización." }
}

// Same order as in data.js
export const languages = [
    { language: "Inglés", cvLevel: "Intermedio alto (B2)" },
    { language: "Español", level: "Nativo", cvLevel: "Nativo" },
    { language: "Alemán", cvLevel: "Básico (A1)" }
]

export const projects = {
    "Expertos Inventario": {
        category: "Gestión de inventario y compras",
        longDescription: "Expertos Inventario es una plataforma completa para controlar existencias, compras y proveedores desde un solo panel. Centraliza catálogos de productos, categorías, relaciones con proveedores y órdenes de compra, y muestra métricas clave como niveles de inventario, alertas de stock bajo y valor total del inventario. Su enfoque visual permite tomar decisiones de reposición y compra más rápidas y precisas.",
        highlights: [
            { title: "Dashboard en tiempo real", detail: "KPIs y alertas críticas de stock bajo" },
            { title: "Catálogo de productos", detail: "Edición detallada y organización por categorías" },
            { title: "Compras unificadas", detail: "Proveedores y órdenes de compra en un mismo lugar" },
            { title: "Reportes visuales", detail: "Valor del inventario y evolución de tendencias" }
        ],
        links: [{ label: "Repositorio privado" }],
        slides: [
            "Las herramientas de categorías mantienen el inventario organizado de forma lógica, lo que facilita la navegación y los reportes a medida que crece el catálogo.",
            "Un módulo dedicado a proveedores centraliza su información y simplifica la comunicación y el seguimiento de cada relación de compra.",
            "El seguimiento de órdenes de compra conecta a los proveedores con la reposición y agiliza el camino desde la alerta de stock bajo hasta la orden completada."
        ]
    },
    "Sentiment Analysis Model": {
        name: "Modelo de Análisis de Sentimientos",
        category: "NLP competitivo con Transformers + LoRA",
        longDescription: "Es un modelo de lenguaje entrenado con Transformers y ajuste fino con LoRA para clasificar sentimientos de forma robusta. Forma parte del conjunto de modelos con el que obtuve la puntuación máxima en la competencia nacional de IBM. El repositorio es público en Hugging Face y muestra tanto el rendimiento como la trazabilidad técnica completa.",
        highlights: [
            { title: "Ajuste fino eficiente", detail: "Modelo entrenado con Transformers + LoRA" },
            { title: "Clasificación de sentimientos", detail: "Listo para analizar textos reales" },
            { title: "Proyecto ganador", detail: "Competencia nacional de IBM" },
            { title: "Repositorio público", detail: "En Hugging Face, para validación y despliegue" }
        ],
        slides: [
            "Interfaz de prueba para enviar un texto y obtener su sentimiento en segundos.",
            "Salida del modelo con clase y nivel de confianza para una interpretación rápida.",
            "Visualización de la distribución de sentimientos para detectar patrones de un vistazo.",
            "Vista detallada de resultados para un análisis comparativo más profundo.",
            "Resumen de principio a fin: entrenamiento, evaluación y uso práctico del modelo."
        ]
    },
    "TaskMan - Bot": {
        category: "Automatización y monitoreo de redes WAN",
        longDescription: "TaskMan es un bot de operaciones creado para reducir los tiempos de respuesta en infraestructura WAN empresarial. Automatiza los reportes de estado de servicios, genera inventarios de dispositivos conectados y consolida diagnósticos críticos como puertos activos, dirección MAC, IP y latencia. También consulta las impresoras corporativas para reportar su estado en tiempo real y actuar de forma preventiva antes de que un incidente afecte la operación.",
        highlights: [
            { title: "Reportes WAN automatizados", detail: "Estado de servicios en horarios programados" },
            { title: "Inventario de equipos", detail: "Puertos activos, MAC, IP y latencia" },
            { title: "Monitoreo de impresoras", detail: "Detección temprana de incidentes en impresoras empresariales" },
            { title: "Evidencia centralizada", detail: "Datos operativos para soporte y toma de decisiones" }
        ],
        links: [{ label: "Repositorio privado" }],
        slides: [
            "Espacio principal del bot con el historial de ejecuciones y el estado general de la red.",
            "Panel de monitoreo para seguir eventos y priorizar incidentes."
        ]
    },
    "Check CRC": {
        category: "Validación de contactabilidad (CRC Colombia)",
        longDescription: "Check CRC es un sistema ligero para consultar números telefónicos en Colombia y validar si se pueden contactar según las reglas de la CRC. Indica con claridad si se permite la comunicación por mensaje, llamada o aplicación, y agiliza la validación previa al contacto en ventas y atención al cliente. Su diseño enfocado entrega respuestas prácticas en segundos.",
        highlights: [
            { title: "Consultas rápidas", detail: "Estado regulatorio de cualquier número telefónico" },
            { title: "Resultados por canal", detail: "Habilitado o no para mensaje, llamada o aplicación" },
            { title: "Interfaz sencilla", detail: "Uso operativo con una inducción mínima" },
            { title: "Contacto saliente eficiente", detail: "Apoya flujos de contacto más eficientes" }
        ],
        slides: [
            "Pantalla principal para ingresar números e iniciar la validación en pocos pasos.",
            "Respuesta del sistema con el estado de cada canal de comunicación permitido.",
            "Flujo compacto para consultas por lote e individuales."
        ]
    },
    "Landing Page Website": {
        name: "Landing Page Corporativa",
        category: "Gestión de landing page en WordPress",
        longDescription: "Este proyecto reúne la administración y optimización continua de una landing page corporativa construida con WordPress y Elementor. Se enfoca en la edición visual, la estructura del contenido, el comportamiento responsive y las mejoras orientadas a conversión para mantener la página alineada con la marca y los objetivos del negocio.",
        highlights: [
            { title: "Secciones de la landing page", detail: "Creadas y mantenidas con Elementor" },
            { title: "Diseño orientado a conversión", detail: "Optimización visual y estructural de la experiencia de usuario" },
            { title: "Ajustes responsive", detail: "Computadores, tabletas y celulares" },
            { title: "Contenido consistente", detail: "Actualizaciones alineadas con el diseño del sitio" }
        ],
        slides: [
            "Editor de Elementor con secciones estructuradas para el contenido clave de la página.",
            "Bloques de diseño y contenido alineados con la marca y los mensajes de campaña.",
            "Ajustes responsive para mantener la consistencia visual en todos los tamaños de pantalla.",
            "Flujo final de la landing page optimizado para claridad, interacción y conversión."
        ]
    }
}

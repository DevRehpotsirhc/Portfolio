/**
 * renderRoleCv.js
 * ------------------------------------------------------------------
 * LaTeX source of a one-page CV tailored to a role (see roles.js) in
 * English or Spanish. Shares the look and the helpers of renderCv.js;
 * contact data, dates and languages come from src/data.js.
 * ------------------------------------------------------------------
 */
import { escapeLatex as tex, escapeUrl, formatPeriod, formatPhone, itemize } from "./renderCv.js"

const LABELS = {
    en: {
        summary: "Professional Summary",
        skills: "Technical Skills",
        experience: "Professional Experience",
        projects: "Projects",
        achievements: "Achievements",
        education: "Education",
        certifications: "Certifications",
        languages: "Languages",
        private: "Private Repository"
    },
    es: {
        summary: "Perfil Profesional",
        skills: "Habilidades Técnicas",
        experience: "Experiencia Profesional",
        projects: "Proyectos",
        achievements: "Logros",
        education: "Educación",
        certifications: "Certificaciones",
        languages: "Idiomas",
        private: "Repositorio Privado"
    }
}

const MONTHS_ES = {
    January: "Enero", February: "Febrero", March: "Marzo", April: "Abril", May: "Mayo", June: "Junio", July: "Julio",
    August: "Agosto", September: "Septiembre", October: "Octubre", November: "Noviembre", December: "Diciembre"
}

const localizePeriod = (period, lang) =>
    lang === "es" ? period.map((date) => date.replace(/^[A-Z][a-z]+/, (month) => MONTHS_ES[month] || month)) : period

const link = (url) => `\\href{${escapeUrl(url)}}{${tex(url.replace(/^(https?:\/\/|mailto:)(www\.)?/, "").replace(/\/$/, ""))}}`

/** `cv` is one role already resolved to one language (resolveRole in roles.js). */
export const renderRoleCv = (cv, data, lang) => {
    const t = LABELS[lang]
    const { contact } = data
    const section = (title, body) => `\\section*{${title}}\n\n${body}`

    const jobs = cv.experience.map(({ id, position, company, bullets }) =>
        [
            `\\textbf{${tex(position)}} | ${tex(company)} \\hfill \\textit{${formatPeriod(localizePeriod(data.experience[id].cv.period, lang))}}`,
            "",
            itemize(bullets.map(tex))
        ].join("\n")
    )

    const projects = cv.projects.map((p) => {
        const where = p.url ? ` | ${link(p.url)}` : p.private ? ` (${t.private})` : ""
        return `\\textbf{${tex(p.name)}}${where}\\\\\n    ${tex(p.detail)}`
    })

    return `\\documentclass[10pt,a4paper]{article}

\\usepackage[margin=0.6in]{geometry}
\\usepackage{lmodern}
\\usepackage[T1]{fontenc}
\\usepackage{enumitem}
\\usepackage[hidelinks]{hyperref}
\\usepackage{titlesec}
\\usepackage{parskip}

\\hypersetup{pdftitle={${tex(`${cv.fullName} - ${cv.headline}`)}}, pdfauthor={${tex(cv.fullName)}}, pdflang={${lang}}}

\\pagestyle{empty}
% Words are never split between lines, so applicant tracking systems read them whole
\\hyphenpenalty=10000
\\exhyphenpenalty=10000
\\emergencystretch=3em

\\titleformat{\\section}
{\\large\\bfseries}
{}
{0em}
{}[\\titlerule]
\\titlespacing*{\\section}{0pt}{7pt}{3pt}

\\setlength{\\parskip}{3pt}
\\setlist[itemize]{leftmargin=1.3em, itemsep=1.5pt, topsep=1pt, parsep=0pt, partopsep=0pt}

\\begin{document}

\\begin{center}
    {\\LARGE \\textbf{${tex(cv.fullName)}}}\\\\[4pt]
    {\\large ${tex(cv.headline)}}\\\\[4pt]
    ${tex(cv.location)} \\enspace | \\enspace ${formatPhone(contact.whatsapp.phone)} \\enspace | \\enspace ${link(contact.email.href)}\\\\
    ${[cv.website, contact.linkedin.href, contact.github.href].map(link).join(" \\enspace | \\enspace ")}
\\end{center}

${[
    section(t.summary, tex(cv.summary)),
    section(t.skills, cv.skills.map(([title, names]) => `\\textbf{${tex(title)}:} ${names.map(tex).join(", ")}`).join("\n\n")),
    section(t.experience, jobs.join("\n\n")),
    section(t.projects, itemize(projects)),
    section(t.achievements, itemize(cv.achievements.map(tex))),
    section(
        t.education,
        cv.education.map((e) => `\\textbf{${tex(e.title)}} | ${tex(e.institution)} \\hfill \\textit{${formatPeriod(e.period)}}`).join("\n\n")
    ),
    section(t.certifications, itemize(cv.certifications.map((c) => `${tex(c.name)} — ${tex(c.issuer)} (${tex(c.year)})`))),
    section(t.languages, cv.languages.map(tex).join(" \\textbullet\\ "))
].join("\n\n")}

\\end{document}
`
}

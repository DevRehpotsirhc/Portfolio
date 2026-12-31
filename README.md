# Welcome to my Portfolio

<p align="left">
    <a href="mailto:christopher4ponte@gmail.com"><img src="https://img.shields.io/badge/Email-Contact-2563EB?style=for-the-badge&logo=gmail&logoColor=white" alt="Email"></a>&nbsp;&nbsp;
    <a href="https://wa.me/573194749249?text=Hi%20I%20come%20from%20your%20portfolio,%20I%20would%20be%20interested%20in%20talking%20to%20you"><img src="https://img.shields.io/badge/WhatsApp-Contact-25D366?style=for-the-badge&logo=whatsapp&logoColor=white" alt="WhatsApp"></a>&nbsp;&nbsp;
    <a href="https://www.linkedin.com/in/christopher-aponte/"><img src="https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn"></a>&nbsp;&nbsp;
    <a href="https://christopher.it.com"><img src="https://img.shields.io/badge/Portfolio-Visit-0F766E?style=for-the-badge&logo=githubpages&logoColor=white" alt="Portfolio"></a>
</p>

Hi, I'm *Christopher Aponte*, national winner in the artificial intelligence category with `IBM` as judge. Software developer and data scientist with over 2 years of experience in backend, data analytics, and AI training.

I previously had another repository for this purpose, but wanted to renovate it from scratch. This project is built entirely in `frontend` using `React` as the main technology.

```py
# Python
if __name__ == '__main__':
        print("Now you'll see a summary of my portfolio :D")
```

**Live site:** https://christopher.it.com

# About this project

| Area        | Tools                                                                 |
|-------------|-----------------------------------------------------------------------|
| UI          | React 19, Tailwind CSS 4, lucide-react                                |
| Build       | Vite (rolldown-vite)                                                  |
| Testing     | Vitest (unit + browser), Storybook 10 with interaction and a11y tests |
| CV          | LaTeX generated from `scripts/cv/roles.js`                                    |
| SEO         | Meta tags, Open Graph / Twitter Card, JSON-LD, sitemap and robots     |
| Deploy      | GitHub Pages (`gh-pages`)                                             |

## Features

- **Single source of content:** the texts of the site come from `src/data.js`, and those of the CVs from `scripts/cv/roles.js`.
- **Projects carousel:** autoplay, image pager with dots, keyboard arrows and swipe, plus **Previous / Next** buttons to jump between projects.
- **Project modal:** description, stack, highlights, links and an image collage. Clicking an image opens an expanded view where you can move between images with the on-screen arrows, the `←` / `→` keys or a swipe on mobile; a counter shows the current position and `Escape` closes only the expanded view.
- **Motion:** reveal-on-scroll, scroll progress, active section in the header, animated language bars, modal enter/exit transitions and a circular reveal when switching dark mode. All of it respects `prefers-reduced-motion`.
- **Dark mode** with the system preference as default.
- **Download CV** button that serves the PDF in the language of the page.

## Getting started

```bash
npm install
npm run dev        # development server
npm run build      # production build in dist/
npm run preview    # preview the production build
```

## Available scripts

| Command                   | What it does                                                                            |
|---------------------------|-----------------------------------------------------------------------------------------|
| `npm run dev`             | Starts the Vite development server.                                                     |
| `npm run build`           | Builds the site into `dist/`.                                                           |
| `npm run preview`         | Serves the production build locally.                                                    |
| `npm run lint`            | Runs ESLint.                                                                            |
| `npm test`                | Runs every test (unit + Storybook) and writes an HTML report in `tests/reports/`.       |
| `npm run test:unit`       | Runs only the unit tests (data and CV scripts).                                         |
| `npm run storybook`       | Opens Storybook on port 6006.                                                           |
| `npm run build-storybook` | Builds a static Storybook.                                                              |
| **`npm run cv`**          | Generates the English CV: `public/main.tex` and `public/main.pdf`. |
| **`npm run cv-pdf`**      | Same as `cv`, then replaces both PDFs of the site's **Download CV** button (English and Spanish). |
| **`npm run cv:roles`**    | Builds one-page CVs per role (`scripts/cv/roles.js`), in English and Spanish, in `Desktop/CVs`. |
| `npm run deploy`          | Builds and publishes `dist/` to GitHub Pages.                                           |

## Editing the content

All the text of the site lives in **`src/data.js`** (profile, contact, experience, skills, languages, UI labels). The Spanish version (`/es/`) uses the same content with the texts of **`src/i18n/es.js`** on top; its meta tags are in `es/index.html`. When you change a text in English, change it there too.

Each project's content lives next to its images in `src/assets/projects/<Name>/<Name>.js`, and `data.js` decides which projects are shown and in what order.

## CV generation

The CV is generated, not edited by hand. The site offers the same one-page Full Stack CV in English (`/`) and Spanish (`/es/`).

1. Edit the texts:
   - `scripts/cv/roles.js`: every text is a pair `[English, Spanish]`, so both versions stay in step. The CV of the site is the `fullstack` role; bullets, projects and certifications are shared with the other roles.
   - `src/data.js`: full name, contact, dates and languages.
   - Write plain text: LaTeX special characters (`&`, `#`, `%`, `_`...) are escaped automatically.
2. Run one of the commands:

```bash
npm run cv       # public/main.tex + public/main.pdf (local preview)
npm run cv-pdf   # also updates both CVs of the Download CV button: src/assets/CV - Christopher Aponte.pdf
                 # and CV - Christopher Aponte (ES).pdf
```

3. After `cv-pdf`, rebuild/deploy the site (`npm run deploy`) so visitors get the new PDF.

### Requirements

Compiling the PDF needs a LaTeX engine installed locally. The script looks for `pdflatex`, `tectonic`, `xelatex` or `lualatex` (in that order) on the `PATH` and in the default MiKTeX / TeX Live folders. On Windows the simplest option is MiKTeX:

```powershell
winget install MiKTeX.MiKTeX
# Let MiKTeX download missing LaTeX packages (titlesec, enumitem...) without prompting
initexmf --set-config-value [MPM]AutoInstall=1
```

To force an engine, set `CV_LATEX_ENGINE` (for example `CV_LATEX_ENGINE=tectonic`). Compilation runs in a temporary folder, so no `.aux`/`.log` files are left in the project. `public/main.pdf` is a local build artefact and is ignored by git.

## SEO

The site is a single-page React app, so everything search engines and social networks read up front lives in `index.html`:

- Descriptive `<title>`, meta description, canonical URL and robots directives.
- Open Graph and Twitter Card tags with a 1200×630 preview image (`public/og-image.png`) for link previews on LinkedIn, WhatsApp, X, Slack...
- JSON-LD structured data (`WebSite`, `ProfilePage` and `Person` with job title, location, skills and profile links).
- A `<noscript>` summary for crawlers and visitors without JavaScript.
- English and Spanish search terms in the title, description, JSON-LD and the texts of each version (`/` and `/es/`). Google ignores `<meta name="keywords">`.
- `public/sitemap.xml` and `public/robots.txt`.

When the content changes:

1. Keep the description, `jobTitle` and `knowsAbout` in `index.html` in line with `src/data.js`.
2. Update `<lastmod>` in `public/sitemap.xml`.
3. If the name or headline changes, regenerate `public/og-image.png` (1200×630).

> The site is served from the custom domain `christopher.it.com` (configured via `public/CNAME`), so crawlers read `robots.txt` at the root. Submit `https://christopher.it.com/sitemap.xml` in [Google Search Console](https://search.google.com/search-console) to get the site indexed. You can check link previews with the [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/).

## Project structure

```text
index.html               Meta tags, Open Graph, JSON-LD (SEO)
es/index.html            Same, for the Spanish version (/es/)
public/og-image.png      Social preview image
public/sitemap.xml       Sitemap for search engines
public/robots.txt        Crawler rules
public/main.tex          CV source (generated by npm run cv)
scripts/build-cv.js      npm run cv / cv-pdf
scripts/cv/              CV texts (roles.js), LaTeX template (renderRoleCv.js) and PDF compiler (compilePdf.js)
src/data.js              All site content (English)
src/i18n/es.js           Spanish texts of the site
src/content.js           Content of the site in both languages
src/techCatalog.js       Technologies with their icon and colours, grouped by area
src/context/             Dark mode and language (switches between / and /es/ without reloading)
src/assets/projects/     Project content and screenshots
src/components/layouts/  Page sections
src/components/ui/       Reusable UI components
src/hooks/               Scroll spy, reveal-on-scroll, swipes, image preview, CV download...
src/stories/             Storybook stories and interaction tests
tests/reporter.js        HTML test report generator
```

# Summary (CV Type)

> A longer version of the CV offered on the site (`scripts/cv/roles.js`).

**Christopher José Aponte Ovalles** · Full Stack Developer · Bogotá D.C., Colombia

> Phone: +57 319 4749249
>
> Email: christopher4ponte@gmail.com
>
> LinkedIn: https://www.linkedin.com/in/christopher-aponte/

`Full Stack` software developer and data scientist with more than two years of experience in process automation, financial data analysis, `AI model training`, and backend/frontend solution development. Experienced in REST API development, ETL processes, data visualization, and software testing. Proactive, adaptable, and results-oriented professional with strong analytical and problem-solving skills.

## Work Experience

- **Full Stack Developer at Expertos Consulting [08/2024] - Currently**
    - Developed `Expertos Inventario`, an internal inventory and purchasing platform (Django REST Framework, React, PostgreSQL) with JWT authentication, roles and permissions, a real-time KPI dashboard, low-stock alerts, and supplier and purchase order management.
    - Led audit support for Incocrédito (99% compliance), Banco Popular (90%) and Banco de Occidente (100%), presenting results through an interactive graphical interface.
    - Optimized the legacy CRM database queries (60K+ records) with pagination and stored procedures, cutting response time by `98.75%` (from 40 s to 0.5 s).
    - Built `OCR Extractor`, a tool that extracts text from PDFs and images and loads it into the database.
    - Developed a service and printer status reporting bot with network scanning (Python, Playwright, Tkinter, Nmap, Wireshark).
    - Created `CheckCRC`, an application for validating phone numbers against the CRC.
    - Managed the company's WordPress landing page and implemented security measures after an impersonation attempt.
    - Built `OnScrapping`, a Python and Playwright bot that simulates a webhook for client filing status with Banco Popular on a legacy Flash 11.5 platform.

- **Monitor at National Learning Service (SENA) [03/2024] - [08/2024]**
    - Database management and query `optimization` for Excel-based data consolidation and analysis.
    - Automation of administrative `forms` and internal processes.
    - Reports and visual materials for institutional presentations.

## Education and Certifications

| Year      | Title / Certification                                                                                  | Institution     |
|-----------|--------------------------------------------------------------------------------------------------------|-----------------|
| 2024–2026 | Technologist in Software Analysis and Development                                                      | SENA            |
| 2025      | Massive Data Systematization Using Analytical Methods and Technological Tools (Intermediate Level)      | IBM & SENA      |
| 2025      | Application of the Scrum Framework for Software Development Projects                                   | SENA            |
| 2024      | Relational Database Administrator                                                                      | Fundación C.S.  |
| 2024      | Exploratory Data Analysis with Python                                                                  | SENA            |
| 2024      | Database Construction with MySQL                                                                       | SENA            |

## Skills

| Category              | Technologies                                                                         |
|-----------------------|--------------------------------------------------------------------------------------|
| Backend               | Python, Django REST Framework, MongoEngine, JWT                                      |
| Data Analysis         | Pandas, NumPy, Matplotlib, Seaborn, Plotly, Jupyter Notebook, Google Colab            |
| Machine Learning      | Scikit-Learn, PyTorch, Transformers, MLFlow                                          |
| Databases             | PostgreSQL, MongoDB, MySQL                                                           |
| Frontend              | JavaScript, React, HTML5, CSS3, Tailwind CSS, Maizzle, Chart.js                      |
| Testing               | PyTest, Selenium, Playwright, Storybook, Postman                                     |
| DevOps / Tools        | Docker, Git, GitHub                                                                  |
| Business Intelligence | Excel, Power BI                                                                      |
| Others                | Bash, Swagger/OpenAPI, C#, .NET Framework, PHP, Visual Basic, Draw.io, n8n           |

### Soft Skills

> - Leadership
> - Adaptability
> - Proactivity
> - Strategic thinking
> - Teamwork
> - Decision making

## Projects

- [CHDV Sentiment Analysis (AI)](https://huggingface.co/SenaSoft/chdv-sentiment-analysis)
- [CHDV Summarization (AI)](https://huggingface.co/SenaSoft/chdv-summarization)
- Wissen – Student Behavior Tracking System: *Private Repository*
- Expertos Inventario: *Private Repository*
- TaskMan Bot: *Private Repository*

## Achievements and Recognition

- Winner of a national Artificial Intelligence competition judged by IBM.
- Trained AI models for multivariate classification, emotion analysis, and automated text summarization.
- Recognized as the only participant to perform real-world system testing during the competition.

## Languages

- Spanish — Native
- English — Upper Intermediate (B2)
- German — Basic (A1)

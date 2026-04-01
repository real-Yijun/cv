# ZHAO Yijun Personal Website

A lightweight personal branding website for job/internship applications, built with pure HTML, CSS, and JavaScript and deployed on GitHub Pages.

## 1. Project Overview

- Purpose: present profile, education, experience, selected projects, skills, and contact information.
- Stack: HTML + CSS + JavaScript only.
- No framework, no backend, no build step.

## 2. Preview

- Local preview: open `index.html` directly, or use VS Code Live Server.
- Online preview (after deployment): `https://<your-github-username>.github.io/cv/`

## 3. File Structure

```text
/
├─ index.html
├─ styles.css
├─ script.js
├─ data/
│  └─ projects.js
├─ assets/
│  ├─ avatar.jpg
│  └─ CV-Yijun-37.pdf
├─ 404.html
└─ README.md
```

- `index.html`: page structure and content sections.
- `styles.css`: visual system, responsive rules, and UI styles.
- `script.js`: interactions (navigation, active section, project rendering, back-to-top).
- `data/projects.js`: project card data source.
- `assets/`: static files such as avatar and resume PDF.
- `404.html`: fallback page for GitHub Pages.

## 4. How to Update Personal Information

Edit `index.html` sections directly:

- Hero: name, positioning, short intro.
- About, Education, Experience, Skills, Contact: text content and links.
- SEO metadata in `<head>`: title, description, OG tags, canonical URL.

Recommended update order:

1. Name and positioning
2. Experience and education
3. Contact and social links
4. SEO/OG metadata

## 5. How to Update Project List

Edit `data/projects.js` and update `window.projects`.

Each project object uses:

- `title`
- `subtitle`
- `description`
- `techStack` (array)
- `highlight`
- `githubUrl`
- `demoUrl`
- `featured` (boolean)

Notes:

- `featured: true` projects are shown first.
- If `githubUrl` is empty or starts with `TODO`, the GitHub button is disabled.
- If `demoUrl` is empty or starts with `TODO`, the Demo button is hidden.

## 6. How to Replace Resume PDF

1. Put your latest resume in `assets/`.
2. Keep filename as `CV-Yijun-37.pdf` to avoid changing links.
3. If filename changes, update links in `index.html` (Hero + Resume section).

## 7. Deploy to GitHub Pages

1. Push this repository to GitHub.
2. Open **Settings > Pages**.
3. In **Build and deployment**, choose **Deploy from a branch**.
4. Select branch `main` and folder `/ (root)`.
5. Save and wait for deployment.
6. Verify:
	- Home page works
	- `404.html` works
	- Resume download link works

## 8. Future Extensions

- Add real project cover images for each card.
- Add bilingual toggle (EN / 中文).
- Add a simple blog section (static markdown-to-HTML workflow).
- Add analytics (privacy-friendly) for page visits.
- Add print-friendly resume view.

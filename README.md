# Ajay Kumar Mokshagundam — Developer Portfolio

Personal portfolio website built with **React**, **Vite**, **Modern CSS**, and **Lucide React**.

Live URL (GitHub Pages): https://ajaykumar7093.github.io/Personal-Portfolio-Website-for-Ajay-Kumar-Mokshagundam/

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## GitHub Pages Deployment

This repository includes `.github/workflows/deploy.yml`, which automatically installs dependencies, builds `dist/` with Vite (`base: '/Personal-Portfolio-Website-for-Ajay-Kumar-Mokshagundam/'`), and deploys to GitHub Pages on pushes to `main`.

In your GitHub repository **Settings → Pages**, make sure **Source** is set to **GitHub Actions**.

## Replacing Placeholders

All personal details, placeholders, projects, education, and certifications live in `src/data/portfolioData.js`.

1. **Professional Email & LinkedIn URL**: Update `PERSONAL_INFO.email` and `PERSONAL_INFO.linkedin` in `src/data/portfolioData.js` and set `isPlaceholder: false`.
2. **Resume PDF**: Place your PDF file inside `public/` (e.g., `public/Ajay_Kumar_Mokshagundam_Resume.pdf`), then update `RESUME_CONFIG` in `src/data/portfolioData.js` (`isPlaceholder: false`, `url: `${import.meta.env.BASE_URL}Ajay_Kumar_Mokshagundam_Resume.pdf``, `fileName`).
3. **Certificate Links**: Add verified credential URLs inside `CERTIFICATIONS` in `src/data/portfolioData.js` and set `isPlaceholder: false`.
4. **Live Contact Form**: Copy `.env.example` to `.env` and set either `VITE_CONTACT_ENDPOINT` (Formspree) or `VITE_WEB3FORMS_KEY` (Web3Forms). Until configured, the form validates input and notifies visitors honestly rather than showing a fake success message.

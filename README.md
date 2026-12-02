# Patient Care Bureau — React Website

The original visual design, copy, gallery photos, service content and page-specific layouts have been retained while the source code has been organised into separate files.

## Project structure

```text
patient-care-bureau/
├── public/
│   ├── favicon.svg
│   └── assets/                 # Original supplied photos and logo
├── src/
│   ├── components/
│   │   └── MarkupPage.jsx      # Shared page renderer and UI interactions
│   ├── data/
│   │   └── siteConfig.js       # Business contact details
│   ├── pages/
│   │   ├── content/
│   │   │   ├── home.js
│   │   │   ├── about.js
│   │   │   ├── services.js
│   │   │   ├── gallery.js
│   │   │   └── contact.js
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   ├── Services.jsx
│   │   ├── Gallery.jsx
│   │   └── Contact.jsx
│   ├── styles/
│   │   └── global.css
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Run locally

1. Install Node.js (LTS).
2. Extract this folder and open a terminal inside it.
3. Run:

```bash
npm install
npm run dev
```

4. Open the local Vite URL (usually `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

## Notes

- The five routes are `/`, `/about`, `/services`, `/gallery`, and `/contact`.
- Original public assets have been preserved.
- Existing menu, homepage slider, reveal animations, contact enquiry form and service enquiry cart interactions are retained in the shared renderer.
- Verify business details and service availability before publishing.

# CloudSphere
Educational cloud computing site. React 18 + Vite, Framer Motion, Lucide icons. Static build, no backend.

## Run
    npm install
    npm run dev        # http://localhost:5173
    npm run build      # outputs dist/
    npm run preview

## Structure
- src/data.js: all page content (edit text here)
- src/components/: Nav, Hero, Section, CardGrid, ServiceModels, Diagram, Quiz, Faq, Footer
- src/styles/global.css: theme variables and layout

## Deploy to Netlify
1. Push the project to GitHub.
2. Netlify > Add new site > Import from Git. Build command `npm run build`, publish directory `dist` (already in netlify.toml).
3. Deploy. To reuse your current site, link the new repo to it under Site configuration > Build & deploy.

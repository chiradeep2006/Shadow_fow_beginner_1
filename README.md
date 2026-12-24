# Chiradeep B. — Portfolio Monograph

Personal UI/UX & Product Design portfolio built with React, Vite, and Tailwind CSS, configured for automatic deployment to **GitHub Pages** via GitHub Actions.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deploy to GitHub Pages

1. Create a new **public** repository on GitHub (e.g., `portfolio` or `<your-username>.github.io`).
2. Push this project to the `main` branch:
   ```bash
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```
3. In your GitHub repository, go to **Settings → Pages**.
4. Under **Build and deployment → Source**, select **GitHub Actions**.
5. Every push to `main` automatically builds and publishes your portfolio to GitHub Pages.

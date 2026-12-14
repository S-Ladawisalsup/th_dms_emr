# th_dms_emr

Sample UI (frontend only) for the TH DMS EMR web app, built with React (JavaScript) + Vite and deployed to GitHub Pages. All data is mock data.

Live: https://s-ladawisalsup.github.io/th_dms_emr/

## Development

```bash
npm install
npm run dev      # http://localhost:5173/th_dms_emr/
npm run build    # output in dist/
npm run preview
```

## Deployment

Every push to `master` runs `.github/workflows/deploy.yml`, which builds the app and publishes `dist/` to GitHub Pages.
One-time setup: in the repo go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.

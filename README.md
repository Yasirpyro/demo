# Augmented Dining Experience (AR Menu Demo)

A premium, single-page AR-ready menu showcase built with pure HTML, CSS, and Vanilla JavaScript.

## Included Models

Place these files in the project root:

- `burger.glb`
- `burger.usdz`
- `steak.glb`
- `steak.usdz`
- `dessert.glb`
- `dessert.usdz`

## Local Preview

Because this project uses module scripts, run it through a local static server.

### Option A: VS Code Live Server

1. Install **Live Server** extension.
2. Right-click `index.html`.
3. Click **Open with Live Server**.

### Option B: Python

```bash
python -m http.server 8080
```

Then open: `http://localhost:8080`

## Deploy to Vercel

1. Push this folder to a Git repository.
2. Log in to Vercel.
3. Click **Add New Project** and import the repo.
4. Framework preset: **Other**.
5. Build command: *(leave empty)*.
6. Output directory: *(leave empty / root)*.
7. Deploy.

No server-side config is required for this static SPA.

## Deploy to Firebase Hosting

1. Install Firebase CLI:

```bash
npm install -g firebase-tools
```

2. Login and init:

```bash
firebase login
firebase init hosting
```

3. Use these answers:
   - Public directory: `.`
   - Configure as SPA: `Yes`
   - Set up GitHub Action: optional
   - Overwrite `index.html`: `No`

4. Deploy:

```bash
firebase deploy
```

## Deploy to Cloudflare Pages

1. Push repository to GitHub/GitLab.
2. In Cloudflare Pages, create a new project.
3. Connect repository.
4. Build command: *(none)*.
5. Build output directory: `/`.
6. Deploy.

## Notes

- AR support uses Google `<model-viewer>` with:
  - `ar`
  - `ar-modes="webxr scene-viewer quick-look"`
  - `ios-src` for iOS Quick Look
- Best tested on:
  - iPhone Safari
  - Android Chrome

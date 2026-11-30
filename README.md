# Mayank Gupta portfolio

Open `dist/index.html` directly to view the built site. Keep the adjacent image, icon, and résumé files in the same directory.

## Development

Use Node 22.12+ and npm. Run `npm ci`, then `npm run dev`. Open the local URL printed by Vite. Run `npm run build` to type-check and regenerate the production folder. Use `npm run preview` to serve the production build locally.

## Edit the portfolio

| Path | Purpose |
| --- | --- |
| src/content.ts | Profile, biography, optional photo, contacts, project links, skills, education, recognition and résumé path |
| src/App.tsx | Navigation and page sections |
| src/Project.tsx | Project artwork and accessible detail dialogs |
| src/styles.css | Typography, layout, motion and breakpoints |
| public/ | Artwork, favicon and downloadable public résumé |
| index.html | Page title, description and Open Graph metadata |
| dist/ | Ready-to-host production files |

The contact section links to GitHub. Set the empty email and LinkedIn fields in the content file to enable those links. A valid email opens the visitor’s mail app. No backend credentials are needed. Set photo to a local asset path to display it in the About section. The public résumé is a condensed edition prepared from the supplied text.

## Deployment

For Vercel or Netlify, import the project, select Vite, set the build command to `npm run build`, and use `dist` as the output directory. Alternatively, upload the complete contents of `dist` to a static host. Project details use native dialogs and need no server-side routes.

## Scroll motion

The hero uses the supplied Flowstate WebGL ink simulation. Pointer and touch input stir the ink. Its pause button freezes it, and reduced-motion preferences select a still background. Project covers unfold on scroll in browsers supporting CSS view timelines.

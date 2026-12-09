# Trevor Kkaaya · Portfolio

A plain HTML, CSS and JavaScript site with no build step and no frameworks. To see it, open `index.html` in a browser.

## What's where

| File | What it holds |
|---|---|
| `index.html` | The page: hero, experience, education, About me and contact |
| `script.js` | The **projects**, the **"Hiring for" picker** and the **skills** (the lists at the top of the file) |
| `style.css` | The look: one accent colour (`--accent`), white space, rounded cards |
| `assets/` | Photos (resized for the web), the resume PDF, the project report and the Smart Travel demo video (`smart-travel-demo.mp4`) |

## Common edits

- **Add or change a project:** edit `PROJECTS` in `script.js`. Each project has a title, a one-line summary, three
  numbers for its card, then the problem, what you did, the results, the tech stack and links. Its pop-up builds
  itself from those fields.
- **Change which projects each role sees first:** edit `ROLES` in `script.js`.
- **Add a skill:** add it to `SKILLS`, then add where you used it to `USED` (a project id, or `dominos` / `tdbank`).
- **New resume:** replace `assets/Trevor_Kkaaya_Resume.pdf` and keep the same file name.

## Publish on GitHub Pages

On GitHub, open this repo's Settings → Pages, choose "Deploy from a branch", then pick `main` and `/ (root)`.
The site then goes live at `https://trevorkaaya21.github.io/TREVORPORTFOLIO/`. Every push to `main` updates it.

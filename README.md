# Uday Portfolio Website

A dynamic, interactive portfolio built in pure HTML, CSS, and JavaScript (no build tools required), ready to host directly on GitHub Pages.

## File Structure

- `index.html`: Page layout and section structure
- `styles.css`: Dark-crimson design system, typography (`Redaction 35` + `Inter`), animations, and responsive rules
- `data.js`: All editable content (projects, bio, services, process, contact links, and Designs archive)
- `app.js`: Interactive cursor-following crimson sphere, resizable hero headline frame, pixel-art portrait canvas, filtering, modals, lightbox, and routing
- `images/`: Folder for your portrait, project covers, 1080x1080 post grids, phone mockups, and Designs archive files

## How to Upload to GitHub Pages

1. Create a new repository on GitHub (for example, `uday-portfolio` or `yourusername.github.io`).
2. Upload all files from this folder (keeping the `images/` folder structure intact).
3. Go to **Settings > Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, then click **Save**.
5. Your site will go live in about 1 to 2 minutes.

## How to Add Your Images

- **Hero portrait:** `images/me.jpg` (optional custom pixel version: `images/me-pixel.jpg`)
- **Project covers:** `images/<project-id>.jpg` (e.g., `images/wci.jpg`, `images/aerius.jpg`)
- **Project modal 4x2 grid:** `images/<project-id>/post-1.jpg` through `post-8.jpg`
- **Project phone mockup:** `images/<project-id>/mockup.jpg`
- **Designs archive:**
  - Logos: `images/designs/logo-1.jpg` to `logo-8.jpg`
  - Videos/motion thumbnails: `images/designs/video-1.jpg` to `video-4.jpg`
  - Print designs: `images/designs/print-1.jpg` to `print-4.jpg`

## How to Update Content Later

Open `data.js` directly in GitHub (click the pencil icon) to:
- Add your `LinkedIn` or `GitHub` URLs inside `contact` (they automatically appear once filled in).
- Add, reorder, or edit projects inside `projects`.
- Update your services, process steps, or bio text.

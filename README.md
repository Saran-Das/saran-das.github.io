# Saran Das — Portfolio

React + Vite + Tailwind + Framer Motion + Three.js. Design based on
[Nandu Ramineni's portfolio](https://github.com/Nandu-ramineni/Portfolio).

**All your content is in one file: `src/data/portfolio.js`.**

---

## Step 1 — Install the tools (one time)
1. Install **Node.js** (LTS version) from https://nodejs.org
2. Install **VS Code** from https://code.visualstudio.com
3. Install **Git** from https://git-scm.com
4. Check: open a terminal and run `node -v` and `git --version`

## Step 2 — Run it on your laptop
1. Unzip `saran-portfolio.zip` and open the folder in VS Code
2. Open the terminal in VS Code (Ctrl + `) and run:
   ```bash
   npm install
   npm run dev
   ```
3. Open http://localhost:5173. Changes appear as soon as you save a file.

## Step 3 — Add your details  (`src/data/portfolio.js`)
- `linkedin:` and `github:` → paste your profile URLs (they're blank now, so the icons are hidden)
- `certifications` → paste each "View Credential" link into `link:`
- Projects → add `github:` / `demo:` links if you have them
- Leave anything as `""` to hide it

## Step 4 — Add your photo (optional)
1. Put your photo in the `public` folder, e.g. `public/profile.jpg` (square, ~800×800)
2. In `portfolio.js` set `photo: "/profile.jpg"`
Until then, the hero shows an "SD" tile.

## Step 5 — Add project screenshots (optional)
1. Put images in `src/assets/projects/` (e.g. `crime.png`)
2. At the top of `portfolio.js` add `import crimeImg from "@/assets/projects/crime.png"`
3. Inside that project add `image: crimeImg,`
Projects without an image show an icon banner.

## Step 6 — Make the contact form send email (optional)
Without this, the form opens the visitor's email app addressed to you.
1. Create a free account at https://www.emailjs.com
2. Add an Email Service (connect Gmail) → copy the **Service ID**
3. Create an Email Template using `{{name}}`, `{{email}}`, `{{subject}}`, `{{message}}` → copy the **Template ID**
4. Account → copy the **Public Key**
5. Copy `.env.example` to `.env` and fill in the 3 values; restart `npm run dev`

## Step 7 — Put it on GitHub
1. Create a new empty repository on github.com, e.g. `portfolio`
2. In the project folder:
   ```bash
   git init
   git add .
   git commit -m "My portfolio"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/portfolio.git
   git push -u origin main
   ```
   (`.env` is ignored, so your keys are never uploaded.)

## Step 8 — Publish it free (Vercel)
1. Sign in at https://vercel.com with GitHub → **Add New → Project** → import `portfolio`
2. Framework: **Vite** (auto-detected). Build: `npm run build`, Output: `dist`
3. If you set up EmailJS: add the 3 `VITE_...` values under **Environment Variables**
4. Click **Deploy** → you get a link like `https://portfolio-xxxx.vercel.app`
5. Every `git push` redeploys automatically. (Netlify works the same way.)

## Step 9 — Finishing touches
- Put the live link in `site.url` in `portfolio.js`, in `index.html` (`og:url`), on your CV and LinkedIn
- Optional custom domain (e.g. `sarandas.dev`) via Vercel → Settings → Domains

## Changing the look
- Colours: `src/index.css` (`--primary` cyan, `--accent` gold)
- Skill icons: any icon from https://react-icons.github.io/react-icons
- Section layouts: `src/components/sections/*.jsx`

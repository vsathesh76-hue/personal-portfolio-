# Sathesh V — Personal Portfolio Website

A modern, responsive personal portfolio website built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide Icons**.

---

## Folder Structure

```text
├── index.html                        # SEO metadata, Google Fonts, page title
├── public/
│   ├── favicon.svg                   # Custom SV monogram favicon
│   ├── certificates/                 # Place scanned certificate images or PDFs here
│   └── resume/
│       └── Sathesh_V_Resume.pdf      # Starter verified PDF resume (replace anytime)
├── src/
│   ├── data/
│   │   └── portfolioData.ts          # Single source of truth for all profile content
│   ├── components/
│   │   ├── Navbar.tsx                # Sticky navigation, scroll-spy, theme switch, mobile menu
│   │   ├── HeroSection.tsx           # Hero intro, replaceable photo area, CTAs, social links
│   │   ├── AboutSection.tsx          # Introduction, quick facts, core focus pillars
│   │   ├── EducationSection.tsx      # Academic timeline (RMKCET / Anna University)
│   │   ├── SkillsSection.tsx         # Filterable technical skills & honest learning stages
│   │   ├── CertificationsSection.tsx # Certification gallery + file preview/upload viewer
│   │   ├── JapaneseJourneySection.tsx# Dedicated Japanese journey (N5 → N4 roadmap)
│   │   ├── ProjectsSection.tsx       # Project cards + interactive details modal
│   │   ├── ResearchInterestsSection.tsx # Interactive 10-topic research explorer
│   │   ├── AchievementsExperienceSection.tsx # Milestones & active learning pillars
│   │   ├── ContactSection.tsx        # Validated contact form + copy email + social links
│   │   ├── ResumeModal.tsx           # Printable ATS-style resume preview modal
│   │   ├── Footer.tsx                # Site footer and quick links
│   │   └── BackToTop.tsx             # Smooth scroll back-to-top button
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── package.json
├── tailwind.config.js
└── vite.config.ts
```

---

## How to Run Locally

1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Start the development server:**
   ```bash
   npm run dev
   ```
   Open the local URL printed in the terminal (usually `http://localhost:5173`).
3. **Create a production build:**
   ```bash
   npm run build
   ```
4. **Preview the production build locally:**
   ```bash
   npm run preview
   ```

---

## How to Update Your Portfolio Content

All content is centralized in `src/data/portfolioData.ts`:

- **Profile Photo:** Save your photo as `public/profile.jpg` (or update `PERSONAL_INFO.profileImagePath`). Until added, a clean monogram placeholder renders automatically with no broken image.
- **Resume PDF:** Replace `public/resume/Sathesh_V_Resume.pdf` with your updated resume file anytime.
- **Certificates:** Put your certificate PDF/image files in `public/certificates/` and set `documentUrl: '/certificates/your-file.pdf'` on the corresponding item in `CERTIFICATIONS_DATA`. Visitors can also preview local certificate files in-browser.
- **Projects & GitHub Links:** Update `repoUrl` inside `PROJECTS_DATA` once a project repository is published on GitHub.
- **Direct Form Submissions (Optional):** By default, the contact form validates inputs and opens your default mail client (`mailto:vsathesh76@gmail.com`). If you create a free Formspree or Web3Forms endpoint later, paste its URL into `PERSONAL_INFO.contactFormEndpoint`.

---

## How to Deploy with GitHub and Vercel

1. **Initialize a dedicated repository in this folder** (recommended if your user home directory has another git repo):
   ```bash
   git init
   git add .
   git commit -m "Build personal portfolio website"
   ```
2. **Push to GitHub:**
   - Create a new repository on GitHub (e.g., `sathesh-portfolio`).
   - Connect and push:
     ```bash
     git branch -M main
     git remote add origin https://github.com/vsathesh76-hue/sathesh-portfolio.git
     git push -u origin main
     ```
3. **Deploy on Vercel:**
   - Sign in at [vercel.com](https://vercel.com) with your GitHub account.
   - Click **Add New → Project** and import `sathesh-portfolio`.
   - Vercel automatically detects **Vite**:
     - **Framework Preset:** `Vite`
     - **Build Command:** `npm run build`
     - **Output Directory:** `dist`
   - Click **Deploy**. Every subsequent `git push` to `main` automatically redeploys your live site.

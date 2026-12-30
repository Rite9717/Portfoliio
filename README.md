# Ritesh Kumar — Portfolio Website

A static React + Vite + Tailwind CSS + Motion portfolio built in a hard-bordered cream neobrutalist style with a motion-parallax avatar and documented case studies for **FasalMitra AI**, **SYNTRA**, and **Sentinel**.

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Where to Edit Content

- **Profile, bio, links, resume path, and contact form endpoint:** `src/data/profile.js`
  - Replace `email`, `githubUrl`, `linkedinUrl` with your real links.
  - Update `about.education.institution` and `achievement.summary`.
  - Add a **phone-number-free** resume PDF at `public/resume.pdf` and set `resumeUrl: "/resume.pdf"`.
  - Add a **Formspree** or **Web3Forms** endpoint to `contactFormEndpoint` to send messages directly from the page.
- **Projects and case studies (single source of truth):** `src/data/projects.js`
  - Add real `demoUrl`, `videoUrl`, and `repoUrl` values for **FasalMitra AI**, **SYNTRA**, and **Sentinel**.
  - Note: `"Sentinal"` was normalized to `"Sentinel"` per the build plan checklist — confirm your repo and resume match.
- **Avatar image:** `public/avatar.jpg`
- **Social preview image:** `public/og-preview.jpg`

## Before Sharing the Link (Checklist)

- [ ] Each project has a live demo or a video walkthrough
- [ ] Each repo has a README with setup steps and a screenshot
- [ ] No API keys or passwords in any repo or its git history
- [ ] Demo AI and voice features have usage limits
- [ ] Phone number is left off the site and off the downloadable resume
- [ ] One friend has tried it on a phone and told you what you do
- [ ] Confirm spelling of **Sentinel** across site, repo, and resume
- [ ] Be ready to defend `1.84 Rs/kg MAE` and any `15%` faster query metric

## Deploying

Push to GitHub and deploy directly as a static site on **Vercel** or **Cloudflare Pages**:
- Build command: `npm run build`
- Output directory: `dist`

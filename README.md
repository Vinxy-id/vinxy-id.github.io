[![Home page of the portfolio on a laptop browser and a phone: "I code. I film." around a portrait of Alvin Widiantara](docs/readme/banner.png)](https://vinxy-id.github.io/)

# Alvin Widiantara: Web Developer, Designer & Filmmaker

Modern, interactive portfolio website for **Alvin Widiantara (Vinxy-ID)**.  
Informatics student looking for a front-end internship.

Live Website: **[https://vinxy-id.github.io/](https://vinxy-id.github.io/)**

---

## 🖼️ Preview

**Projects**, in the dark theme: cards stack as you scroll, each with a live link and a case study.

![Projects section on desktop and phone, showing the AQUALUX Swimming Course card with its Live Web and Case Study buttons](docs/readme/projects.png)

**Films and design**, in the light theme: award-winning short films and event identities.

![Design section on a phone with the Adhigana Informatika 2026 event identity, next to the Films section on desktop with the short film Pantese and its two awards](docs/readme/films-design.png)

---

## ⚡ Architecture & Tech Stack

| Category | Technology |
|---|---|
| **Framework** | [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/) |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com/) with Custom Obsidian Themes |
| **Animation** | [Motion (Framer Motion)](https://motion.dev/) |
| **Build Tool** | [Vite 6](https://vitejs.dev/) |
| **Icons** | [Lucide React](https://lucide.dev/) |
| **AI Assistant** | Hybrid: [Google GenAI SDK](https://github.com/google-gemini/generative-ai-js) + Intelligent Offline Fallback Engine |
| **Deployment** | Automated CI/CD via GitHub Actions to GitHub Pages |

---

## 🚀 Key Highlights & Interactive Features

- **Fluid Custom Physics Cursor**: Spring-interpolated cursor with dynamic hover scale and mix-blend differences.
- **Top Spring Scroll Progress Indicator**: Glowing cyan gradient progress bar with recurring wave shimmer.
- **Floating Vertical Navigation Rail**: Persistent minimal navigation rail with shared sliding indicator dot and smooth section transitions.
- **Interactive Playground (Project Showcase)**:
  - Dynamic 3D tilt & glass flare on hover.
  - Full-screen modal case study breakdowns: *The Problem*, *The Solution*, *Tech Stack*, and *Impact*.
- **Logical Architecture (Skill Galaxy)**: Categorized competency matrix across Design, Frontend, Backend, Logic, and Multimedia Production.
- **Interactive Virtual Collaborator (AI Assistant)**: Floating AI collaborator that answers questions about Alvin's background, projects, and skills with hybrid online/offline fallback.
- **Obsidian Dark / Light Theme Toggle**: Persistent theme switcher with spring animations.

---

## 📁 Featured Projects

1. **SI-MUKTI**: Prototype of a supply chain platform for marble and tile makers, with an interactive map and QR certificates (LKTIN UNIMED 2026).
2. **PANTRIX Smart Assistant**: Gamified kitchen pantry & meal assistant mobile app in Flutter.
3. **AQUALUX Platform**: Client website for a swimming course in Malang, with program comparison and sign-up through WhatsApp.
4. **Digital Frontier: The Logic Escape**: Interactive case-study web minigame designed for freshmen informatics orientation (Adhigana 2026).
5. **Web SCM Marmer Tulungagung**: Supply chain system for marble and onyx workshops in Laravel & MySQL, made for a lecturer's BIMA research project.
6. **Event Motion Graphics**: Animated opening bumpers and stage screens for campus events.

---

## 🛠️ Local Development

```bash
# Install dependencies
npm ci

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Updating the README images

The images above are real screenshots of the site. After a visual change, render them again (needs Google Chrome, an internet connection for the fonts, and port 4101 free):

```bash
node scripts/readme/render.mjs
```

The script starts the site itself and writes the PNGs to `docs/readme/`.

---

## 📬 Contact & Socials

- **Email**: [alvinwdntr@gmail.com](mailto:alvinwdntr@gmail.com)
- **GitHub**: [@Vinxy-id](https://github.com/Vinxy-id)
- **LinkedIn**: [Alvin Widiantara](https://www.linkedin.com/in/alvin-widiantara-041067360/)
- **Instagram**: [@vinxy.tsx](https://www.instagram.com/vinxy.tsx/)
- **TikTok**: [@vinxy070](https://www.tiktok.com/@vinxy070)
- **CV Download**: [View PDF](https://vinxy-id.github.io/assets/cv/Alvin_Widiantara_CV.pdf)

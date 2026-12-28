/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Project, Skill } from './types';

export const PROJECTS: Project[] = [
  {
    id: 'wattpulse',
    title: 'WattPulse AI',
    description: 'Hackathon prototype that helps small Indonesian factories and workshops understand their PLN electricity bill, spot penalties, and see what shifting load away from peak hours could save.',
    category: 'Hackathon Prototype',
    tags: ['Next.js 14', 'Gemini API', 'Hackathon', 'Permen ESDM 28/2016'],
    image: './assets/projects/wattpulse-dashboard.webp',
    link: 'https://wattpulse-ai.vercel.app',
    vibe: 'Industrial Decarbonization',
    details: {
      problem: 'Small factories and workshops in Indonesia can pay penalties and higher peak-hour rates without knowing why, because their electricity bills are hard to read.',
      role: 'Built by a three-person team for SENO Hackathon ITS 2026. I worked mainly on the front end, the proposal, and the business idea.',
      solution: 'A Next.js dashboard with a load-shifting simulator and a capacitor payback calculator, plus a FastAPI back end written to read bill photos with the Gemini API.',
      challenge: 'Three things were hard for me: making the dashboard and charts easy to read, connecting the interface to the back end and the AI results, and working out the business model for the proposal.',
      impact: 'The demo is live on Vercel and runs on three sample business profiles, so visitors can explore the dashboard and simulator. Reading a real bill is not connected in the live version yet.',
      tech: ['Next.js 14', 'TypeScript', 'Tailwind CSS', 'Recharts', 'FastAPI', 'Gemini API', 'Vercel'],
    }
  },
  {
    id: 'ecokiln',
    title: 'EcoKiln',
    description: 'A 3D model and monitoring dashboard for a cleaner kiln design in Tiudan, Tulungagung.',
    category: '3D Model & Dashboard',
    tags: ['Three.js', '3D Model', 'Dashboard', 'LKTIN 2026'],
    image: './assets/projects/ecokiln-live-hero.webp',
    link: 'https://eco-kiln-web3d.vercel.app',
    vibe: 'Environmental Precision',
    details: {
      problem: 'Traditional wood-fired kilns in Tiudan, Tulungagung release a lot of smoke and fine dust into the air nearby.',
      solution: 'A kiln design with a wet scrubber that cleans the smoke, shown as a 3D model you can turn and take apart, next to an emission dashboard.',
      impact: 'Made for the LKTIN Bamedan 2026 paper competition. The 3D model and the dashboard are online.',
      tech: ['Three.js', 'React', 'Tailwind CSS'],
    }
  },
  {
    id: 'si-mukti',
    title: 'SI-MUKTI',
    description: 'Prototype of a supply chain platform for marble and tile makers, with an interactive map and QR codes that show where a product comes from.',
    category: 'Prototype',
    tags: ['Next.js 14', 'Leaflet', 'PostGIS', 'QR Traceability'],
    image: './assets/projects/simukti-live-map.webp',
    link: 'https://si-mukti.vercel.app',
    vibe: 'Geospatial & Traceability',
    details: {
      problem: 'In the marble and tile industries of Tulungagung and Kebumen, deals, quality checks, and deliveries are mostly tracked by hand.',
      solution: 'A web prototype made by a team of four. It has a Leaflet map of the workshops, a concept for measuring material with AI, and certificates that can be checked with a QR code.',
      impact: 'Made for the LKTIN UNIMED 2026 paper competition. The prototype is online, so you can try the map and the QR certificate page.',
      tech: ['Next.js 14', 'TypeScript', 'Leaflet', 'NestJS', 'PostGIS', 'Tailwind CSS'],
    }
  },
  {
    id: 'pantrix',
    title: 'PANTRIX',
    description: 'A kitchen app that tracks what you have, warns you before food expires, and suggests recipes.',
    category: 'Mobile App Demo',
    tags: ['Flutter', 'Mobile UX', 'Gamification', 'Live Web Demo'],
    image: './assets/projects/pantrix-live-hero.webp',
    link: 'https://vinxy-id.github.io/Pantrix/',
    vibe: 'Gamified Utility',
    details: {
      problem: 'Food gets thrown away because people forget what they have, and typing every item into an app is tiring.',
      solution: 'A Flutter app that turns stocking the kitchen into a small game, with expiry reminders and recipe suggestions, plus a web demo.',
      impact: 'The web demo is online and shows pantry tracking, expiry alerts, and recipe suggestions.',
      tech: ['Flutter', 'Dart', 'HTML5/CSS3', 'Figma', 'Mobile UX Design'],
    }
  },
  {
    id: 'peerstack',
    title: 'PeerStack',
    description: 'A peer-mentoring concept for students in introductory programming courses.',
    category: 'Hackathon Concept',
    tags: ['React', 'Peer Mentoring', 'STACK 2026', 'Semifinalist'],
    image: './assets/projects/peerstack-landing.webp',
    link: 'https://github.com/Vinxy-id',
    vibe: 'Collaborative Developer EdTech',
    details: {
      problem: 'Programming students often get stuck on a bug outside class hours, with nobody around to ask.',
      solution: 'Students can share code, get comments on specific lines, and book time with a peer mentor.',
      impact: 'Reached the semifinals of STACK Hackathon 2026 (GDGoC ITB) with Team Mepet Deadline.',
      tech: ['React', 'TypeScript', 'Node.js', 'Monaco Editor', 'Tailwind CSS'],
    }
  },
  {
    id: 'eduboard',
    title: 'EduBoard AI',
    description: 'A learning dashboard that brings class results and assessments into one place.',
    category: 'Learning Dashboard',
    tags: ['React', 'Dashboard', 'INOVEST 2026'],
    image: './assets/projects/eduboard-mockup.webp',
    link: 'https://github.com/Vinxy-id',
    vibe: 'Adaptive Intelligence',
    details: {
      problem: 'Class results are often spread over many files, so teachers notice late when a student is falling behind.',
      solution: 'One dashboard with class analytics, alerts for students who may need help, and assessments.',
      impact: 'Presented at INOVEST 2026.',
      tech: ['React', 'TypeScript', 'Tailwind CSS', 'FastAPI', 'Chart.js'],
    }
  },
  {
    id: 'aqualux',
    title: 'AQUALUX',
    description: 'Client website for a swimming course in Malang, where visitors can compare programs, prices, and pool locations, then sign up through WhatsApp.',
    category: 'Client Website',
    tags: ['React 19', 'TypeScript', 'Tailwind CSS', 'WhatsApp Enrollment'],
    image: './assets/projects/aqualux-live-hero.webp',
    link: 'https://aqualux.my.id',
    vibe: 'Fluid Conversion',
    details: {
      problem: 'The course has private and regular classes, several age groups, and three hotel pools. Visitors needed one clear place to compare them before asking on WhatsApp.',
      role: 'A client project that I handled alone: talking with the client, design, coding, and putting the site online.',
      solution: 'A responsive one-page site with program choices by age, a price list, a map for each pool, and an FAQ. Its sign-up buttons lead to WhatsApp, so there is no long form to fill in.',
      challenge: 'Working alone meant every stage was a challenge: understanding what the client wanted, collecting photos and prices, making it work well on phones, building the path from choosing a program to WhatsApp, and getting the site online.',
      impact: 'The site is live and the client shares it with people interested in the course. I do not have sign-up numbers yet.',
      tech: ['React 19', 'TypeScript', 'Tailwind CSS v4', 'Vite', 'Framer Motion', 'Vercel'],
    }
  },
  {
    id: 'adhigana',
    title: 'Digital Frontier: The Logic Escape',
    description: 'A browser puzzle game that introduces new informatics students to algorithms.',
    category: 'Puzzle Game',
    tags: ['JavaScript', 'Logic Puzzles', 'Gamification', 'Freshmen Onboarding'],
    image: './assets/projects/digital-frontier-portal.webp',
    link: 'https://adhigana-studi-kasus.vercel.app',
    vibe: 'Algorithmic Escape',
    details: {
      problem: 'Orientation sessions often explain logic with slides, which is easy to forget.',
      solution: 'A game with four stages, where teams solve clues about algorithms to open the next gate.',
      impact: 'Made for the Adhigana 2026 orientation for new informatics students.',
      tech: ['JavaScript ES6+', 'HTML5 Canvas', 'CSS Glassmorphism'],
    }
  },
  {
    id: 'web-scm',
    title: 'E-SCM Marmer',
    description: 'Supply chain system for marble and onyx workshops in Tulungagung, with a product catalog, work orders, and demand forecasts.',
    category: 'Research Project',
    tags: ['Laravel 11', 'MySQL', 'Python ARIMA', 'Live VPS'],
    image: './assets/projects/scm-live-hero.webp',
    link: 'https://onyxtulungagung.id',
    vibe: 'Industrial E-Supply Chain',
    details: {
      problem: 'Marble and onyx workshops in Campurdarat work with uncertain stock, handwritten work orders, and seasonal demand that is hard to predict.',
      role: 'A lecturer’s BIMA research project that I joined as a student research assistant. I worked mainly on the front end and a teammate mainly on the back end, and we helped each other on both sides.',
      solution: 'A Laravel 11 system with a public product catalog, a board for tracking work in progress, and a Python service that forecasts demand.',
      challenge: 'Routing was the hardest part: some pages returned 404 and some links led to the wrong place. My teammate and I tracked the problems down and fixed them together.',
      impact: 'The site is live at https://onyxtulungagung.id. The next step is presenting it to two Tulungagung workshops, UD Cahaya Onix and UD Putra Abadi; they are not using it yet.',
      tech: ['Laravel 11', 'MySQL', 'Python FastAPI', 'ARIMA AI', 'Nginx VPS', 'Tailwind CSS'],
    }
  }
];

const PROOF = {
  wattpulse: { label: 'WattPulse AI', projectId: 'wattpulse' },
  ecokiln: { label: 'EcoKiln', projectId: 'ecokiln' },
  simukti: { label: 'SI-MUKTI', projectId: 'si-mukti' },
  pantrix: { label: 'PANTRIX', projectId: 'pantrix' },
  aqualux: { label: 'AQUALUX', projectId: 'aqualux' },
  adhigana: { label: 'The Logic Escape', projectId: 'adhigana' },
  scm: { label: 'E-SCM Marmer', projectId: 'web-scm' },
  motion: { label: 'Event bumpers', href: '#motion' },
  films: { label: 'Pantese & Pikiran', href: '#films' },
  dataStructures: { label: 'Data structures repo', href: 'https://github.com/Vinxy-id/StrukturData' },
  algorithms: { label: 'Algorithms repo', href: 'https://github.com/Vinxy-id/AlgoritmaPemrograman' },
};

export const SKILLS: Skill[] = [
  { name: 'UI Design & Prototyping', category: 'Design', proof: [PROOF.pantrix, PROOF.aqualux] },
  { name: 'Motion Design', category: 'Design', proof: [PROOF.motion] },
  { name: 'React / Next.js', category: 'Frontend', proof: [PROOF.wattpulse, PROOF.simukti, PROOF.aqualux] },
  { name: 'TypeScript', category: 'Frontend', proof: [PROOF.wattpulse, PROOF.simukti, PROOF.aqualux] },
  { name: 'Tailwind CSS', category: 'Frontend', proof: [PROOF.aqualux, PROOF.ecokiln, PROOF.scm] },
  { name: 'Flutter Web & Mobile', category: 'Frontend', proof: [PROOF.pantrix] },
  { name: 'PHP / Laravel', category: 'Backend', proof: [PROOF.scm] },
  { name: 'PostgreSQL & PostGIS', category: 'Backend', proof: [PROOF.simukti] },
  { name: 'Java', category: 'Backend', proof: [PROOF.dataStructures, PROOF.algorithms] },
  { name: 'Algorithms & Data Structures', category: 'Logic', proof: [PROOF.dataStructures, PROOF.adhigana] },
  { name: 'Interactive Maps', category: 'Logic', proof: [PROOF.simukti] },
  { name: 'Video Editing', category: 'Production', proof: [PROOF.films, PROOF.motion] },
  { name: 'Color Grading & Audio Sync', category: 'Production', proof: [PROOF.films] },
];

export const RESUME_CONTEXT = `
Alvin Widiantara (Vinxy-ID) is an Informatics student, web developer, designer, and short filmmaker based in Tulungagung, Indonesia.
Alvin is looking for a front-end internship.
As editor of the short film Pantese, Alvin won 1st Place at Embun Theater Festival 2024 and 2nd Place at Creative Visual Competition II (UBAYA, 2025).
Alvin builds web apps and interactive maps, and edits short films.

Key Featured Projects:
1. SI-MUKTI: Prototype of a supply chain platform for marble and tile makers, with an interactive map and QR certificates. Made by a team of four for LKTIN UNIMED 2026.
2. PANTRIX Smart Assistant: Gamified pantry & meal planning assistant app with expiry alerts and recipe suggestions, built in Flutter.
3. AQUALUX: Client website for a swimming course in Malang. Alvin handled it alone, from talking with the client to design, coding, and launch. Visitors compare programs and sign up through WhatsApp.
4. Digital Frontier: The Logic Escape: Interactive puzzle minigame designed for new informatics students' orientation (Adhigana 2026).
5. Web SCM Marmer Tulungagung: Supply chain system for marble and onyx workshops, made for a lecturer's BIMA research project. Alvin worked mainly on the front end with a teammate on the back end. The site is live, but the workshops are not using it yet.
6. Event motion graphics: Animated opening bumpers and stage screens for campus events, such as Pelatihan Jurnalistik 16 and the UKM MC Mahaswara workshop.

Skills:
- Design: UI Design, Figma, Motion Design
- Frontend: React, Next.js, Flutter, TypeScript, Tailwind CSS, HTML5/CSS3
- Backend & Data: Java, PHP/Laravel, PostgreSQL, PostGIS, REST APIs
- Production: Premiere Pro, After Effects, DaVinci Resolve, Motion Graphics

Contact:
- Email: alvinwdntr@gmail.com
- GitHub: https://github.com/Vinxy-id
- LinkedIn: https://www.linkedin.com/in/alvin-widiantara-041067360/
- Instagram: https://www.instagram.com/vinxy.tsx/
- TikTok: https://www.tiktok.com/@vinxy070
- CV Link: https://vinxy-id.github.io/assets/cv/Alvin_Widiantara_CV.pdf
`;

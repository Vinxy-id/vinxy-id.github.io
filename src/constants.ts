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
    category: 'Energy AI & SaaS',
    tags: ['Next.js 14', 'Gemini API', 'Hackathon', 'Permen ESDM 28/2016'],
    image: './assets/projects/wattpulse-dashboard.webp',
    link: 'https://wattpulse-ai.vercel.app',
    vibe: 'Industrial Decarbonization',
    details: {
      problem: 'Indonesian heavy manufacturing, cold storage, and metal workshops face kVARh penalty surcharges and higher WBP peak-hour electricity tariffs without automated schedule optimization.',
      role: 'Built by a three-person team for SENO Hackathon ITS 2026. I worked mainly on the front end, the proposal, and the business idea.',
      solution: 'A Next.js dashboard with a load-shifting simulator and a capacitor payback calculator, plus a FastAPI back end written to read bill photos with the Gemini API.',
      challenge: 'Three things were hard for me: making the dashboard and charts easy to read, connecting the interface to the back end and the AI results, and working out the business model for the proposal.',
      impact: 'The demo is live on Vercel and runs on three sample business profiles, so visitors can explore the dashboard and simulator. Reading a real bill is not connected in the live version yet.',
      tech: ['Next.js 14', 'TypeScript', 'Tailwind CSS', 'Recharts', 'FastAPI', 'Gemini API', 'Vercel'],
    }
  },
  {
    id: 'ecokiln',
    title: 'EcoKiln Venturi Tiudan',
    description: 'Digital Twin 3D CAD & Smart CleanTech IoT system reducing pottery kiln particulate emissions with real-time DLH geospatial monitoring.',
    category: 'Digital Twin & CleanTech',
    tags: ['Digital Twin 3D', 'IoT Telemetry', 'CleanTech', 'LKTIN 2026'],
    image: './assets/projects/ecokiln-live-hero.webp',
    link: 'https://eco-kiln-web3d.vercel.app',
    vibe: 'Environmental Precision',
    details: {
      problem: 'Traditional wood-fired pottery kilns in Tiudan, Tulungagung produce heavy particulate emissions (PM2.5/PM10) that exceed national ambient air standards and degrade local air quality.',
      solution: 'Developed an innovative eco-kiln integrated with a Venturi wet scrubber, a 3D Digital Twin exploded CAD assembly, and a real-time DLH geospatial emission telemetry dashboard.',
      impact: 'Authored for LKTIN Bamedan 2026; the live demo presents the 3D kiln assembly alongside an emission monitoring dashboard.',
      tech: ['Three.js 3D', 'Digital Twin', 'IoT ESP32', 'React SCADA', 'Tailwind CSS'],
    }
  },
  {
    id: 'si-mukti',
    title: 'SI-MUKTI Rantai Pasok',
    description: 'Integrated multi-stakeholder supply chain platform with Web-GIS mapping, volumetric AI analysis, and smart contracts for quarry minerals.',
    category: 'Spatial Logistics & Web-GIS',
    tags: ['Leaflet Web-GIS', 'PostGIS', 'Smart Contract', 'QR Manifest'],
    image: './assets/projects/simukti-live-map.webp',
    link: 'https://si-mukti.vercel.app',
    vibe: 'Geospatial & Traceability',
    details: {
      problem: 'In the Kebumen & Tulungagung traditional tile and marble industries, supply chain transactions were opaque, quality control lacked digital certification, and logistics tracking was entirely manual.',
      solution: 'Prototyped in a four-person team: a platform concept combining Leaflet Web-GIS spatial monitoring, volumetric AI raw-material analysis, and blockchain-inspired smart contract certification with QR traceability.',
      impact: 'Created for LKTIN UNIMED 2026; the live platform brings the supply chain map, material analysis, and QR traceability into one place.',
      tech: ['React 19', 'Leaflet Web-GIS', 'PostgreSQL PostGIS', 'Python AI', 'Tailwind CSS'],
    }
  },
  {
    id: 'pantrix',
    title: 'PANTRIX Smart Kitchen Assistant',
    description: 'Gamified kitchen inventory management and procedural recipe assistant with expiry alert pipelines.',
    category: 'Gamified Mobile UX',
    tags: ['Flutter', 'Mobile UX', 'Gamification', 'Live Web Demo'],
    image: './assets/projects/pantrix-live-hero.webp',
    link: 'https://vinxy-id.github.io/Pantrix/',
    vibe: 'Gamified Utility',
    details: {
      problem: 'Household food waste accounts for substantial financial loss, while standard grocery and meal tracking apps suffer from tedious manual data entry, clinical interfaces, and quick user drop-off.',
      solution: 'Engineered a high-fidelity interaction system featuring dynamic pantry gamification, expiry alert pipelines, and smart recipe generation with a live interactive web app.',
      impact: 'Released as a live interactive web demo covering pantry tracking, expiry alerts, and recipe suggestions.',
      tech: ['Flutter', 'Dart', 'HTML5/CSS3', 'Figma', 'Mobile UX Design'],
    }
  },
  {
    id: 'peerstack',
    title: 'PeerStack GDGOC ITB',
    description: 'Asynchronous code-review and structured peer-mentoring platform resolving off-class debugging deadlocks for engineering students.',
    category: 'Hackathon & DevTools',
    tags: ['React', 'WebRTC', 'Monaco Editor', 'STACK 2026 GDGOC ITB'],
    image: './assets/projects/peerstack-landing.webp',
    link: 'https://github.com/Vinxy-id',
    vibe: 'Collaborative Developer EdTech',
    details: {
      problem: 'Computer science students face insurmountable deadlocks during late-night off-class debugging, where asynchronous communication lacks context and immediate mentoring is unavailable.',
      solution: 'Engineered PeerStack for STACK 2026 Hackathon (GDGOC ITB), featuring interactive code-diff annotations, live syntax diagnostic triage, and peer-mentoring scheduling.',
      impact: 'Submitted for STACK 2026 Case 1 (Smarter Campus and Learning); combines code-diff annotations with peer-mentoring scheduling in one workflow.',
      tech: ['React', 'TypeScript', 'Node.js', 'Monaco Editor', 'Tailwind CSS'],
    }
  },
  {
    id: 'eduboard',
    title: 'EduBoard AI',
    description: 'Adaptive institutional learning management system integrating automated cohort performance analytics and personalized curriculum delivery.',
    category: 'EdTech & Adaptive AI',
    tags: ['React', 'AI Analytics', 'LMS Architecture', 'INOVEST 2026'],
    image: './assets/projects/eduboard-mockup.webp',
    link: 'https://github.com/Vinxy-id',
    vibe: 'Adaptive Intelligence',
    details: {
      problem: 'Educational institutions struggle with fragmented academic reporting and delayed intervention for at-risk students across vocational and university programs.',
      solution: 'Created EduBoard AI for INOVEST 2026, delivering unified cohort analytics, proactive academic anomaly alerts, and dynamic modular assessments.',
      impact: 'Presented at INOVEST 2026; brings cohort analytics, academic anomaly alerts, and modular assessments into one dashboard.',
      tech: ['React', 'TypeScript', 'Tailwind CSS', 'FastAPI', 'Chart.js'],
    }
  },
  {
    id: 'aqualux',
    title: 'AQUALUX Platform',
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
    description: 'Interactive case-study web minigame designed for freshmen orientation featuring algorithmic problem-solving.',
    category: 'Technical Game',
    tags: ['JavaScript', 'Logic Puzzles', 'Gamification', 'Freshmen Onboarding'],
    image: './assets/projects/digital-frontier-portal.webp',
    link: 'https://adhigana-studi-kasus.vercel.app',
    vibe: 'Algorithmic Escape',
    details: {
      problem: 'Traditional collegiate orientations convey core computational logic through passive slides, resulting in low comprehension and student fatigue.',
      solution: 'Created an interactive 4-stage logic puzzle minigame where teams decipher algorithmic clues and simulated security gates in real time.',
      impact: 'Built for the Adhigana 2026 freshmen orientation; teams work through four puzzle stages by decoding algorithmic clues.',
      tech: ['JavaScript ES6+', 'HTML5 Canvas', 'CSS Glassmorphism'],
    }
  },
  {
    id: 'web-scm',
    title: 'E-SCM Marmer Tulungagung',
    description: 'Integrated digital supply chain system for marble and onyx workshops in Tulungagung, with ARIMA demand forecasting, a multi-filter catalog, and production work order management.',
    category: 'Enterprise SCM & Cloud',
    tags: ['Laravel 11', 'MySQL', 'Python ARIMA', 'Live VPS'],
    image: './assets/projects/scm-live-hero.webp',
    link: 'https://onyxtulungagung.id',
    vibe: 'Industrial E-Supply Chain',
    details: {
      problem: 'Marble and onyx workshops in Campurdarat face uncertain raw material stock, handwritten work orders, unmeasured residual waste, and seasonal demand swings with no way to forecast them.',
      role: 'A lecturer’s BIMA research project that I joined as a student research assistant. I worked mainly on the front end and a teammate mainly on the back end, and we helped each other on both sides.',
      solution: 'The system runs on Laravel 11, with a Python ARIMA microservice connected over REST for demand forecasting, Kanban tracking for work in progress, and a public e-commerce catalog.',
      challenge: 'Routing was the hardest part: some pages returned 404 and some links led to the wrong place. My teammate and I tracked the problems down and fixed them together.',
      impact: 'The site is live at https://onyxtulungagung.id. The next step is presenting it to two Tulungagung workshops, UD Cahaya Onix and UD Putra Abadi; they are not using it yet.',
      tech: ['Laravel 11', 'MySQL', 'Python FastAPI', 'ARIMA AI', 'Nginx VPS', 'Tailwind CSS'],
    }
  },
  {
    id: 'creative-motion',
    title: 'Cinematic & Motion Visuals',
    description: 'Dynamic video production, motion graphics, and commercial teasers tailored for digital storytelling.',
    category: 'Creative',
    tags: ['After Effects', 'Premiere Pro', 'Motion Design', 'Color Grading'],
    image: './assets/projects/motion-bumper.webp',
    video: './assets/projects/motion-bumper.mp4',
    clips: [
      { name: 'jurnalistik', title: 'Pelatihan Jurnalistik 16', event: 'Journalism training', featured: true },
      { name: 'ukm-mc', title: 'Workshop dan Diklat', event: 'UKM MC Mahaswara', featured: true },
      { name: 'mc-countdown', title: 'Stage Countdown', event: 'UKM MC Mahaswara' },
      { name: 'mc-inaugurasi', title: 'Inagurasi Abirama 27', event: 'UKM MC Mahaswara' },
      { name: 'teater-embun', title: 'Orientasi Keanggotaan', event: 'UKM Teater Embun' },
      { name: 'teater-talkshow', title: 'Talkshow', event: 'UKM Teater Embun' },
      { name: 'aicademy', title: 'AIcademy Goes to Campus', event: 'Universitas Bhinneka PGRI' },
      { name: 'infortrix', title: 'Workshop Competition', event: 'Informatics student event' },
    ],
    vibe: 'Cinematic Rhythm',
    details: {
      problem: 'Digital content needs immediate visual impact within seconds to maintain viewer retention in high-velocity social environments.',
      solution: 'Produced fast-paced video edits with synced sound design, custom kinetic typography, and calibrated LUTs for commercial and community campaigns.',
      impact: 'Produced for creative and academic events, covering editing, sound sync, kinetic typography, and color grading.',
      tech: ['Adobe Premiere Pro', 'After Effects', 'DaVinci Resolve', 'Illustrator'],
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
  motion: { label: 'Motion Visuals', projectId: 'creative-motion' },
  films: { label: 'Pantese & Pikiran', href: '#films' },
  dataStructures: { label: 'Data structures repo', href: 'https://github.com/Vinxy-id/StrukturData' },
  algorithms: { label: 'Algorithms repo', href: 'https://github.com/Vinxy-id/AlgoritmaPemrograman' },
};

export const SKILLS: Skill[] = [
  { name: 'UI/UX Design & Prototyping', category: 'Design', proof: [PROOF.pantrix, PROOF.aqualux] },
  { name: 'Motion Design', category: 'Design', proof: [PROOF.motion] },
  { name: 'React / Next.js', category: 'Frontend', proof: [PROOF.wattpulse, PROOF.simukti, PROOF.aqualux] },
  { name: 'TypeScript', category: 'Frontend', proof: [PROOF.wattpulse, PROOF.simukti, PROOF.aqualux] },
  { name: 'Tailwind CSS', category: 'Frontend', proof: [PROOF.aqualux, PROOF.ecokiln, PROOF.scm] },
  { name: 'Flutter Web & Mobile', category: 'Frontend', proof: [PROOF.pantrix] },
  { name: 'PHP / Laravel', category: 'Backend', proof: [PROOF.scm] },
  { name: 'PostgreSQL & PostGIS', category: 'Backend', proof: [PROOF.simukti] },
  { name: 'Java', category: 'Backend', proof: [PROOF.dataStructures, PROOF.algorithms] },
  { name: 'Algorithms & Data Structures', category: 'Logic', proof: [PROOF.dataStructures, PROOF.adhigana] },
  { name: 'Geospatial Web-GIS', category: 'Logic', proof: [PROOF.simukti] },
  { name: 'Video Editing', category: 'Production', proof: [PROOF.films, PROOF.motion] },
  { name: 'Color Grading & Audio Sync', category: 'Production', proof: [PROOF.motion] },
];

export const RESUME_CONTEXT = `
Alvin Widiantara (Vinxy-ID) is an Informatics student, web developer, designer, and short filmmaker based in Tulungagung, Indonesia.
As editor of the short film Pantese, Alvin won 1st Place at Embun Theater Festival 2024 and 2nd Place at Creative Visual Competition II (UBAYA, 2025).
Alvin builds web apps and interactive maps, and edits short films.

Key Featured Projects:
1. SI-MUKTI Rantai Pasok: Multi-stakeholder supply chain platform combining Web-GIS geospatial mapping, AI volumetric analysis, and smart contracts for traditional industries (LKTIN UNIMED 2026).
2. PANTRIX Smart Assistant: Gamified pantry & meal planning assistant app with expiry alerts and recipe suggestions, built in Flutter.
3. AQUALUX: Client website for a swimming course in Malang. Alvin handled it alone, from talking with the client to design, coding, and launch. Visitors compare programs and sign up through WhatsApp.
4. Digital Frontier: The Logic Escape: Interactive puzzle minigame designed for new informatics students' orientation (Adhigana 2026).
5. Web SCM Marmer Tulungagung: Supply chain system for marble and onyx workshops, made for a lecturer's BIMA research project. Alvin worked mainly on the front end with a teammate on the back end. The site is live, but the workshops are not using it yet.
6. Cinematic & Motion Visuals: Commercial teasers, short-form reels, and brand identity showreels.

Skills:
- Design: UI/UX, Design Systems, Figma, Wireframing, Motion Design
- Frontend: React, Next.js, Flutter, TypeScript, Tailwind CSS, HTML5/CSS3
- Backend & Data: Java, PHP/Laravel, PostgreSQL, PostGIS, Python AI, REST APIs
- Production: Premiere Pro, After Effects, DaVinci Resolve, Motion Graphics

Contact:
- Email: alvinwdntr@gmail.com
- GitHub: https://github.com/Vinxy-id
- LinkedIn: https://www.linkedin.com/in/alvin-widiantara-041067360/
- Instagram: https://www.instagram.com/vinxy.tsx/
- TikTok: https://www.tiktok.com/@vinxy070
- CV Link: https://vinxy-id.github.io/assets/cv/Alvin_Widiantara_CV.pdf
`;

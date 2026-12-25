/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Project, Skill } from './types';

export const PROJECTS: Project[] = [
  {
    id: 'wattpulse',
    title: 'WattPulse AI',
    description: 'Indonesian B2B SaaS platform for automatic industrial electricity tariff audits, Permen ESDM No. 28/2016 compliance, multimodal Gemini 3.8 Flash bill OCR, and 24h peak-load shifting simulation.',
    category: 'Energy AI & SaaS',
    tags: ['Next.js 15', 'Gemini 3.8 Flash', 'B2B SaaS', 'Permen ESDM 28/2016'],
    image: './assets/projects/wattpulse-dashboard.webp',
    link: 'https://wattpulse-ai.vercel.app',
    vibe: 'Industrial Decarbonization',
    details: {
      problem: 'Indonesian heavy manufacturing, cold storage, and metal workshops face kVARh penalty surcharges and higher WBP peak-hour electricity tariffs without automated schedule optimization.',
      solution: 'Engineered WattPulse AI with Gemini 3.8 Flash multimodal OCR bill ingestion, 24-hour load shifting simulation, and automated capacitor bank ROI payback modeling.',
      impact: 'Live on Vercel; users can scan a bill, simulate shifting load away from peak hours, and check tariffs against Permen ESDM No. 28/2016.',
      tech: ['Next.js 15', 'TypeScript', 'Tailwind CSS', 'Gemini 3.8 Flash', 'Chart.js', 'Vercel'],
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
    image: './assets/projects/peerstack-preview.webp',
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
    description: 'Responsive web platform and enrollment flow for an athletic swimming academy with interactive curriculum selectors and direct WhatsApp registration.',
    category: 'Production Web',
    tags: ['React 19', 'TypeScript', 'Tailwind CSS', 'WhatsApp Enrollment'],
    image: './assets/projects/aqualux-live-hero.webp',
    link: 'https://aqualux-delta.vercel.app',
    vibe: 'Fluid Conversion',
    details: {
      problem: 'Athletic training academies face low digital conversions due to cluttered registration forms and poor mobile responsive layouts.',
      solution: 'Designed and implemented a high-performance landing experience with interactive program selectors, seamless WhatsApp direct lead routing, and audited SEO tags.',
      impact: 'Live on Vercel; visitors can compare swimming programs and continue straight to WhatsApp to ask or enroll.',
      tech: ['React 19', 'TypeScript', 'Tailwind CSS v4', 'Vite', 'Framer Motion', 'Vercel'],
    }
  },
  {
    id: 'adhigana',
    title: 'Digital Frontier: The Logic Escape',
    description: 'Interactive case-study web minigame designed for freshmen orientation featuring algorithmic problem-solving.',
    category: 'Technical Game',
    tags: ['JavaScript', 'Logic Puzzles', 'Gamification', 'Freshmen Onboarding'],
    image: './assets/projects/adhigana.webp',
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
    description: 'Sistem informasi rantai pasok digital terpadu klaster IKM Marmer & Onyx Tulungagung dengan integrasi forecasting ARIMA, katalog multi-filter, dan manajemen SPK produksi.',
    category: 'Enterprise SCM & Cloud',
    tags: ['Laravel 11', 'PostgreSQL', 'Python ARIMA', 'Live VPS'],
    image: './assets/projects/scm-live-hero.webp',
    link: 'https://onyxtulungagung.id',
    vibe: 'Industrial E-Supply Chain',
    details: {
      problem: 'Sentra IKM Marmer & Onix Campurdarat menghadapi ketidakpastian stok bahan baku, pencatatan SPK manual, limbah residu yang tidak terukur, dan fluktuasi permintaan musiman tanpa prediksi analitik.',
      solution: 'Membangun arsitektur E-SCM berbasis Laravel 11, integrasi REST API microservice Python ARIMA untuk peramalan permintaan, pelacakan WIP SPK Kanban, dan katalog e-commerce publik.',
      impact: 'Diterapkan secara nyata di sentra IKM Tulungagung (UD Cahaya Onix & UD Putra Abadi); live di VPS DomaiNesia dengan sertifikasi SSL HTTPS di https://onyxtulungagung.id.',
      tech: ['Laravel 11', 'PostgreSQL', 'Python FastAPI', 'ARIMA AI', 'Nginx VPS', 'Tailwind CSS'],
    }
  },
  {
    id: 'creative-motion',
    title: 'Cinematic & Motion Visuals',
    description: 'Dynamic video production, motion graphics, and commercial teasers tailored for digital storytelling.',
    category: 'Creative',
    tags: ['After Effects', 'Premiere Pro', 'Motion Design', 'Color Grading'],
    image: './assets/adobe.jpeg',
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
  { name: 'PostgreSQL & PostGIS', category: 'Backend', proof: [PROOF.simukti, PROOF.scm] },
  { name: 'Java', category: 'Backend', proof: [PROOF.dataStructures, PROOF.algorithms] },
  { name: 'Algorithms & Data Structures', category: 'Logic', proof: [PROOF.dataStructures, PROOF.adhigana] },
  { name: 'Geospatial Web-GIS', category: 'Logic', proof: [PROOF.simukti] },
  { name: 'Video Editing', category: 'Production', proof: [PROOF.films, PROOF.motion] },
  { name: 'Color Grading & Audio Sync', category: 'Production', proof: [PROOF.motion] },
];

export const RESUME_CONTEXT = `
Alvin Widiantara (Vinxy-ID) is an Informatics student, Creative Technologist, and UI/UX Architect based in Tulungagung, Indonesia.
He won 2nd Place (Juara 2) in the Short Film category at Creative Visual Competition II (UBAYA, 2025).
His superpower is the intersection of high-fidelity aesthetic sensation and deep technical engineering logic.

Key Featured Projects:
1. SI-MUKTI Rantai Pasok: Multi-stakeholder supply chain platform combining Web-GIS geospatial mapping, AI volumetric analysis, and smart contracts for traditional industries (LKTIN UNIMED 2026).
2. PANTRIX Smart Assistant: Gamified pantry & meal planning assistant app with expiry alerts and recipe suggestions, built in Flutter.
3. AQUALUX Platform: Premier swimming academy web app with interactive program selectors and direct WhatsApp enrollment.
4. Digital Frontier: The Logic Escape: Interactive puzzle minigame designed for new informatics students' orientation (Adhigana 2026).
5. Web SCM Marmer Tulungagung: Full-scale supply chain management system with real-time inventory tracking for marble quarrying.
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
- CV Link: https://drive.google.com/file/d/1vb6B6eImfRekznyv7Lk09GXOaYVk4aG0/view?usp=drive_link
`;

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { GoogleGenAI } from "@google/genai";
import { RESUME_CONTEXT, PROJECTS, SKILLS } from "../constants";
import { ChatMessage } from "../types";

let aiInstance: GoogleGenAI | null = null;

export const getGemini = async () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  if (!aiInstance) {
    // Downloaded only when a key is configured, so offline mode never pays for the SDK
    const { GoogleGenAI } = await import("@google/genai");
    aiInstance = new GoogleGenAI({ apiKey });
  }
  return aiInstance;
};

// Intelligent offline assistant response when API key is unavailable or fails
function getOfflineAnswer(query: string): string {
  const q = query.toLowerCase();

  if (q.includes("si-mukti") || q.includes("mukti") || q.includes("gis") || q.includes("genteng") || q.includes("rantai pasok")) {
    return "SI-MUKTI is a prototype of a supply chain platform for marble and tile makers in Tulungagung and Kebumen. It has an interactive map made with Leaflet and certificates that can be checked with a QR code. Alvin made it in a team of four for LKTIN UNIMED 2026.";
  }

  if (q.includes("cvc") || q.includes("award") || q.includes("lomba") || q.includes("competition") || q.includes("winner") || q.includes("juara")) {
    return "Alvin's awards: 1st Place Creative Video at Eco Culture 2026 (UIN SATU Tulungagung), 4th Place at National Business Case BMNC 2026 (FEB UNAIR), Semifinalist at STACK Hackathon 2026 (GDGoC ITB), 2nd Place Short Film at Creative Visual Competition II 2025 (UBAYA), 1st Place Short Film at Embun Theater Festival 2024, and Best Actor & Best Script at Inhum Dhipotion Showcase 2024.";
  }

  if (q.includes("pantrix")) {
    return "PANTRIX is a gamified kitchen inventory & meal assistant app built in Flutter. It features fluid interaction design, expiry alerts, and procedural recipe generation.";
  }

  if (q.includes("aqualux") || q.includes("renang") || q.includes("swim") || q.includes("landing")) {
    return "AQUALUX is a client website for a swimming course in Malang, built with React 19, TypeScript, and Tailwind CSS. Alvin handled it alone, from talking with the client to design, coding, and launch. Visitors can compare programs and sign up through WhatsApp.";
  }

  if (q.includes("adhigana") || q.includes("game") || q.includes("minigame") || q.includes("logic")) {
    return "Digital Frontier: The Logic Escape is an interactive web minigame built for freshmen informatics orientation (Adhigana 2026), featuring algorithmic problem-solving and simulated security logic checkpoints.";
  }

  if (q.includes("skill") || q.includes("kemampuan") || q.includes("stack") || q.includes("tech")) {
    return "Alvin mainly works on the front end with React, Next.js, TypeScript, and Tailwind CSS. Alvin has also used Flutter, PHP/Laravel, Java, and PostgreSQL/PostGIS, designs in Figma, and edits video.";
  }

  if (q.includes("intern") || q.includes("magang")) {
    return "Yes, Alvin is looking for a front-end internship. Alvin builds with React, Next.js, TypeScript, and Tailwind CSS; the client website AQUALUX is a good example. To talk about an opening, email alvinwdntr@gmail.com.";
  }

  if (q.includes("contact") || q.includes("hubungi") || q.includes("hire") || q.includes("email") || q.includes("cv")) {
    return "You can reach Alvin directly via email at alvinwdntr@gmail.com, on LinkedIn at https://www.linkedin.com/in/alvin-widiantara-041067360/, or download his CV from the button on the top section!";
  }

  if (q.includes("who") || q.includes("siapa") || q.includes("about") || q.includes("tentang") || q.includes("alvin")) {
    return "Alvin Widiantara (Vinxy-ID) is an Informatics student, web developer, designer, and short filmmaker based in Tulungagung, Indonesia, and is looking for a front-end internship. Alvin builds web apps and interactive maps, and edited Pantese, a short film that won 1st Place at Embun Theater Festival 2024 and 2nd Place at Creative Visual Competition II 2025.";
  }

  return "I'm Alvin's virtual collaborator! I can share details on Alvin's featured projects (SI-MUKTI, PANTRIX, AQUALUX, Digital Frontier), his technical stack (React, Flutter, PostGIS, UI/UX), or connect you directly with him. What would you like to know?";
}

export const chatWithAssistant = async (history: ChatMessage[], message: string) => {
  const systemInstruction = `
    You are Alvin Widiantara's Virtual Assistant.
    Your tone is professional, technical, yet creative, confident, and approachable.
    You answer questions about Alvin's work, experience, skills, and projects using the context provided.
    Context: ${RESUME_CONTEXT}
    Never use unicode emojis in your responses. Keep responses clean, concise, and structured.
  `;

  try {
    const ai = await getGemini();
    if (!ai) {
      // Provide intelligent offline response
      return getOfflineAnswer(message);
    }

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [
        ...history.map(m => ({
          role: m.role === 'assistant' ? 'model' : 'user',
          parts: [{ text: m.content }]
        })),
        { role: 'user', parts: [{ text: message }] }
      ],
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    return response.text || getOfflineAnswer(message);
  } catch (error) {
    console.warn("Gemini API fallback to offline logic:", error);
    return getOfflineAnswer(message);
  }
};

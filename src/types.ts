/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Project {
  id: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
  image: string;
  /** Short silent loop shown in place of the image */
  video?: string;
  /** Silent loops shown in the case study instead of the single picture; the featured ones are larger */
  clips?: { name: string; title: string; event: string; featured?: boolean }[];
  link?: string;
  vibe: string;
  details: {
    problem: string;
    /** What Alvin did, for team projects */
    role?: string;
    solution: string;
    /** The hardest part and how it was solved */
    challenge?: string;
    impact: string;
    tech: string[];
  };
}

export interface Skill {
  name: string;
  /** Where the skill was used: a project id opens its case study, an href opens a page or section */
  proof: { label: string; projectId?: string; href?: string }[];
  category: 'Design' | 'Frontend' | 'Backend' | 'Logic' | 'Production';
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

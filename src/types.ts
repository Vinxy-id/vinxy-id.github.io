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
  link?: string;
  vibe: string;
  details: {
    problem: string;
    solution: string;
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

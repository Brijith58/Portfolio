/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  tags: string[];
  metrics: { label: string; value: string }[];
  description: string;
  details: string[]; // detailed features for case study modal
  architecture?: string[]; // step-by-step pipeline or system flow
  links?: { label: string; url: string }[];
}

export interface SkillCategory {
  title: string;
  items: string[];
}

export interface TimelineItem {
  year: string;
  role: string;
  organization: string;
  description: string;
  achievements?: string[];
}

export interface Publication {
  title: string;
  conference: string;
  publisher: string;
  year: string;
  link?: string;
  bullets: string[];
}


/**
 * Page Metadata Configuration
 * 
 * Centralized SEO metadata for all static pages. Single source of truth
 * for titles and descriptions to ensure consistency across the site.
 * 
 * Usage:
 * ```astro
 * ---
 * import BaseLayout from '../layouts/BaseLayout.astro';
 * import SEO from '../components/SEO.astro';
 * import { pagesConfig } from '../pages.config';
 * ---
 * 
 * <BaseLayout>
 *   <SEO 
 *     slot="head"
 *     title={pagesConfig.projects.title}
 *     description={pagesConfig.projects.description}
 *   />
 *   <!-- Page content -->
 * </BaseLayout>
 * ```
 * 
 * @module pages.config
 */

/**
 * Page metadata interface
 */
interface PageMeta {
  /** Page title (used in browser tab and SEO) */
  title: string;
  
  /** Page description (used in meta tags and SEO) */
  description: string;
  
  /** Page heading (displayed as h1, optional - defaults to title) */
  heading?: string;
  
  /** Page intro text (displayed below heading, optional) */
  intro?: string;
}

/**
 * Pages configuration object
 * 
 * Contains metadata for all static pages. Dynamic pages (like individual
 * project or article pages) generate their own metadata from content.
 */
export const pagesConfig = {
  /**
   * Home page (/)
   * Note: Home page uses siteConfig for title/description as it represents the site itself
   */
  home: {
    title: 'Home',
    description: 'Full-stack developer building six AI engineering projects in public, each written up with its eval results and what it costs to run.',
  },
  
  /**
   * Projects listing page (/projects)
   */
  projects: {
    title: 'Projects - Case Studies',
    description: 'Case studies of what I\'ve built: the problem, the decision that mattered, and how I know it worked, including eval scores and cost per task for the AI projects.',
    heading: 'Projects',
    intro: 'Each case study follows the same arc: what was broken, what I built, and how I know it worked. For the AI projects, that proof is a hand-built test set, a score, and the cost per task. The Epic Collection Guide runs alongside them: a live product where each AI technique gets tried on real data, starting from a version with no AI at all.',
  },
  
  /**
   * Decisions listing page (/decisions)
   */
  decisions: {
    title: 'Decisions - Architectural & Technical Choices',
    description: 'Decision records from my projects: the main architectural call in each, the alternatives I considered, and why I chose what I did.',
    heading: 'Decisions',
    intro: 'One record per project: the architectural call that mattered most, the context it was made in, the alternatives I considered, and the reasoning behind the choice.',
  },
  
  /**
   * About page (/about), added in setup guide Step 6. The copy itself is
   * in src/data/about.md; the Journey timeline follows it on the same page.
   */
  about: {
    title: 'About',
    description: 'Full-stack developer, 25 years in legal data systems, now putting AI to work and measuring whether it helps.',
  },

  /**
   * Journey section of /about. The separate /journey page was merged into
   * About in Step 6; only heading and intro are used now.
   */
  journey: {
    title: 'Journey - Career Timeline',
    description: 'From 25 years in litigation support to Rails development and AI engineering: the milestones, transitions, and lessons along the way.',
    heading: 'Journey',
    intro: 'The same story at a glance: the milestones, transitions, and things I learned, newest first.',
  },
  
  /**
   * Writing/blog listing page (/writing)
   */
  writing: {
    title: 'Writing - Building in Public',
    description: 'Notes from building six AI engineering projects and the Epic Collection Guide in public: what I built, what broke, and what I learned, numbers included.',
    heading: 'Writing',
    intro: 'A running log of building in public: what I\'m working on, what broke along the way, and what I learned from it, plus the occasional tangent. The finished results live on the Projects page; this is how they got made.',
  },

  /**
   * Uses/tools page (/uses)
   */
  uses: {
    title: 'Uses - Tools & Environment',
    description: 'The tools and setup I use for development and AI engineering work.',
    heading: 'Uses',
    intro: 'What I build with right now. AI coding agents do much of the typing; the rest of this list is how I steer them, check their work, and ship it.',
  },
  
  /**
   * Contact page (/contact)
   */
  contact: {
    title: 'Contact - Get in Touch',
    description: 'Get in touch about AI engineering, forward deployed roles, or building something together.',
    heading: 'Let\'s Talk',
  },
} as const;

/**
 * Type export for the pages configuration
 */
export type PagesConfig = typeof pagesConfig;

/**
 * Type export for a single page metadata
 */
export type PageConfig = PageMeta;

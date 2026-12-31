# Claude Code Configuration for JMJ Cloud Website

This file contains instructions and context for Claude Code (or any AI assistant) working on this project.

## Project Overview

This is the JMJ Cloud company website - a static site built with Astro 5.16.6, deployed automatically to GitHub Pages. The site showcases Oracle ERP consulting services, project case studies, team information, and blog content.

**Live Site**: https://jmjcloud.com

## Design System

This site has a companion design system in **Claude Design** ("JMJ Cloud Design System"),
extracted directly from `src/styles/global.css` and the component library. It is the
documented, visual source of truth for the brand: colors, type, spacing, and the core
components (buttons, tags, forms, cards, header, footer, chat, hero).

**When building or restyling any UI in this repo:**

1. Invoke the `/jmj-cloud-design` skill first. It loads the brand tokens and the
   non-negotiable rules (dark theme, single electric-cyan accent `#00d4ff`, JetBrains
   Mono for headings/UI labels, IBM Plex Sans for body, the `.glow-border` hover, honeypot
   fields on intake forms, and no em dashes). The skill is account-global, so it is
   available from any session.
2. Reference the design tokens (`var(--accent-primary)`, `var(--space-4)`, etc.) defined
   in `src/styles/global.css`. Never hardcode hex values or font stacks.

**Keeping it in sync:** the design system's `tokens.css` mirrors `src/styles/global.css`.
If you change a token here (a color, a font, a spacing value), the design system is now
stale. Flag it, and re-sync `tokens.css` to the Claude Design project via the DesignSync
tool so the two do not drift. The design system is a reference/prototyping surface, not a
live library the site imports from.

## Project-Specific Context

### Content Collections

**Projects** (`src/content/projects/`):
```yaml
title: string
metaTitle: string (optional)    # Search result title, max 48 characters; set it when the title is longer
status: "Active" | "Completed"
year: number (optional)
summary: string
description: string (optional)  # Search result description, max 160 characters
technologies: string[]
industry: string
metrics: string[]
featured: boolean  # Shows on home page
order: number      # Display order (lower = first)
```

**Blog Posts** (`src/content/blog/`):
```yaml
title: string
metaTitle: string (optional)    # Search result title, max 48 characters; set it when the title is longer
date: date
author: string (default: "JMJ Cloud")
tags: string[]
summary: string
description: string (optional)  # Search result description, max 160 characters
updated: date (optional)        # Set when the content changes; shown to readers and in the sitemap
draft: boolean (default: false)
```

Use a person's name as `author` when you can. Names listed in `src/lib/site.ts` get a bio and
author details in structured data; "JMJ Cloud" does not.

**AI Services** (`src/content/services/`): pages under `/ai-for-oracle/`. The title is a buyer's
question, `answer` replies to it in 40 to 60 words, and every `proof` figure links to a published
page that supports it. See `src/content/config.ts` for the fields.

### Important Conventions

1. **No Netlify References**: This project uses GitHub Pages exclusively. Do not add or reference Netlify.

2. **Git Commit Messages**: Follow conventional commit format:
   ```
   feat: Add new feature
   fix: Fix bug
   docs: Update documentation
   style: Format/styling changes
   refactor: Code refactoring
   ```

3. **Featured Projects**: Only 3 projects with `featured: true` appear on home page, sorted by `order` field (ascending).

4. **Status Values**: Projects must use "Active" or "Completed" (enforced by Zod schema).

5. **Images**: Static assets go in `public/` directory (e.g., `public/images/`, `public/favicon.png`). Everything there is public, so check screenshots for client names first.

6. **No Em Dashes**: Never use em dashes (—) in content. Replace with appropriate punctuation:
   - `**Bold Heading** —` → `**Bold Heading:**` (colon for introductions)
   - `word — elaboration` → `word, elaboration` (comma for mid-sentence)
   - `concept — list` → `concept:` (colon before lists)
   - `thought — new idea` → `thought. New idea` (period for separate thoughts)
   - `term — definition` → `term (definition)` (parentheses for asides)

7. **Internal Links**: End them with a slash (`/contact/`, `/blog/my-post/`). Without it, every visit goes through a redirect.

### Search and AI Answers

- `src/lib/site.ts` holds the company description. Keep it identical on LinkedIn, Clutch, G2 and other profiles.
- `src/lib/schema.ts` builds the structured data. Only describe what the page shows.
- `src/lib/contactPrompt.ts` picks the contact prompt at the end of articles and case studies from their tags or technologies.

### Common Tasks

**Adding a Project**:
1. Create `src/content/projects/slug-name.md`
2. Add required frontmatter (title, status, year, summary, technologies, industry, metrics)
3. Set `featured: true` and `order` if it should appear on home page
4. Commit and push to deploy

**Updating Team Info**:
1. Edit `src/pages/about.astro`
2. Update member bio, title, or photo URL
3. Commit and push

**Changing Navigation**:
1. Edit `src/lib/navigation.ts`, which feeds both the desktop header and the mobile drawer
2. Keep it to about four items plus the "Talk to Us" button; every page is listed in `Footer.astro`

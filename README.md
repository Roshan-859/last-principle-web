# LAST PRINCIPLE — Scaler × Wispr Hackathon Team Website

Original web identity and cinematic opening sequence for **Last Principle** (Reya Hariharan & Roshan S U), participating in the **Scaler × Wispr** hackathon.

## Quick Commands

```bash
npm install
npm run dev      # Start local dev server
npm run build    # Type-check and build production bundle into dist/
npm test         # Run unit & accessibility tests
```

## Where to Edit Placeholders

All team copy, roles, bios, hackathon project details, guiding principles, email, and social links live in a single typed file:

- **`src/data/siteContent.ts`**

Every placeholder field includes an `isPlaceholder` flag (or `url: null` / `address: null`) so you can update text and links in one place without touching layout or components:

1. **Hero intro summary** (`hero.introSummary`)
2. **About the team notes** (`about.paragraphs`)
3. **Member roles & bios** (`members[0]` for Reya Hariharan, `members[1]` for Roshan S U)
4. **Hackathon project fields** (`project.name`, `oneLineDescription`, `problem`, `proposedSolution`, `languagesSupported`, `demoLink`, `sourceCodeLink`)
5. **Design principles** (`principlesSection.items`)
6. **Contact email & social profiles** (`contact.email`, `contact.socialLinks`)

## Portrait Assets

- `public/images/reya-hariharan.jpg` — Reya Hariharan (`704 × 864`)
- `public/images/roshan-su.jpg` — Roshan S U (`768 × 1024`)

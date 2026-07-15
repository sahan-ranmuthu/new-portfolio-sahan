# Portfolio Website Specification

## Project Overview
- **Project Name**: Sahan Ranmuthu — Data Science & Statistics Portfolio
- **Type**: Single-page responsive portfolio website
- **Target Audience**: Academic recruiters, research supervisors, industry hiring managers
- **Primary Goal**: Showcase academic background, research experience, technical skills, and publications for a Data Science/Statistics graduate

---

## Design Specification

### Color Palette (Professional Data Science Theme)
- **Primary Blue**: `#1e3a5f` — Deep professional blue (primary brand)
- **Primary Teal**: `#0d9488` — Data science teal accent (CTAs, links, accents)
- **Light Teal**: `#14b8a6` — Lighter teal for hover states
- **Dark Navy**: `#0f172a` — Near-black for dark mode background
- **Dark Slate**: `#1e293b` — Dark mode card backgrounds
- **Light Background**: `#f8fafc` — Light mode background (slate-50)
- **Card White**: `#ffffff` — Light mode card backgrounds
- **Text Primary (Light)**: `#0f172a` — Slate-900
- **Text Secondary (Light)**: `#475569` — Slate-600
- **Text Primary (Dark)**: `#f1f5f9` — Slate-100
- **Text Secondary (Dark)**: `#94a3b8` — Slate-400
- **Border Light**: `#e2e8f0` — Slate-200
- **Border Dark**: `#334155` — Slate-700
- **Accent Gold**: `#f59e0b` — Amber-500 (for highlights/awards)
- **Success Green**: `#10b981` — Emerald-500 (for skills/tags)
- **Error Red**: `#ef4444` — Red-500 (errors only)

### Typography
- **Font Family**: `'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif`
- **Font Weights**: 400 (regular), 500 (medium), 600 (semibold), 700 (bold)
- **Scale**:
  - Display: `clamp(2.5rem, 5vw, 4rem)` — Hero name
  - H1: `clamp(1.875rem, 3vw, 2.5rem)` — Section headers
  - H2: `clamp(1.5rem, 2.5vw, 2rem)` — Subsection headers
  - H3: `1.125rem` — Card titles
  - Body: `1rem` — Base body text
  - Small: `0.875rem` — Meta text, captions
  - Tiny: `0.75rem` — Tags, badges

### Spacing System
- **Base Unit**: `8px` (0.5rem)
- **Scale**: `4px` (0.25rem) increments
- **Section Padding**: `py-20` (5rem) desktop, `py-12` (3rem) mobile
- **Container Max Width**: `1200px` (75rem)
- **Container Padding**: `px-6` (1.5rem) mobile, `px-8` (2rem) desktop

### Visual Effects
- **Border Radius**: `8px` (cards), `12px` (hero cards), `50%` (avatar)
- **Shadows**:
  - Light mode: `0 1px 3px rgba(15, 23, 42, 0.08)`, `0 4px 12px rgba(15, 23, 42, 0.1)`
  - Dark mode: `0 1px 3px rgba(0, 0, 0, 0.3)`, `0 4px 12px rgba(0, 0, 0, 0.4)`
- **Transitions**: `200ms ease` (default), `300ms ease` (theme toggle)

### Dark/Light Mode
- **Default**: System preference (`prefers-color-scheme`)
- **Toggle**: Persisted in `localStorage`
- **Transition**: Smooth `300ms` cross-fade on toggle
- **Icons**: Sun (light mode) / Moon (dark mode)

---

## Page Structure (Single Page)

### 1. Navigation Bar (Fixed)
- Fixed top, backdrop blur, border-bottom
- Logo/Name on left
- Nav links: About, Education, Experience, Skills, Publications, Contact
- Dark/Light toggle on right
- Mobile: Hamburger menu → slide-down drawer

### 2. Hero Section
- Full viewport height (min-height: 100vh)
- Left: Name, Title tagline, Brief bio (2-3 lines), CTA buttons (CV Download, Contact)
- Right: Professional headshot/avatar placeholder with subtle animation
- Subtle floating animation on avatar
- Background: Subtle grid pattern (light) / subtle dot grid (dark)

### 3. About Section
- Section header with animated underline
- Two-column layout (desktop): Bio text + Key highlights cards
- Mobile: Stacked
- Highlights: Years of experience, Publications, Technologies, Research areas

### 4. Education Section
- Timeline layout (vertical line connecting cards)
- Each card: Degree, Institution, Dates, Honors/Awards, Relevant coursework
- Timeline dots with pulse animation on scroll

### 5. Experience Section
- Horizontal card carousel (desktop) / vertical stack (mobile)
- Each card: Role, Organization, Dates, Location, Key achievements (bullet points)
- Tech stack tags per role
- Horizontal scroll with scroll-snap on mobile

### 6. Skills Section
- Categorized skill clouds/tags
- Categories: Programming, Data Science/ML, Statistics, Tools/Platforms, Languages
- Tags with hover lift effect
- Proficiency bars for core skills (optional)

### 7. Publications Section
- Card grid (2-col desktop, 1-col mobile)
- Each card: Title, Venue/Journal, Year, Co-authors, Link (DOI/PDF)
- Tag: "Published" / "Under Review" / "Preprint"
- Hover: Card lift + link underline animation

### 8. Contact Section
- Simple contact form (Netlify Forms / Formspree compatible)
- Fields: Name, Email, Subject, Message
- Social links: LinkedIn, GitHub, Google Scholar, Email
- Form validation (client-side) + toast notification

### 9. Footer
- Copyright notice
- Back to top button
- Social icons (small)

---

## Functionality Specification

### Core Features
1. **Dark/Light Mode Toggle**
   - Persists to `localStorage`
   - Respects `prefers-color-scheme` on first visit
   - Smooth CSS variable transition

2. **Smooth Scroll Navigation**
   - Click nav link → smooth scroll to section
   - Active section highlighting in nav
   - Offset for fixed navbar

3. **Scroll Reveal Animations**
   - IntersectionObserver-based
   - Fade-in + slide-up (200ms, staggered)
   - Respects `prefers-reduced-motion`

4. **Mobile Navigation**
   - Hamburger toggle
   - Slide-down panel with backdrop
   - Close on link click or outside click

5. **Contact Form**
   - Client-side validation
   - Toast notification (success/error)
   - Formspree/Netlify compatible `action` and `data-netlify="true"`

6. **CV Download**
   - Button links to `/assets/Sahan_Ranmuthu_CV.pdf` (placeholder)
   - Fallback: mailto: link

7. **Publication Links**
   - External links open in new tab with `rel="noopener noreferrer"`

### Accessibility
- Semantic HTML5 structure
- ARIA labels on icon buttons
- Focus-visible outlines
- Sufficient color contrast (WCAG AA)
- `prefers-reduced-motion` respected
- Alt text for images
- Form labels associated with inputs

### Performance
- Single HTML file with embedded CSS/JS (or separate files for maintainability)
- No external JS frameworks
- Fonts: Inter via Google Fonts (preconnect + display=swap)
- Images: Optimized WebP with fallback
- CSS custom properties for theming

---

## Technical Stack
- **HTML5**: Semantic, accessible markup
- **CSS3**: Custom properties, Grid, Flexbox, Container Queries (where supported)
- **Vanilla ES6+ JS**: Modules, IntersectionObserver, localStorage
- **Fonts**: Inter (Google Fonts)
- **Icons**: Inline SVG (no icon font dependency)
- **Deployment**: GitHub Pages ready (single `index.html` + assets folder)

---

## File Structure
```
portfolio/
├── index.html
├── assets/
│   ├── css/
│   │   └── styles.css
│   ├── js/
│   │   └── main.js
│   ├── images/
│   │   ├── avatar.webp (placeholder)
│   │   ├── avatar-fallback.png
│   │   └── favicon.svg
│   └── docs/
│       └── Sahan_Ranmuthu_CV.pdf (placeholder)
└── SPEC.md
```

---

## Responsive Breakpoints
- **Mobile**: `< 640px` (sm)
- **Tablet**: `640px - 1024px` (md-lg)
- **Desktop**: `> 1024px` (xl+)
- **Container**: `max-width: 1200px`

---

## Content Source
All content sourced from: `Sahan Ranmuthu - Resume.md`
- Personal details, education, experience, skills, publications, references
- Contact: sahan.a.ranmuthu@gmail.com, +94 77 123 4567, Kandy, Sri Lanka
- LinkedIn: linkedin.com/in/sahanranmuthu
- GitHub: github.com/sahanranmuthu
- Google Scholar: scholar.google.com/citations?user=...

---

## Acceptance Criteria
- [ ] Single-page layout with all sections accessible via nav
- [ ] Dark/Light mode toggle with persistence
- [ ] Smooth scroll navigation with active section highlight
- [ ] Scroll-reveal animations (respects reduced motion)
- [ ] Mobile-responsive hamburger menu
- [ ] Contact form with validation + toast
- [ ] CV download link (placeholder)
- [ ] Publications displayed with links
- [ ] Skills organized by category with tags
- [ ] Experience as horizontal scroll cards (mobile) / grid (desktop)
- [ ] Education as vertical timeline
- [ ] Professional data-science color palette
- [ ] Inter font loaded correctly
- [ ] WCAG AA contrast in both themes
- [ ] Deploys to GitHub Pages without build step
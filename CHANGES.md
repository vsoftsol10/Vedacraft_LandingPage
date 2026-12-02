# Cleanup changes

## Deleted
- Unused assets (~17 MB): hero4.jpg, hero5.jpg, carousel1/2.png, Founder.png, hero1.png, hero2.png, hero.png, Community.png, Vlogo1.avif, logo.jpeg, icon6-8.png, react.svg, vite.svg
- Original heavy images replaced by WebP (hero1/2/3/6, FromBg, Founder, logo, VLogo)
- src/App.css (Vite template leftovers), src/lib/posterGallery.js (unused), public/favicon.svg, public/icons.svg
- supabase/ folder (unused Resend email function with an exposed key, plus .temp project link)
- Default Vite README, EMAILJS_TEMPLATE_INSTRUCTIONS.md (merged into the new README)
- console.log / console.debug calls that printed visitor PII
- Duplicate <AuthProvider> in main.jsx, duplicate <ScrollToTop> in the landing page, dead "Forgot Password?" link, commented-out social block, unused `React` imports and variables

## Improved
- Images: hero/background/logo converted to WebP (dist images 9 MB -> ~0.7 MB)
- Bundle: landing JS 907 KB -> 331 KB (gzip 276 -> 97 KB); admin, policy pages and xlsx are lazy-loaded
- SEO: title, description, canonical, Open Graph/Twitter tags, og-image, favicons, robots.txt, sitemap.xml, <html lang> follows the language toggle
- Single <h1> (hero slides 2-4 are <h2>); duplicate id="contact" fixed (footer is now id="footer")
- Hero carousel pauses on hover/focus, respects reduced-motion, hidden slides are inert
- Join form: real <form>, Enter submits, email validation, honeypot spam trap, friendly errors, labels linked to inputs, EN/TA messages
- Login/Sign-up modals: dialog semantics, Escape to close, labels linked to inputs
- Navbar: nav items are buttons (keyboard accessible), policy links use client-side routing, EN/TA auth labels, aria-pressed on language toggle
- Footer: tel:/mailto: links, policy links use client-side routing
- Contexts split into providers and hooks (useAuth.js / useLanguage.js); ESLint now passes with 0 errors
- package.json name fixed; .gitignore now covers .env and supabase/.temp; added .env.example and README

# Miika Heart — bilingual artist portfolio

A static multi-page artist website designed for GitHub Pages.

## Design direction
- Full-screen homepage using the supplied cherry blossom painting
- Warm ivory, soft blush, muted mauve and charcoal palette
- Fixed navigation on desktop; compact menu on mobile
- Separate Home, Portfolio, About and Contact pages
- Portfolio uses a flexible two-column artwork grid
- Individual artwork detail pages are included
- English/Finnish language switch, with language preference remembered in the browser
- Subtle transitions; no shop or checkout functionality

## Files
- `index.html` — homepage
- `portfolio.html` — artwork grid
- `about.html` — artist introduction
- `contact.html` — contact details
- `works/` — individual artwork pages
- `css/style.css` — shared visual styling
- `js/main.js` — language switch and mobile navigation
- `images/blossom-background.webp` — supplied homepage painting

## Before publishing
1. Open `contact.html` and replace `YOUR-EMAIL-ADDRESS` with the email address you want visitors to use.
2. Update the About page text when you are ready with your artist biography.
3. Upload the contents of this folder to the root of your GitHub Pages repository.
4. In GitHub, open repository Settings → Pages and publish from the `main` branch and `/ (root)`.

## Adding artworks later
1. Upload each artwork image into `images/`.
2. Open `portfolio.html` and duplicate one of the `<a class="art-card">...</a>` cards.
3. Change the image path, title and link to a new page under `works/`.
4. Duplicate an artwork detail page and update its title, image, alt text and description.

The portfolio grid is intentionally easy to expand. The sample cards without uploaded artwork are visual placeholders and can be replaced as your collection grows.

## Custom domain
For `miikaheart.com`, add the domain in GitHub repository Settings → Pages → Custom domain. Then configure the DNS records at Porkbun using the exact values GitHub displays for your Pages site. Avoid changing existing mail-related DNS records.

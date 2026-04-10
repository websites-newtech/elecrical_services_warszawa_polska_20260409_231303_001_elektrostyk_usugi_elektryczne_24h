# Elektrostyk — Website

**Profesjonalne usługi elektryczne 24h Warszawa**
Glant Sp. z o.o. | +48 538 530 800 | biuro@glant.pl

---

## Project Structure

```
website/
├── index.html          # Strona główna
├── uslugi.html         # Usługi elektryczne
├── jakosc.html         # Polityka jakości
├── galeria.html        # Galeria realizacji
├── porady.html         # Porady elektryczne
├── kontakt.html        # Kontakt i formularz
├── assets/
│   ├── css/
│   │   └── main.css    # Wszystkie style
│   ├── js/
│   │   └── main.js     # JavaScript (animacje, year)
│   └── images/
│       ├── favicon.svg
│       ├── hero_001.jpg
│       ├── hero_002.jpg
│       ├── hero_003.jpg
│       ├── image_001.jpg
│       ├── image_002.jpg
│       ├── image_003.jpg
│       ├── image_004.jpg
│       └── image_005.jpg
├── design_decisions.md
└── README.md
```

---

## Tech Stack

- **HTML5** — semantic markup
- **CSS3** — custom properties, grid, flexbox, animations
- **Alpine.js 3.14** — via CDN (navbar, lightbox, form validation)
- **Google Fonts** — Bebas Neue + Source Sans 3
- **No build tools required** — pure static files

---

## Deployment Options

### Option 1: GitHub Pages (Free)

```bash
# 1. Create a new GitHub repository
git init
git add .
git commit -m "Initial commit — Elektrostyk website"
git remote add origin https://github.com/YOUR_USERNAME/elektrostyk.git
git push -u origin main

# 2. Go to Repository Settings → Pages
# 3. Source: "Deploy from a branch" → main → / (root)
# 4. Site will be live at: https://YOUR_USERNAME.github.io/elektrostyk/
```

### Option 2: Netlify (Free, Recommended)

```bash
# Method A: Drag & Drop
# 1. Go to https://netlify.com
# 2. Drag the entire 'website/' folder to the Netlify deploy zone
# 3. Done — instant live URL

# Method B: CLI
npm install -g netlify-cli
netlify deploy --dir=website --prod
```

### Option 3: Vercel (Free)

```bash
npm install -g vercel
cd website
vercel --prod
```

### Option 4: Traditional FTP/cPanel Hosting

1. Connect via FTP (FileZilla or similar)
2. Upload the entire `website/` folder contents to `public_html/`
3. Ensure `index.html` is in the root of `public_html/`

---

## Adding Images

Copy your actual images to `website/assets/images/`:

```
hero_001.jpg  → Used in homepage hero background
hero_002.jpg  → Gallery preview (large item)
hero_003.jpg  → Gallery item
image_001.jpg → "Why us" section (elektryk przy pracy)
image_002.jpg → Gallery item
image_003.jpg → Gallery item  
image_004.jpg → Gallery item
image_005.jpg → Quality page (przewody)
```

**Recommended image sizes:**
- Hero images: 1920×1080px, max 800KB (JPEG, 80% quality)
- Gallery images: 800×600px, max 200KB
- WebP format preferred where possible

---

## Custom Domain Setup

### Netlify
1. Dashboard → Site → Domain settings
2. Add custom domain: `www.elektrostyk.pl`
3. Update DNS records at domain registrar:
   - `A` record → Netlify IP
   - `CNAME www` → your-site.netlify.app

### GitHub Pages
1. Repository Settings → Pages → Custom domain
2. Enter `www.elektrostyk.pl`
3. Add DNS records as directed

---

## Updating Content

All content is in HTML files — no CMS required.

**To update phone number:** Find and replace `+48 538 530 800` across all `.html` files

**To update address:** Edit the `<address>` blocks in each page footer + `kontakt.html`

**To update email:** Find and replace `biuro@glant.pl`

**To add a gallery image:** Add an `<figure>` block in `galeria.html` following the existing pattern, and add the new image to the lightbox `images` array in the script.

---

## Browser Support

- Chrome 90+ ✅
- Firefox 88+ ✅
- Safari 14+ ✅
- Edge 90+ ✅
- Mobile Safari (iOS 14+) ✅
- Chrome Android ✅

---

## Performance Notes

- Images use `loading="lazy"` (except hero)
- Alpine.js loaded with `defer`
- Fonts loaded with `display=swap`
- No unnecessary JavaScript libraries
- CSS uses custom properties (efficient cascade)

---

## Kontakt / Support

W razie pytań dotyczących strony:
- Sprawdź `design_decisions.md` po szczegóły decyzji projektowych
- Wszystkie pliki są samowystarczalne — zero zależności npm

---

*Strona wykonana z myślą o najwyższej jakości wizualnej i technicznej.*
*Warta każdego złotego.*
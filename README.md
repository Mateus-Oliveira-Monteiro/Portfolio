# 🌐 Portfolio · Mateus Oliveira Monteiro

My personal portfolio website: who I am, where I've worked, my projects, community work, certifications and what's next (Canada in 2027, then a master's in Portugal). It is a **static site in plain HTML, CSS and JavaScript**, with no framework and no build step. All content lives in a single file, and the résumé PDF is generated in the browser from that same content.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![jsPDF](https://img.shields.io/badge/jsPDF-r%C3%A9sum%C3%A9%20in%20the%20browser-555)
![Vercel](https://img.shields.io/badge/Vercel-000000?logo=vercel&logoColor=white)

> 🔗 **Live site:** [mateusmonteiro.com](https://mateusmonteiro.com)

## Features

- **Bilingual:** English by default, with a toggle to Portuguese. The choice is remembered in `localStorage`.
- **Dark and light themes**, with the colors of both defined at the top of `css/style.css`.
- **Résumé PDF generated on the spot** with jsPDF, in the selected language, always in sync with the site.
- **Live age counter** calculated from the birth date (with decimals ticking in real time).
- **Photo galleries with a lightbox** for robotics, events, teaching and personal life.
- **No external dependencies at runtime:** fonts (Space Grotesk and JetBrains Mono) and jsPDF are served locally, so nothing depends on a CDN.

## How it works

```mermaid
flowchart LR
    C["js/content.js<br/>ALL the content<br/>(each text in en + pt)"] --> A["js/app.js<br/>rendering · language · theme<br/>gallery · age counter"]
    C --> V["js/cv.js<br/>résumé generator<br/>(jsPDF)"]
    A --> P["index.html<br/>+ css/style.css"]
    V --> PDF[["Résumé PDF<br/>downloaded in the browser"]]
    I[("assets/<br/>img · logos · video")] --> A
```

Page sections: hero · about · experience · international programs · projects · community · certifications · education · personal life · contact.

## Structure

```
index.html          the page
css/style.css       styles (colors of both themes at the top of the file)
js/content.js       ALL the content of the site and the PDF (edit here)
js/app.js           rendering, language, theme, gallery, age counter
js/cv.js            résumé PDF generator (jsPDF)
js/vendor/          jsPDF (local copy, no CDN)
fonts/              Space Grotesk and JetBrains Mono (local)
assets/img/         photos in .webp
assets/logos/       company and certification logos
assets/video/       IF Sul de Minas course presentation video
```

## How to update

1. Open `js/content.js` and edit the text (every item has `en` and `pt`).
2. For a new photo, put the file in `assets/img/` (preferably `.webp`, up to 1400 px wide) and point to it in the matching item.
3. Update `LAST_UPDATED` at the top of `js/app.js`.
4. The résumé PDF updates itself, because it reads the same `content.js`.

## Running locally

```bash
python3 -m http.server
```

Then open `http://localhost:8000`.

## Deployment

The site is deployed on **Vercel** with a custom domain:

1. Vercel project linked to this repository (framework: *Other*, no build command).
2. The `mateusmonteiro.com` domain added under **Project → Settings → Domains**, with the `A` (root) and `CNAME` (`www`) records set at the registrar.
3. Every `git push` to `main` publishes a new version, with HTTPS.

If the domain changes, update `site` in `profile.links` in `content.js` (it's the link shown in the PDF footer).

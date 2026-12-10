# Sugasrijayaram S T — Portfolio

A minimal, responsive personal portfolio for an Information Technology student at Rajalakshmi Engineering College, Chennai. Built with semantic HTML, CSS, and a small vanilla JavaScript file. No dependencies or build step.

Production: <https://sugasrijayaramst.netlify.app/>

## Project structure

```text
index.html
assets/
  css/style.css
  js/main.js
  favicon.svg
sitemap.xml
robots.txt
README.md
```

Keep the existing `google8f4545db95ecee4b.html` verification file in your repository root. It is not replaced by this package. Google may provide a different token for the Netlify property.

## Local development

Clone your existing repository if you have not already:

```sh
git clone https://github.com/sugasrijayaram-st/SugasrijayaramST.github.io.git
cd SugasrijayaramST.github.io
```

Extract the release ZIP and copy its contents into the existing repository, replacing old site files. Do not delete `.git` or Google verification files. Open the folder in VS Code. Use Live Server on `index.html`, or run the following if Python is installed:

```sh
python -m http.server 8000
```

Open <http://localhost:8000/>. Test the theme toggle, profile links, navigation, and mobile layout. The page also works without JavaScript; the manual theme button is hidden when scripts are disabled.

## Deployment

After testing, review the changes and commit:

```sh
git status
git add index.html assets sitemap.xml robots.txt README.md
git commit -m "feat: publish refined personal portfolio"
git push origin main
```

Connect the existing Netlify site to this repository's `main` branch if not already connected. Base directory: blank. Build command: blank. Publish directory: `.`. No framework preset is necessary.

## Search Console

Add `https://sugasrijayaramst.netlify.app/` as a URL-prefix property. Verify ownership using the method provided by Google and keep the verification file or tag in place. Submit `sitemap.xml` and request indexing of the home page. Indexing is not guaranteed or immediate. The canonical URL, Open Graph URL, ProfilePage/Person structured data, and sitemap all point to the Netlify domain.

## Maintenance

- Edit profile details, project content and SEO metadata in `index.html`.
- Edit theme tokens and layout in `assets/css/style.css`.
- Theme toggle, saved preference and footer year are in `assets/js/main.js`.
- Social icons are inline SVGs with accessible labels; the project icon is a decorative illustration, not an app screenshot.
- Add only real projects, experience and achievements. Keep the visible content and structured data consistent.

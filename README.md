# Alex Morgan — Portfolio

A polished, responsive personal portfolio built with semantic HTML, modern CSS, and vanilla JavaScript. No build step or runtime dependencies are required.

## Run locally

Browsers restrict `fetch()` for local files, so serve the project over HTTP:

```sh
cd portfolio-website
python3 -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000). Any static web server works.

## Customize

1. Edit `data/profile.json` to update your name, title, bio, email, availability, CV path, skills, services, timeline, stats, and social links.
2. Edit `data/projects.json` to change projects, categories, links, descriptions, technologies, and image paths. Only add real public URLs for project demos and source repositories; blank links are intentionally omitted.
3. Replace the illustrative SVGs in `assets/images/` with your own optimized images and update their paths and alt text in the JSON files.
4. Replace `assets/documents/alex-morgan-cv.txt` with your real CV and update `cv` in `data/profile.json`. The included document is an editable sample, not a real résumé.
5. Update the example domain in `robots.txt` and `sitemap.xml`, and adjust page titles/social metadata to your identity.
6. To connect actual form delivery, configure a trusted form endpoint and implement its request and error handling in `js/contact.js`. The current form validates in-browser and prepares an email draft; the website itself never claims to send it.

The initial name, work history, statistics, and email are illustrative placeholders. Replace them before publishing. There are no API keys or secrets.

## Deploy

Upload the contents of this folder to any static host, such as GitHub Pages, Netlify, Cloudflare Pages, or an S3-compatible static website host. Set the published root to this folder. Configure the host's missing-page/404 response to `404.html`. Update canonical site URLs in `robots.txt` and `sitemap.xml`, and use your final optimized portrait/CV before launch.

## Included

- Home, about, projects, contact, and custom not-found pages.
- Responsive glass UI, saved light/dark theme, keyboard-friendly mobile nav, reduced-motion-aware scroll reveals, project category filters, skills, services, and timeline.
- Client-side contact validation and honest `mailto:` handoff.
- SEO/social metadata, favicon, manifest, robots, sitemap, sample CV, and deployment notes.

## Limitations

This is a static site: it has no server, analytics, email delivery, or real project URLs. Typography uses local system sans-serif fonts and requires no third-party font requests. Browser email applications may be unconfigured, and visitors can always choose not to send their prepared email.

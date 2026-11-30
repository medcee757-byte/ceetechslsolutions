# CeeTech Solutions website

Static site: index.html, css/styles.css, js/app.js. No build step.

## Put it online (Netlify, recommended: quote form works out of the box)
1. Go to app.netlify.com/drop and drag the whole `ceetech-site` folder in.
2. Site settings > Forms: turn on email notifications to info.cee001@gmail.com.
3. Optional: Domain settings to add your own domain.

## Other hosts
GitHub Pages / Cloudflare Pages work, but they have no form handling.
Create a free Formspree form and set `formEndpoint` in js/app.js to its URL.
If sending fails, visitors are offered a prefilled WhatsApp message instead.

## Editing content
Services, projects, contacts and social links are in the `D` block at the top of js/app.js.
Put photos in an `images/` folder and add `img:'images/photo.jpg'` to a project or service.
Social icons with an empty `url` are hidden.

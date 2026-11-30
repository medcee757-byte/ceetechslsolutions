# CeeTech Solutions website

Static website (HTML, CSS, JavaScript) with a small PHP form handler. No build step, no installs.
**All text lives in `content/*.json`. All photos live in `assets/images/`.** Save a file and the site updates.

## Folder map

| Folder / file | What it is |
|---|---|
| `content/site.json` | Business name, phone, WhatsApp, email, address, menu links, social links |
| `content/home.json` | Home page text and buttons |
| `content/services.json` | The three services, their lists, and the FAQ |
| `content/portfolio.json` | Portfolio projects (title, text, category, photo) |
| `content/about.json` | About page: intro, mission, vision, values |
| `content/privacy.json` | Privacy policy sections |
| `content/quote.json` | Quote form timelines and contact methods |
| `assets/images/portfolio/` | Your project photos |
| `assets/images/services/` | Photos for the service cards |
| `assets/images/hero/` , `about/` | Home page banner and About photos |
| `assets/css/styles.css` | Colours and layout (colours are at the top, in `:root`) |
| `assets/js/` | Code that builds the pages from the content files |
| `api/quote.php` | Emails the quote form to you |
| `*/index.html` | One small page shell per URL (`/services`, `/about`, ...) |

## Edit the site in VS Code

1. Install the **Live Server** extension (VS Code will suggest it).
2. Open this folder in VS Code, right-click `index.html`, choose **Open with Live Server**.
3. Edit any file in `content/`, save, and the browser updates. (Open the site through Live Server, not by double-clicking the file, or the content will not load.)

## Add your own photos

1. Copy the photo into `assets/images/portfolio/` (for example `office-network.jpg`). Keep photos under about 300 KB: resize them first.
2. In `content/portfolio.json`, set the project's image:
   `"image": "assets/images/portfolio/office-network.jpg"`
3. Same idea for service cards (`content/services.json`, field `image`), the home banner (`"image"` inside `hero` in `home.json`) and the About page (`"image"` in `about.json`). Add the field if it is not there.

## Add a portfolio project
Copy one block in `content/portfolio.json`, give it a new unique `id`, set `category` to `ict`, `multimedia` or `printing`, and `"featured": true` to show it on the home page.

## Add a new service
1. In `content/services.json` copy a service block and change `id`, `name`, `summary`, `offers`.
2. Copy the folder `service/printing` to `service/<your-id>` and change `data-service="printing"` in its `index.html` to your id (also update its `<title>`).
3. Optional colour: add `--<your-id>: #hex;` in `:root` of `assets/css/styles.css`.

## Put it on GitHub

```
git init
git add .
git commit -m "CeeTech website"
git branch -M main
git remote add origin https://github.com/<your-username>/ceetechsl.git
git push -u origin main
```
(Create the empty repository on github.com first.) After that, edit → `git add .` → `git commit -m "Update"` → `git push`.

## Put it on Hostinger

**Simplest (manual):** in hPanel open File Manager → `public_html`, upload everything in this folder (including `.htaccess`), keeping the folders.

**Automatic from GitHub (included):** `.github/workflows/deploy.yml` uploads the site on every push to `main`.
In hPanel → Files → FTP Accounts, note the server, username and password. In GitHub → Settings → Secrets and variables → Actions, add:
`FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD`. Then each `git push` updates the live site.

## Quote form email
`api/quote.php` sends each request to `info.cee001@gmail.com`. Create `no-reply@ceetechsl.com` in Hostinger (Emails) so delivery works reliably, and check spam the first time. If sending fails, the visitor sees a WhatsApp button with their request pre-filled. The form only works on the live host (PHP), not in Live Server.

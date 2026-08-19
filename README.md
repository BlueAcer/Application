# Bluemotiv website

A responsive static website for **Bluemotiv**, an independent UK vehicle specialist focused on diagnostics, repairs and vehicle assessment, with an emphasis on German marques.

## Files

- `index.html` — page structure and content
- `styles.css` — complete responsive styling
- `script.js` — mobile menu, year and enquiry mailto handler
- `assets/logo.svg` — Bluemotiv logo
- `assets/favicon.svg` — browser favicon
- `.nojekyll` — tells GitHub Pages to serve the site as a plain static site

## Before going live

Search and replace these demo details in `index.html` and `script.js`:

- `contact@bluemotiv.co.uk`
- `United Kingdom · Add workshop address`

You can also update service wording and add your opening hours, exact service area, company number, VAT number or social links if relevant.

## Deploy on GitHub Pages

1. Create a new GitHub repository.
2. Upload all files from this folder to the repository root.
3. Commit/push the files.
4. In GitHub, open **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Select your main branch and `/ (root)`, then save.

GitHub will publish the site from the repository.

## Custom domain

If you own a domain such as `bluemotiv.co.uk`, add it in **Settings → Pages → Custom domain**, then configure the DNS records with your domain provider according to GitHub's instructions.

## Enquiry form

The form is intentionally serverless. When submitted, it opens the visitor's default email app with the enquiry details pre-filled.

For a true web form that sends without opening an email app, connect a form service or backend and replace the submit handler in `script.js`.

## Notes

- The site uses Google Fonts (`Manrope` and `Space Grotesk`) via CDN.
- No build step is required.
- No framework or package installation is required.
- Manufacturer names are presented as marque references only; the footer includes an independent-specialist disclaimer.

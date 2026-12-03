# Aloe & Gold Kenya: shop

A static e-commerce site (no build step). Files:

- `index.html`, `style.css`, `app.js`: the shop
- `data/store.js`: all products, prices, CC, categories, payment and contact details
- `images/`: product photos (empty until you add some)
- `vercel.json`: caching and basic headers

## Deploy to Vercel (no GitHub needed)

1. Install Node.js, then in this folder run: `npx vercel` and follow the prompts (log in, accept defaults, "No" to overriding settings).
2. Publish to production: `npx vercel --prod`.

## Deploy through GitHub (auto-deploys on every push)

1. Create an empty repository on GitHub.
2. In this folder:
   ```
   git init
   git add .
   git commit -m "Aloe & Gold shop"
   git branch -M main
   git remote add origin https://github.com/<you>/<repo>.git
   git push -u origin main
   ```
3. In Vercel choose Add New, then Project, import the repository, leave Framework as "Other", and Deploy.
4. From then on, every push to `main` redeploys the site.

## Updating products, prices and photos

1. Open your live site, scroll to the footer, click **Staff sign in**. The first time, create a passcode.
2. Click **Studio**, make your edits (products, category tile images, payment details), then **Export for deployment**. A zip downloads.
3. Unzip it over this folder (it replaces `data/store.js` and adds files to `images/`).
4. Redeploy (`npx vercel --prod`, or commit and push). Then open Studio and click **Discard changes** to clear the old draft preview.

You can also edit `data/store.js` directly in any text editor.

## Sales, CC and ranks

**My business** (after staff sign in) records sales, CC, points, estimated commission and rank progress. Records live in the browser on that device. Use **Backup** often and **Restore** to move to another device. Customer orders are sent to you on WhatsApp, and you log them with **Record a sale**.

## Publish straight from the Studio

In the Studio open the **Publish** tab, enter the repo (owner/name), branch and a fine-grained GitHub token with Contents read and write access to that one repo, then click **Publish to GitHub**. It commits your changes in one go and Vercel redeploys.

## Notes

- The passcode only hides the editing tools. Anything in `data/store.js` is public by design.
- Set your WhatsApp number (format 2547XXXXXXXX) in Studio under Shop and payment, so the "Send order on WhatsApp" button appears.
- Independent distributor site: it is not Forever Living Products' official website.

# Code With Zia — website

A responsive static website for your online programming academy.

## Files
- `index.html` — page content
- `styles.css` — responsive design and styling
- `script.js` — mobile menu and WhatsApp enquiry form
- `CNAME` — custom domain for GitHub Pages

## Before publishing
1. Open `script.js`.
2. Replace `YOUR_WHATSAPP_NUMBER` with your WhatsApp number in international format, with digits only. Example: `919876543210`.
3. Review the About section and course descriptions to ensure they match the services you offer.
4. Do not publish private phone numbers or personal information unless you want students to contact you there.

## Publish with GitHub Pages
1. Create a new public GitHub repository, for example `codewithzia-website`.
2. Upload all files from this folder to the repository root.
3. In GitHub, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Choose branch `main` and folder `/ (root)`, then Save.
6. Wait for GitHub Pages to publish the site. The default address will be `https://YOUR-GITHUB-USERNAME.github.io/codewithzia-website/`.

## Connect `codewithzia.online`
Important: Your domain is currently being configured for Google Sites. A domain can point to one website host at a time. If you switch this domain to GitHub Pages, the Google Sites custom-domain connection will stop working for this same domain.

When you are ready to switch:
1. In the repository, open **Settings → Pages → Custom domain**.
2. Enter `codewithzia.online` and Save. GitHub may ask you to verify the domain.
3. In Spaceship DNS, use GitHub Pages DNS records shown in GitHub's official documentation. Common apex A records are:
   - `185.199.108.153`
   - `185.199.109.153`
   - `185.199.110.153`
   - `185.199.111.153`
4. Add a CNAME record for host `www` pointing to `YOUR-GITHUB-USERNAME.github.io` (replace with your actual GitHub username).
5. Keep the Search Console TXT verification record.
6. After DNS has propagated, enable HTTPS in GitHub Pages settings.

Do not change DNS from Google Sites to GitHub Pages until you have decided to use GitHub Pages as the live website. Follow GitHub's current documentation because its domain verification and DNS guidance can change:
https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site
# codewithzia

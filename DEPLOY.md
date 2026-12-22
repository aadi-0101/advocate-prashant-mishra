# Deploy checklist

1. Domain is already set to https://advocateprashantmishra.in
2. Put your Web3Forms key in index.html: `name="access_key" value="YOUR_WEB3FORMS_ACCESS_KEY"`
3. Upload the whole folder to the root of the host (Netlify / Vercel / Cloudflare Pages / cPanel public_html).
   - `.htaccess` is for Apache hosting; `_headers` is for Netlify / Cloudflare Pages.
4. After it is live:
   - Google Search Console: add the domain, submit `https://yourdomain.com/sitemap.xml`
   - Create / claim the Google Business Profile (Prayagraj address, phone, hours) and keep NAP identical to the website.
   - Test: https://search.google.com/test/rich-results and https://pagespeed.web.dev/

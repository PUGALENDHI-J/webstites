Sabari Global Technology – SEO & link previews
================================
1. Open seo/build.js and set SITE_URL to your real domain (default is https://sabariglobaltechnology.com).
2. Run:  node seo/build.js      (or:  SITE_URL=https://yourdomain.in node seo/build.js)
   -> rewrites every product-*.html page, the link-preview tags, sitemap.xml and robots.txt.
3. Upload the whole folder to your hosting (the site must be on a public https:// domain for
   WhatsApp / Facebook / Google to show previews; they cannot read files from your computer).
4. Re-run step 2 whenever you change products or prices in assets/app.js.

Link-preview images live in assets/og/ (1200x630). New product? Add its photo to assets/img/,
add it to assets/app.js, and run the build (it falls back to assets/og/default.jpg until you add
assets/og/<product-slug>.jpg).

To refresh a preview that WhatsApp/Facebook already cached:
  https://developers.facebook.com/tools/debug/  (paste the link, press "Scrape Again")

Orders: the cart opens a WhatsApp chat with +91 97779 27779 containing the order ID, items,
product links and delivery details. The order reaches you when the customer presses Send.

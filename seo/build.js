#!/usr/bin/env node
/*
 * Sabari Global Technology SEO build — run after you change products, prices or your domain:
 *     node seo/build.js                           (uses SITE_URL below)
 *     SITE_URL=https://www.yourshop.in node seo/build.js
 *
 * It (1) writes one real HTML page per product (product-<slug>.html) with its own title,
 * description and link-preview (Open Graph / Twitter) tags, (2) refreshes the SEO tags in
 * every other page, (3) writes sitemap.xml and robots.txt.
 * Link-preview crawlers (WhatsApp, Facebook, X, Google) do not run JavaScript, so these
 * tags must exist in the HTML itself — that is why static pages are generated.
 */
const fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, "..");
const SITE_URL = (process.env.SITE_URL || "https://sabariglobaltechnology.com").replace(/\/+$/, "");   // <- put your real domain here
const WA = "919777927779", WA_SHOW = "+91 97779 27779", WA2 = "917200181945", WA2_SHOW = "+91 72001 81945", NAME = "Sabari Global Technology";
const { P, CATS } = require("./data.js")();
const inr = n => "₹" + Math.round(n).toLocaleString("en-IN");
const esc = s => String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
const abs = p => SITE_URL + "/" + p.replace(/^\//, "");
const FAVICON = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#1d5bea"/><rect x="16" y="17" width="32" height="22" rx="3" fill="none" stroke="#fff" stroke-width="4"/><path d="M10 45h44l-4 6H14z" fill="#fff"/></svg>');

const PAGES = {
  "index.html":   {t:"Sabari Global Technology | Buy Laptops, Gaming PCs & Accessories Online in India", d:"Shop genuine laptops, gaming PCs and accessories from Apple, Dell, HP, Lenovo, ASUS, Acer and MSI. Best prices, brand warranty, easy returns. Order on WhatsApp " + WA_SHOW + ".", img:"home"},
  "shop.html":    {t:"Shop Laptops, Desktops & Accessories | Sabari Global Technology", d:"Browse all laptops, gaming PCs, workstations and accessories. Filter by category, brand and price. Order on WhatsApp.", img:"default"},
  "laptops.html": {t:"Laptops – Ultrabooks, Gaming, Business & Student | Sabari Global Technology", d:"Shop new laptops from Apple, Dell, HP, Lenovo, ASUS, Acer and MSI. Filter by type, brand and price. Order on WhatsApp " + WA_SHOW + ".", img:"default"},
  "desktops.html": {t:"Desktops – Gaming PCs & Workstations | Sabari Global Technology", d:"Shop gaming PCs and professional desktop workstations. Compare specs and prices and order on WhatsApp " + WA_SHOW + ".", img:"default"},
  "printers.html": {t:"Printers – Ink Tank, Laser, All-in-One & Billing | Sabari Global Technology", d:"Ask for ink tank, laser, all-in-one, photo and billing printers for home and office. Get models and prices on WhatsApp " + WA_SHOW + ".", img:"default"},
  "networking-products.html": {t:"Networking Products – Routers, Switches & Cables | Sabari Global Technology", d:"Ask for Wi-Fi routers, access points, switches, LAN cables and adapters for home and office. Get models and prices on WhatsApp " + WA_SHOW + ".", img:"default"},
  "refurbished-laptops.html": {t:"Refurbished Laptops | Sabari Global Technology", d:"Refurbished Dell, HP, Lenovo, ASUS, Acer, MSI and Apple laptops for study, office and gaming. Compare specs and prices, then confirm stock and condition on WhatsApp " + WA_SHOW + ".", img:"default"},
  "sales-enquiry.html": {t:"Sales Enquiry – Prices, Stock & Bulk Quotes | Sabari Global Technology", d:"Send a sales enquiry for laptops, desktops, printers, networking products or refurbished laptops. Get prices and quotes on WhatsApp " + WA_SHOW + ".", img:"default"},
  "service-enquiry.html": {t:"Service Enquiry – Laptop, Desktop & Printer | Sabari Global Technology", d:"Send a service enquiry for a laptop, desktop, printer or network. Share the problem on WhatsApp " + WA_SHOW + " and we'll reply with the next step.", img:"default"},
  "deals.html":   {t:"Laptop Deals & Offers – Up to 30% Off | Sabari Global Technology", d:"Year-end laptop sale: up to 30% off on Dell, HP, Lenovo, ASUS, Acer and MSI. Student offers, gaming deals and business bulk pricing.", img:"default"},
  "about.html":   {t:"About Sabari Global Technology | Genuine Laptops with Personal WhatsApp Support", d:"Sabari Global Technology sells genuine, sealed laptops and gadgets with official brand warranty. Chat with a real person on WhatsApp to choose the right laptop.", img:"default"},
  "contact.html": {t:"Contact Sabari Global Technology | WhatsApp " + WA_SHOW, d:"Questions about a laptop, an order or a warranty? Message Sabari Global Technology on WhatsApp " + WA_SHOW + " or " + WA2_SHOW + ", or email support@sabariglobaltechnology.com.", img:"default"},
  "cart.html":    {t:"Your Cart | Sabari Global Technology", d:"Review your cart and send your order on WhatsApp.", img:"default", noindex:true},
  "product.html": {t:"Product Details | Sabari Global Technology", d:"Laptop specifications, price and WhatsApp ordering.", img:"default", noindex:true},
};
const ogImg = slug => fs.existsSync(path.join(ROOT, "assets/og", slug + ".jpg")) ? "assets/og/" + slug + ".jpg" : "assets/og/default.jpg";

function seoBlock({title, desc, url, image, type="website", noindex=false, extra="", price, refurb=false}) {
  const L = [
    `<meta name="description" content="${esc(desc)}">`,
    `<meta name="robots" content="${noindex ? "noindex, follow" : "index, follow, max-image-preview:large"}">`,
    `<link rel="canonical" href="${esc(url)}">`,
    `<meta name="theme-color" content="#1d5bea">`,
    `<link rel="icon" href="${FAVICON}">`,
    `<meta property="og:site_name" content="${NAME}">`,
    `<meta property="og:locale" content="en_IN">`,
    `<meta property="og:type" content="${type}">`,
    `<meta property="og:title" content="${esc(title)}">`,
    `<meta property="og:description" content="${esc(desc)}">`,
    `<meta property="og:url" content="${esc(url)}">`,
    `<meta property="og:image" content="${esc(image)}">`,
    `<meta property="og:image:secure_url" content="${esc(image)}">`,
    `<meta property="og:image:type" content="image/jpeg">`,
    `<meta property="og:image:width" content="1200">`,
    `<meta property="og:image:height" content="630">`,
    `<meta property="og:image:alt" content="${esc(title)}">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${esc(title)}">`,
    `<meta name="twitter:description" content="${esc(desc)}">`,
    `<meta name="twitter:image" content="${esc(image)}">`,
  ];
  if (price) L.push(`<meta property="product:price:amount" content="${price}">`, `<meta property="product:price:currency" content="INR">`, refurb ? `<meta property="product:condition" content="refurbished">` : `<meta property="product:availability" content="in stock">`);
  return "<!--SEO-->\n" + L.join("\n") + (extra ? "\n" + extra : "") + "\n<!--/SEO-->";
}
const ld = o => `<script type="application/ld+json">${JSON.stringify(o)}</script>`;

function inject(html, {title, block}) {
  html = html.replace(/<!--SEO-->[\s\S]*?<!--\/SEO-->\s*/g, "");
  html = html.replace(/<meta name="description"[^>]*>\s*/g, "");
  html = html.replace(/<meta name="claude:[^>]*>\s*/g, "");
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>\n${block}`);
  return html;
}

// ---------- regular pages ----------
const sitemap = [];
for (const [file, m] of Object.entries(PAGES)) {
  const fp = path.join(ROOT, file); if (!fs.existsSync(fp)) continue;
  const url = file === "index.html" ? SITE_URL + "/" : abs(file);
  let extra = "";
  if (file === "index.html") {
    extra = [
      ld({"@context":"https://schema.org","@type":"WebSite",name:NAME,url:SITE_URL+"/",potentialAction:{"@type":"SearchAction",target:SITE_URL+"/shop.html#search",}}),
      ld({"@context":"https://schema.org","@type":"Store",name:NAME,url:SITE_URL+"/",image:abs("assets/og/home.jpg"),telephone:"+"+WA,email:"support@sabariglobaltechnology.com",priceRange:"₹₹",areaServed:"IN",sameAs:["https://wa.me/"+WA,"https://wa.me/"+WA2]}),
    ].join("\n");
  }
  const block = seoBlock({title:m.t, desc:m.d, url, image:abs("assets/og/"+m.img+".jpg"), noindex:m.noindex, extra});
  fs.writeFileSync(fp, inject(fs.readFileSync(fp,"utf8"), {title:m.t, block}));
  if (!m.noindex) sitemap.push({loc:url, pr: file==="index.html"?"1.0":"0.8"});
}

// ---------- one real page per product ----------
const tpl = fs.readFileSync(path.join(ROOT, "product.html"), "utf8");
for (const f of fs.readdirSync(ROOT)) if (/^product-.+\.html$/.test(f)) fs.unlinkSync(path.join(ROOT, f));
for (const p of P) {
  const file = `product-${p.slug}.html`, url = abs(file);
  const title = `${p.name} – ${inr(p.price)} | ${NAME}`;
  const keySpecs = Object.values(p.specs).slice(0,4).join(", ");
  const desc = `${p.name}: ${p.spec}. Price ${inr(p.price)} (${p.refurb?"new":"MRP"} ${inr(p.mrp)}, ${p.off}% ${p.refurb?"less":"off"}). ${keySpecs}. ${p.refurb?"Pre-owned; ask for unit condition and warranty.":"Genuine product with warranty."} Order on WhatsApp ${WA_SHOW}.`.slice(0, 300);
  const image = abs(ogImg(p.og || p.slug));
  const product = {"@context":"https://schema.org","@type":"Product",name:p.name,image:[image, abs("assets/img/"+p.img+".webp")],description:p.about,sku:"LP-"+p.slug,brand:{"@type":"Brand",name:p.brand},category:p.cat,
    ...(p.refurb ? {} : {aggregateRating:{"@type":"AggregateRating",ratingValue:p.rating,reviewCount:p.rev}}),
    offers:{"@type":"Offer",url,priceCurrency:"INR",price:p.price,priceValidUntil:"2027-03-31",itemCondition:"https://schema.org/"+(p.refurb?"Refurbished":"New")+"Condition",...(p.refurb?{}:{availability:"https://schema.org/InStock"}),seller:{"@type":"Organization",name:NAME}}};
  const crumbs = {"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:[["Home",SITE_URL+"/"],["Shop",abs("shop.html")],[p.cat,abs("shop.html#cat-"+p.cat.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,""))],[p.name,url]].map(([n,u],i)=>({"@type":"ListItem",position:i+1,name:n,item:u}))};
  const block = seoBlock({title, desc, url, image, type:"product", price:p.price, refurb:!!p.refurb, extra: ld(product) + "\n" + ld(crumbs)});
  let html = inject(tpl, {title, block}).replace('<body data-page="product">', `<body data-page="product" data-product="${p.slug}">`);
  // visible-to-crawlers fallback content (replaced by the live page once JS runs)
  html = html.replace('<div class="pd" id="pd"></div>', `<div class="pd" id="pd"><noscript><h1>${esc(p.name)}</h1><p>${esc(p.spec)} — ${inr(p.price)}. ${esc(p.about)}</p><p>Order on WhatsApp ${WA_SHOW}.</p></noscript></div>`);
  fs.writeFileSync(path.join(ROOT, file), html);
  sitemap.push({loc:url, pr:"0.7"});
}

// ---------- sitemap + robots ----------
const today = new Date().toISOString().slice(0,10);
fs.writeFileSync(path.join(ROOT,"sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  sitemap.map(s=>`  <url><loc>${esc(s.loc)}</loc><lastmod>${today}</lastmod><priority>${s.pr}</priority></url>`).join("\n") + `\n</urlset>\n`);
fs.writeFileSync(path.join(ROOT,"robots.txt"), `User-agent: *\nAllow: /\nDisallow: /cart.html\nDisallow: /product.html\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);
console.log(`SEO build done: ${P.length} product pages, ${sitemap.length} URLs in sitemap, site = ${SITE_URL}`);

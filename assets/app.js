/* Sabari Global Technology — shared site script (data, header/footer, cart, WhatsApp ordering, page logic) */
(function(){
"use strict";
const HOME = "index.html";
/* WA receives every cart order and enquiry form. WA2 is the second WhatsApp number shown beside it. */
const WA = "919777927779", WA_SHOW = "+91 97779 27779";
const WA2 = "917200181945", WA2_SHOW = "+91 72001 81945";
const FREE_SHIP = 4999, SHIP_FEE = 149;
const waLink = (t, num=WA) => "https://wa.me/" + num + "?text=" + encodeURIComponent(t);
const inr = n => "₹" + Math.round(n).toLocaleString("en-IN");
const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => [...r.querySelectorAll(s)];
const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

/* ---------- Icons ---------- */
const I = {
  cart:'<svg class="ic" viewBox="0 0 24 24"><circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2 3h3l2.6 12.4a1.5 1.5 0 0 0 1.5 1.1h8.8a1.5 1.5 0 0 0 1.5-1.1L21 7H6"/></svg>',
  heart:'<svg class="ic" viewBox="0 0 24 24"><path d="M12 20s-7.5-4.6-9.2-9.3C1.6 7.3 4 4 7.3 4c2 0 3.6 1.1 4.7 2.7C13.1 5.1 14.7 4 16.7 4 20 4 22.4 7.3 21.2 10.7 19.5 15.4 12 20 12 20z"/></svg>',
  search:'<svg class="ic" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  user:'<svg class="ic" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>',
  menu:'<svg class="ic" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  arrow:'<svg class="ic" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  chev:'<svg class="ic" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg>',
  close:'<svg class="ic" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  trash:'<svg class="ic" viewBox="0 0 24 24"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg>',
  shield:'<svg class="ic" viewBox="0 0 24 24"><path d="M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6z"/><path d="m9 12 2 2 4-4"/></svg>',
  truck:'<svg class="ic" viewBox="0 0 24 24"><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/></svg>',
  ret:'<svg class="ic" viewBox="0 0 24 24"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>',
  lock:'<svg class="ic" viewBox="0 0 24 24"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>',
  check:'<svg class="ic" viewBox="0 0 24 24"><path d="m5 12 4 4 10-10"/></svg>',
  chat:'<svg class="ic" viewBox="0 0 24 24"><path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 21l2.1-5.4A8.4 8.4 0 1 1 21 11.5z"/></svg>',
  phone:'<svg class="ic" viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>',
  mail:'<svg class="ic" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
  clock:'<svg class="ic" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  pin:'<svg class="ic" viewBox="0 0 24 24"><path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/></svg>',
  filter:'<svg class="ic" viewBox="0 0 24 24"><path d="M3 5h18l-7 8v6l-4-2v-4z"/></svg>',
  eye:'<svg class="ic" viewBox="0 0 24 24"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
  laptop:'<svg class="ic" viewBox="0 0 24 24"><rect x="4" y="5" width="16" height="10" rx="1.5"/><path d="M2 19h20l-2-4H4z"/></svg>',
  desktop:'<svg class="ic" viewBox="0 0 24 24"><rect x="2" y="4" width="13" height="10" rx="1.5"/><path d="M8.5 14v4M5 18h7"/><rect x="17.5" y="4" width="4.5" height="14" rx="1"/><path d="M19.7 7v.1"/></svg>',
  printer:'<svg class="ic" viewBox="0 0 24 24"><path d="M7 8V3h10v5"/><rect x="3" y="8" width="18" height="9" rx="2"/><path d="M7 14h10v7H7zM17.5 11h.1"/></svg>',
  router:'<svg class="ic" viewBox="0 0 24 24"><rect x="3" y="14" width="18" height="6" rx="2"/><path d="M7 17h.1M10.5 17h.1M17 14V9M14 7a4.2 4.2 0 0 1 6 0M11.8 4.6a7.4 7.4 0 0 1 10.4 0"/></svg>',
  refresh:'<svg class="ic" viewBox="0 0 24 24"><rect x="5" y="7.5" width="14" height="8.5" rx="1.5"/><path d="M3 19.5h18M8 4.5a8 8 0 0 1 8 0M16 2.2v2.6h-2.6"/></svg>',
  tag:'<svg class="ic" viewBox="0 0 24 24"><path d="M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9z"/><path d="M7.5 7.5h.1"/></svg>',
  wrench:'<svg class="ic" viewBox="0 0 24 24"><path d="M14.5 6.5a4.5 4.5 0 0 1 5.8-1.6l-2.9 2.9 1.8 1.8 2.6-2.6a4.5 4.5 0 0 1-6 5.6L8 20.4a2 2 0 0 1-2.9-2.9l7.8-7.8a4.5 4.5 0 0 1 1.6-3.2z"/></svg>',
  swap:'<svg class="ic" viewBox="0 0 24 24"><path d="M4 8h14l-4-4M20 16H6l4 4"/></svg>',
};
const WA_SVG = '<svg viewBox="0 0 32 32"><path d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3zm0 23.6c-2 0-4-.5-5.6-1.6l-.4-.2-3.9 1 1-3.8-.3-.4A10.6 10.6 0 1 1 16 26.6zm5.8-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1a8.7 8.7 0 0 1-4.3-3.8c-.3-.6.3-.5 1-1.7.1-.2 0-.4 0-.5l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.6 3.6 0 0 0-1.1 2.7 6.3 6.3 0 0 0 1.3 3.3 14.4 14.4 0 0 0 5.5 4.9c2 .9 2.8.9 3.9.8a3.3 3.3 0 0 0 2.1-1.5 2.7 2.7 0 0 0 .2-1.5c-.1-.2-.3-.3-.6-.4z"/></svg>';
const LOGO_SVG = c => `<svg viewBox="0 0 42 32" fill="none" stroke="${c}" stroke-width="2.4"><rect x="6" y="3" width="30" height="20" rx="2"/><path d="M2 27h38l-3 3H5z" fill="${c}"/></svg>`;

/* ---------- Images (real product photos in assets/img/) ---------- */
const IMG = f => "assets/img/" + f + ".webp";
const imgTag = (p, cls = "", eager = false) => `<img class="pimg ${p.mult ? "mult" : ""} ${cls}" src="${IMG(p.img)}" alt="${esc(p.name)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;

/* ---------- Data (example catalogue — edit prices/specs to match your stock) ---------- */
const CATS = [
  {name:"Ultrabooks", sub:"Lightweight & Thin", img:"dell-xps-13-plus"},
  {name:"Gaming Laptops", sub:"High Performance", img:"msi-katana-15"},
  {name:"Business Laptops", sub:"Power & Productivity", img:"lenovo-thinkpad-x1-carbon"},
  {name:"2-in-1 Laptops", sub:"Versatile & Flexible", img:"dell-inspiron-2-in-1"},
  {name:"Student Laptops", sub:"Study Smart", img:"acer-aspire-lite-15"},
  {name:"Refurbished Laptops", sub:"Pre-owned, Lower Price", img:"dell-latitude-5440"},
  {name:"Desktops", sub:"Gaming PCs & Workstations", img:"dell-precision-3680"},
  {name:"Accessories", sub:"Complete Your Setup", img:"headphones-copper"},
];
CATS.forEach(c => c.slug = slug(c.name));
const S = (cpu,gpu,display,ram,storage,os,weight,battery) => ({Processor:cpu,Graphics:gpu,Display:display,Memory:ram,Storage:storage,"Operating System":os,Weight:weight,Battery:battery});
const D = (cpu,gpu,ram,storage,os,extra) => ({Processor:cpu,Graphics:gpu,Memory:ram,Storage:storage,"Operating System":os,...extra,Warranty:"3 years"});
const P = [
  /* ---- the five from the homepage design ---- */
  {id:1,name:"Apple MacBook Air M3",spec:'13.6" | 8GB | 256GB SSD',price:104900,mrp:114900,rating:4.5,rev:128,cat:"Ultrabooks",brand:"Apple",img:"macbook-air-m3",popular:1,
    specs:S("Apple M3 (8-core CPU)","8-core GPU",'13.6" Liquid Retina, 2560×1664',"8GB unified memory","256GB SSD","macOS","1.24 kg","Up to 18 hours"),
    about:"A thin, fanless laptop that stays silent and cool through a full day of work, study and streaming. The M3 chip handles photo editing and light video work with ease."},
  {id:2,name:"Dell XPS 13 Plus",spec:'13.4" | 16GB | 512GB SSD',price:129990,mrp:149990,rating:4.5,rev:98,cat:"Ultrabooks",brand:"Dell",img:"dell-xps-13-plus",popular:1,
    specs:S("Intel Core i7-1360P","Intel Iris Xe",'13.4" FHD+ 1920×1200 InfinityEdge',"16GB LPDDR5","512GB PCIe NVMe SSD","Windows 11 Home","1.26 kg","Up to 12 hours"),
    about:"A minimalist premium ultrabook with an edge-to-edge keyboard, haptic touchpad and a sharp display in a compact aluminium body."},
  {id:3,name:"HP Spectre x360 14",spec:'14.0" | 16GB | 512GB SSD',price:119990,mrp:139990,rating:4.5,rev:87,cat:"2-in-1 Laptops",brand:"HP",img:"hp-spectre-x360-14",popular:1,
    specs:S("Intel Core Ultra 7 155H","Intel Arc Graphics",'14" 2.8K OLED touch, 120Hz',"16GB LPDDR5x","512GB SSD","Windows 11 Home","1.44 kg","Up to 13 hours"),
    about:"A convertible that folds from laptop to tablet. The OLED touchscreen and included pen make it great for notes, sketching and presentations."},
  {id:4,name:"Lenovo ThinkPad X1 Carbon",spec:'14.0" | 16GB | 512GB SSD',price:124990,mrp:149990,rating:4.5,rev:74,cat:"Business Laptops",brand:"Lenovo",img:"lenovo-thinkpad-x1-carbon",popular:1,
    specs:S("Intel Core Ultra 7 155U","Intel Graphics",'14" WUXGA 1920×1200 anti-glare',"16GB LPDDR5x","512GB SSD","Windows 11 Pro","1.09 kg","Up to 15 hours"),
    about:"The classic business laptop: an excellent keyboard, strong security features and a carbon-fibre body that weighs just over a kilo."},
  {id:5,name:"ASUS ROG Zephyrus G14",spec:'14.0" | 16GB | 1TB SSD | RTX 4060',price:159990,mrp:179990,rating:4.5,rev:65,cat:"Gaming Laptops",brand:"ASUS",img:"asus-rog-zephyrus-g14",popular:1,
    specs:S("AMD Ryzen 9 8945HS","NVIDIA GeForce RTX 4060 8GB",'14" 3K OLED, 120Hz',"16GB LPDDR5x","1TB PCIe 4.0 SSD","Windows 11 Home","1.5 kg","Up to 10 hours"),
    about:"Serious gaming power in a portable 14-inch body. Equally good for creators who edit video and 3D on the go."},

  /* ---- more laptops ---- */
  {id:6,name:"Acer Swift Go 14",spec:'14.0" OLED | 16GB | 512GB SSD',price:64990,mrp:79990,rating:4.3,rev:142,cat:"Ultrabooks",brand:"Acer",img:"acer-swift-go-14",
    specs:S("Intel Core Ultra 5 125H","Intel Arc Graphics",'14" 2.8K OLED, 90Hz',"16GB LPDDR5","512GB SSD","Windows 11 Home","1.32 kg","Up to 12 hours"),
    about:"An affordable OLED ultrabook with modern Intel Core Ultra performance, ideal for professionals and students who want a premium screen."},
  {id:7,name:"MSI Katana 15",spec:'15.6" 144Hz | 16GB | 512GB | RTX 4050',price:89990,mrp:109990,rating:4.4,rev:211,cat:"Gaming Laptops",brand:"MSI",img:"msi-katana-15",
    specs:S("Intel Core i7-13620H","NVIDIA GeForce RTX 4050 6GB",'15.6" FHD, 144Hz',"16GB DDR5","512GB NVMe SSD","Windows 11 Home","2.25 kg","Up to 6 hours"),
    about:"A value gaming laptop with a fast 144Hz screen, per-key RGB keyboard and RTX graphics that runs current games smoothly at 1080p."},
  {id:8,name:"Lenovo IdeaPad Slim 3",spec:'15.6" | 8GB | 512GB SSD',price:42990,mrp:54990,rating:4.2,rev:336,cat:"Student Laptops",brand:"Lenovo",img:"lenovo-ideapad-slim-3",
    specs:S("Intel Core i5-12450H","Intel UHD Graphics",'15.6" FHD anti-glare',"8GB DDR4","512GB SSD","Windows 11 Home + Office","1.62 kg","Up to 8 hours"),
    about:"A dependable everyday laptop for classes, assignments and online learning, with a full-size keyboard and number pad."},
  {id:9,name:"HP Victus 15",spec:'15.6" 144Hz | 16GB | 512GB | RTX 3050',price:69990,mrp:84990,rating:4.3,rev:189,cat:"Gaming Laptops",brand:"HP",img:"hp-victus-15",
    specs:S("AMD Ryzen 5 7535HS","NVIDIA GeForce RTX 3050 4GB",'15.6" FHD, 144Hz',"16GB DDR5","512GB SSD","Windows 11 Home","2.29 kg","Up to 7 hours"),
    about:"An entry-level gaming laptop that balances price and performance, good for esports titles and college work alike."},
  {id:10,name:"Dell Latitude 5440",spec:'14.0" | 16GB | 512GB SSD',price:79990,mrp:94990,rating:4.4,rev:57,cat:"Business Laptops",brand:"Dell",img:"dell-latitude-5440",
    specs:S("Intel Core i5-1335U","Intel Iris Xe",'14" FHD anti-glare',"16GB DDR4","512GB SSD","Windows 11 Pro","1.4 kg","Up to 11 hours"),
    about:"A durable office laptop built for teams, with business-grade security and easy servicing."},
  {id:11,name:"ASUS Vivobook Flip 14",spec:'14.0" Touch | 8GB | 512GB SSD',price:54990,mrp:64990,rating:4.2,rev:93,cat:"2-in-1 Laptops",brand:"ASUS",img:"asus-vivobook-flip-14",
    specs:S("Intel Core i5-1335U","Intel Iris Xe",'14" FHD touch, 360° hinge',"8GB DDR4","512GB SSD","Windows 11 Home","1.5 kg","Up to 9 hours"),
    about:"A budget-friendly 2-in-1 with a touchscreen and 360° hinge, handy for notes, reading and video calls."},
  {id:12,name:"Dell Precision 3680 Tower",spec:'Core i9 | 32GB | 1TB SSD | RTX A2000',price:189990,mrp:219990,rating:4.6,rev:21,cat:"Desktops",brand:"Dell",img:"dell-precision-3680",
    specs:D("Intel Core i9-14900K","NVIDIA RTX A2000 12GB","32GB DDR5","1TB NVMe SSD","Windows 11 Pro",{Display:"Monitor and peripherals shown with the tower"}),
    about:"An ISV-certified desktop workstation for CAD, rendering, simulation and heavy video work."},
  {id:13,name:"Acer Aspire Lite 15",spec:'15.6" | 8GB | 512GB SSD',price:34990,mrp:44990,rating:4.1,rev:402,cat:"Student Laptops",brand:"Acer",img:"acer-aspire-lite-15",
    specs:S("Intel Core i3-1215U","Intel UHD Graphics",'15.6" FHD',"8GB DDR4","512GB SSD","Windows 11 Home","1.59 kg","Up to 7 hours"),
    about:"A light laptop at an entry price, ideal for school work, browsing and streaming."},
  {id:14,name:"Apple MacBook Pro 14 (M3 Pro)",spec:'14.2" | 18GB | 512GB SSD',price:199900,mrp:219900,rating:4.7,rev:83,cat:"Ultrabooks",brand:"Apple",img:"macbook-pro-14",
    specs:S("Apple M3 Pro (11-core CPU)","14-core GPU",'14.2" Liquid Retina XDR, 120Hz',"18GB unified memory","512GB SSD","macOS","1.61 kg","Up to 17 hours"),
    about:"A pro laptop for developers, editors and designers, with a bright XDR display, strong speakers and all-day battery life."},
  {id:15,name:"Dell Inspiron 14 2-in-1",spec:'14.0" Touch | 16GB | 512GB SSD',price:72990,mrp:84990,rating:4.3,rev:66,cat:"2-in-1 Laptops",brand:"Dell",img:"dell-inspiron-2-in-1",
    specs:S("Intel Core i5-1335U","Intel Iris Xe",'14" FHD+ touch, 360° hinge',"16GB DDR5","512GB SSD","Windows 11 Home + Office","1.6 kg","Up to 10 hours"),
    about:"Use it as a laptop, a tent for video or a tablet for notes. A flexible all-rounder for home and office."},
  {id:16,name:"MSI Vector 16 HX",spec:'16.0" 240Hz | 16GB | 1TB | RTX 4060',price:179990,mrp:204990,rating:4.5,rev:48,cat:"Gaming Laptops",brand:"MSI",img:"msi-vector-16-hx",
    specs:S("Intel Core i9 HX series","NVIDIA GeForce RTX 4060 8GB",'16" QHD+, 240Hz',"16GB DDR5","1TB NVMe SSD","Windows 11 Home","2.7 kg","Up to 6 hours"),
    about:"A high-refresh 16-inch gaming laptop with a flagship Intel HX processor and a roomy 1TB SSD."},
  {id:17,name:"MSI Raider 16 OLED",spec:'16.0" OLED | 32GB | 2TB | RTX 5090',price:399990,mrp:439990,rating:4.8,rev:19,cat:"Gaming Laptops",brand:"MSI",img:"msi-raider-16-oled",
    specs:S("Intel Core Ultra 9 290HX Plus","NVIDIA GeForce RTX 5090 24GB",'16" OLED, 240Hz',"32GB DDR5","2TB NVMe SSD","Windows 11 Pro","2.8 kg","Up to 5 hours"),
    about:"Desktop-class power in a laptop: the top-tier GPU and an OLED panel make it a flagship for gamers and 3D creators."},
  {id:18,name:"Acer Predator Helios 15",spec:'15.6" 144Hz | 16GB | 512GB | RTX 4060',price:124990,mrp:144990,rating:4.4,rev:72,cat:"Gaming Laptops",brand:"Acer",img:"acer-predator-helios-15",
    specs:S("Intel Core i7-13700HX","NVIDIA GeForce RTX 4060 8GB",'15.6" FHD, 144Hz',"16GB DDR5","512GB NVMe SSD","Windows 11 Home","2.6 kg","Up to 6 hours"),
    about:"A classic Predator build with strong cooling, a backlit RGB keyboard and plenty of power for AAA games."},
  {id:19,name:"ASUS ROG Strix SCAR 18",spec:'18.0" 240Hz | 32GB | 2TB | RTX 5080',price:329990,mrp:359990,rating:4.7,rev:31,cat:"Gaming Laptops",brand:"ASUS",img:"asus-rog-strix-scar-18",
    specs:S("Intel Core Ultra 9 275HX","NVIDIA GeForce RTX 5080 16GB",'18" QHD+, 240Hz',"32GB DDR5","2TB NVMe SSD","Windows 11 Home","3.1 kg","Up to 5 hours"),
    about:"A big-screen esports and creator machine with serious cooling and a fast QHD+ display."},
  {id:20,name:"Lenovo Legion Slim 5",spec:'16.0" 165Hz | 16GB | 1TB | RTX 4060',price:134990,mrp:154990,rating:4.5,rev:102,cat:"Gaming Laptops",brand:"Lenovo",img:"lenovo-legion-slim-5",
    specs:S("AMD Ryzen 7 7840HS","NVIDIA GeForce RTX 4060 8GB",'16" 2.5K, 165Hz',"16GB DDR5","1TB NVMe SSD","Windows 11 Home","2.3 kg","Up to 8 hours"),
    about:"A slim, light-coloured gaming laptop that looks at home in class and on the desk, with strong 2.5K performance."},
  {id:21,name:"Lenovo LOQ 15",spec:'15.6" 144Hz | 16GB | 512GB | RTX',price:84990,mrp:99990,rating:4.4,rev:158,cat:"Gaming Laptops",brand:"Lenovo",img:"lenovo-loq-15",
    specs:S("AMD Ryzen 7","NVIDIA GeForce RTX graphics",'15.6" FHD, 144Hz',"16GB RAM","512GB SSD","Windows 11 Home","2.4 kg","Up to 7 hours"),
    about:"A well-priced gaming laptop with a 144Hz screen, RTX graphics and a keyboard built for long sessions."},
  {id:22,name:"Machenike T58-D1",spec:'15.6" 144Hz | 16GB | 512GB | RTX 3060',price:79990,mrp:94990,rating:4.1,rev:44,cat:"Gaming Laptops",brand:"Machenike",img:"machenike-t58-d1",
    specs:S("Intel Core i7-12700H","NVIDIA GeForce RTX 3060 6GB",'15.6" FHD, 144Hz',"16GB DDR4","512GB NVMe SSD","Windows 11 Home","2.4 kg","Up to 5 hours"),
    about:"A performance-first gaming laptop with a red-backlit keyboard and a fast panel at a sharp price."},
  {id:23,name:"Clevo Custom Gaming Laptop",spec:'15.6" 144Hz | 32GB | 1TB | RTX 4070',price:149990,mrp:169990,rating:4.3,rev:26,cat:"Gaming Laptops",brand:"Clevo",img:"clevo-gaming-laptop",
    specs:S("Intel Core i7-13700H","NVIDIA GeForce RTX 4070 8GB",'15.6" QHD, 165Hz',"32GB DDR5","1TB NVMe SSD","Windows 11 Home","2.1 kg","Up to 6 hours"),
    about:"A custom-configurable gaming laptop for buyers who want to choose their own memory and storage."},

  /* ---- desktops & workstations ---- */
  {id:24,name:"iBUYPOWER Pro Gaming PC",spec:'Core i7 | 32GB | 1TB | RTX 4070 + Monitor',price:174990,mrp:199990,rating:4.5,rev:37,cat:"Desktops",brand:"iBUYPOWER",img:"ibuypower-gaming-pc",
    specs:D("Intel Core i7-13700KF","NVIDIA GeForce RTX 4070 12GB","32GB DDR5 RGB","1TB NVMe SSD","Windows 11 Home",{Cooling:"Liquid cooled",Included:"Monitor, RGB keyboard and mouse"}),
    about:"A ready-to-play tower with a tempered-glass RGB case, plus a monitor, keyboard and mouse in the box."},
  {id:25,name:"Gaming Desktop with Monitor",spec:'Core i7 | 16GB | 1TB | RTX 4060 Ti',price:109990,mrp:129990,rating:4.3,rev:52,cat:"Desktops",brand:"Sabari Global",img:"gaming-desktop-asus-monitor",
    specs:D("Intel Core i7-13700F","NVIDIA GeForce RTX 4060 Ti 8GB","16GB DDR5","1TB NVMe SSD","Windows 11 Home",{Included:"Gaming monitor, keyboard and mouse"}),
    about:"A complete gaming setup in one purchase: a purple-lit glass tower, monitor and peripherals."},
  {id:26,name:"MSI Aegis Gaming Desktop",spec:'Core i7 | 32GB | 1TB | RTX 4070',price:159990,mrp:184990,rating:4.5,rev:29,cat:"Desktops",brand:"MSI",img:"msi-aegis-desktop",mult:1,
    specs:D("Intel Core i7-13700F","NVIDIA GeForce RTX 4070 12GB","32GB DDR5","1TB NVMe SSD","Windows 11 Home",{Form:"Compact tower"}),
    about:"A compact gaming tower with an aggressive design that fits easily on a desk next to your monitor."},
  {id:27,name:"RGB Liquid-Cooled Gaming PC",spec:'Core i9 | 64GB | 2TB | RTX 4080',price:239990,mrp:274990,rating:4.6,rev:18,cat:"Desktops",brand:"Sabari Global",img:"rgb-liquid-cooled-pc",
    specs:D("Intel Core i9-14900K","NVIDIA GeForce RTX 4080 16GB","64GB DDR5 RGB","2TB NVMe SSD","Windows 11 Pro",{Cooling:"Custom liquid loop",Case:"Tempered glass, 3 RGB fans"}),
    about:"A showpiece build with a liquid-cooling loop and RGB fans, tuned for 4K gaming, streaming and rendering."},

  /* ---- accessories ---- */
  {id:28,name:"Pearl White Wireless Headphones",spec:"Bluetooth 5.3 | 40 hr battery | Foldable",price:3499,mrp:5499,rating:4.3,rev:287,cat:"Accessories",brand:"Sabari Global",img:"headphones-white",
    specs:{Type:"On-ear wireless headphones",Connectivity:"Bluetooth 5.3, 3.5 mm cable included",Battery:"Up to 40 hours",Charging:"USB-C",Warranty:"1 year"},about:"Lightweight, foldable headphones with soft ear cushions for study, calls and travel."},
  {id:29,name:"Studio Copper Over-Ear Headphones",spec:"Hi-Fi drivers | Wired + wireless | Premium build",price:12999,mrp:17999,rating:4.6,rev:121,cat:"Accessories",brand:"Sabari Global",img:"headphones-copper",
    specs:{Type:"Over-ear studio headphones",Connectivity:"Bluetooth 5.2 and detachable cable",Battery:"Up to 30 hours",Drivers:"50 mm dynamic",Warranty:"1 year"},about:"Premium over-ear headphones with a copper-finish frame and deep, balanced sound."},
  {id:30,name:"True Wireless Earbuds with Case",spec:"Bluetooth 5.3 | Charging case | Touch controls",price:1999,mrp:3499,rating:4.2,rev:640,cat:"Accessories",brand:"Sabari Global",img:"earbuds",
    specs:{Type:"True wireless earbuds",Connectivity:"Bluetooth 5.3",Battery:"6 hours + 24 hours with case",Charging:"USB-C",Warranty:"1 year"},about:"Pocket-size earbuds with a charging case, clear calls and one-touch controls."},
  {id:31,name:"Classic Smartwatch (Milanese Loop)",spec:'1.7" display | Heart-rate | Steel loop band',price:8999,mrp:12999,rating:4.4,rev:96,cat:"Accessories",brand:"Sabari Global",img:"smartwatch-classic",
    specs:{Type:"Smartwatch",Display:'1.7" always-on',Sensors:"Heart rate, SpO2, sleep",Battery:"Up to 5 days",Warranty:"1 year"},about:"A classic square smartwatch with a magnetic steel loop band that dresses up or down."},
  {id:32,name:"Sport Smartwatch",spec:'1.4" AMOLED | GPS | 5 ATM water resistant',price:5999,mrp:8999,rating:4.3,rev:214,cat:"Accessories",brand:"Sabari Global",img:"smartwatch-sport",
    specs:{Type:"Sports smartwatch",Display:'1.4" AMOLED',Sensors:"GPS, heart rate, SpO2",Battery:"Up to 10 days",Warranty:"1 year"},about:"A round sports watch with a bright AMOLED screen, built-in GPS and over a week of battery."},
  {id:33,name:"Google Pixel 8 Pro Combo",spec:"Phone + Watch + Buds",price:119999,mrp:134999,rating:4.5,rev:58,cat:"Accessories",brand:"Google",img:"pixel-bundle",
    specs:{Type:"Phone, watch and earbuds bundle",Phone:"Google Pixel 8 Pro",Wearable:"Pixel Watch",Audio:"Pixel Buds",Warranty:"1 year"},about:"A matched set of phone, smartwatch and earbuds in Bay blue. Ask us on WhatsApp for current stock and colours."},
  {id:34,name:"Gaming Monitor, Keyboard & Mouse Combo",spec:'24" 165Hz | Mechanical keyboard | RGB mouse',price:21999,mrp:28999,rating:4.4,rev:77,cat:"Accessories",brand:"Sabari Global",img:"monitor-combo",
    specs:{Type:"Desktop setup bundle",Monitor:'24" FHD, 165Hz',Keyboard:"Mechanical, backlit",Mouse:"RGB gaming mouse, 12,000 DPI",Warranty:"1 year"},about:"Everything you need to complete a desk setup: a fast monitor, mechanical keyboard and gaming mouse."},
];
/* ---------- Refurbished laptops ----------
   [id, id of the same model in the list above, refurbished price]. Photo and specs come from that model and its
   new price is shown crossed out. EXAMPLE STOCK AND PRICES: edit, add or delete lines to match your real units,
   then run: node seo/build.js */
[
  [101, 10, 44990],  /* Dell Latitude 5440 */
  [102,  4, 72990],  /* Lenovo ThinkPad X1 Carbon */
  [103,  8, 26990],  /* Lenovo IdeaPad Slim 3 */
  [104, 13, 21990],  /* Acer Aspire Lite 15 */
  [105, 15, 42990],  /* Dell Inspiron 14 2-in-1 */
  [106, 11, 32990],  /* ASUS Vivobook Flip 14 */
  [107,  2, 74990],  /* Dell XPS 13 Plus */
  [108,  1, 69990],  /* Apple MacBook Air M3 */
  [109,  9, 43990],  /* HP Victus 15 */
  [110,  7, 57990],  /* MSI Katana 15 */
].forEach(([id, from, price]) => {
  const b = P.find(x => x.id === from);
  P.push({...b, id, price, mrp:b.price, name:"Refurbished "+b.name, cat:"Refurbished Laptops", refurb:1, popular:0, rating:0, rev:0, og:slug(b.name),
    specs:{Condition:"Refurbished (pre-owned)", ...b.specs, Battery:"Ask us for this unit's battery health", Warranty:"Ask us for the warranty on this unit"},
    about:"A pre-owned "+b.name+" at a lower price than new. Ask us on WhatsApp for photos, cosmetic condition and battery health of the exact unit before you pay."});
});
P.forEach(p => {
  p.slug = slug(p.name);
  p.off = Math.round((1 - p.price / p.mrp) * 100);
});
/* ---------- Main site sections, in menu order ----------
   Sections with "cats" list products from P above. The others are enquiry pages (no catalogue yet). */
const DEPTS = [
  {key:"laptops", name:"Laptops", sub:"New laptops for work, study & gaming", url:"laptops.html", img:"dell-xps-13-plus", cats:["Ultrabooks","Gaming Laptops","Business Laptops","2-in-1 Laptops","Student Laptops"]},
  {key:"desktops", name:"Desktops", sub:"Gaming PCs & workstations", url:"desktops.html", img:"dell-precision-3680", cats:["Desktops"]},
  {key:"printers", name:"Printers", sub:"Home, office & billing", url:"printers.html", icon:"printer"},
  {key:"networking", name:"Networking Products", sub:"Routers, switches & cabling", url:"networking-products.html", icon:"router"},
  {key:"refurbished", name:"Refurbished Laptops", sub:"Pre-owned, for a smaller budget", url:"refurbished-laptops.html", icon:"refresh", cats:["Refurbished Laptops"]},
  {key:"sales", name:"Sales Enquiry", sub:"Prices, stock & bulk orders", url:"sales-enquiry.html", icon:"tag"},
  {key:"service", name:"Service Enquiry", sub:"Repairs, upgrades & setup", url:"service-enquiry.html", icon:"wrench"},
];
const BRANDS = ["Dell","HP","Lenovo","ASUS","Acer","MSI","Apple"];
const NEW = P.filter(p => !p.refurb);   /* offers and "up to x% off" claims use new products only */
const byId = id => P.find(p => p.id == id);

/* ---------- Storage ---------- */
const store = {
  get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},
  set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
};
let cart = store.get("lp_cart",{});
let wish = store.get("lp_wish",[]);
const saveCart = () => store.set("lp_cart", cart);
const cartItems = () => Object.entries(cart).map(([id,q]) => ({p:byId(id), q})).filter(i => i.p && i.q > 0);
const cartTotal = () => cartItems().reduce((s,i) => s + i.q * i.p.price, 0);

/* ---------- Shared layout ---------- */
const page = document.body.dataset.page || "home";
const dept = document.body.dataset.dept || "";
const here = dept || page;
const NAV = [["home","Home",HOME], ...DEPTS.map(d=>[d.key,d.name,d.url])];
/* Sales and Service are shown as buttons in the desktop header, and as links in the phone menu */
const ENQ = DEPTS.filter(d=>d.key==="sales" || d.key==="service");
const enqBtns = () => ENQ.map(d=>`<a class="enq-btn ${d.key}${d.key===here?" active":""}" href="${d.url}"${d.key===here?' aria-current="page"':""}>${I[d.icon]}<span>${d.name}</span></a>`).join("");
const MORE = [
  ["shop","Shop","shop.html"],
  ["accessories","Accessories","shop.html#cat-accessories"],
  ["deals","Deals","deals.html"],
  ["about","About Us","about.html"],
  ["contact","Contact Us","contact.html"],
];
const navLi = ([k,l,h]) => `<li class="n-${k}"><a href="${h}"${k===here?' class="active" aria-current="page"':""}>${l}</a></li>`;
const waNums = sep => [[WA,WA_SHOW],[WA2,WA2_SHOW]].map(([n,s])=>`<a class="wa-num" href="#" data-wa-num="${n}" data-wa="Hi Sabari Global Technology, I'd like to order a gadget.">${s}</a>`).join(sep);
function header(){
  const mark = `<span class="mark">${LOGO_SVG("#fff")}</span>`;
  return `
  <div class="topbar"><div class="wrap">
    <div class="tb-msg">
      <span>${I.truck}<b>Free shipping</b> on orders over ${inr(FREE_SHIP)}</span>
      <span>${I.shield}100% genuine products</span>
      <span class="tb-wa">${I.chat}WhatsApp ${waNums(" / ")}</span>
    </div>
    <div class="links"><a href="#" data-wa="Hi Sabari Global Technology, I want to track my order. Order ID: ">Track Order</a><a href="contact.html">Help Center</a></div>
  </div></div>
  <header class="site-head" id="navbar"><div class="wrap head-row">
    <a href="${HOME}" class="logo" aria-label="Sabari Global Technology home">${mark}<span><b>Sabari <em>Global</em></b><small>Technology</small></span></a>
    <form class="search" id="searchForm" role="search">
      <input id="q" type="search" placeholder="Search products..." aria-label="Search">
      <select id="qcat" aria-label="Category"><option value="all">All</option>${CATS.map(c=>`<option value="${c.slug}">${c.name}</option>`).join("")}</select>
      <button type="submit" aria-label="Search">${I.search}</button>
    </form>
    <div class="hicons">
      <button class="hicon search-btn" id="searchBtn" type="button" aria-label="Search">${I.search}</button>
      <a class="hicon" href="shop.html#wishlist" aria-label="Wishlist">${I.heart}<span class="lbl">Wishlist</span><span class="badge" id="wishCount" hidden>0</span></a>
      <button class="hicon" id="cartBtn" type="button" aria-label="Cart">${I.cart}<span class="lbl">Cart</span><span class="badge" id="cartCount">0</span></button>
      <button class="hicon menu-btn" id="menuBtn" type="button" aria-label="Open menu">${I.menu}</button>
    </div>
    <div class="enq-btns">${enqBtns()}</div>
  </div>
  <nav class="head-nav" aria-label="Main"><div class="wrap">
    <ul class="navlinks">
      <li class="cat-wrap" id="catWrap">
        <button class="cat-btn" id="catBtn" type="button" aria-expanded="false" aria-controls="catMenu">${I.menu}Categories ${I.chev}</button>
        <div class="cat-menu" id="catMenu">${CATS.map(c=>`<a class="cm" href="shop.html#cat-${c.slug}"><img src="${IMG(c.img)}" alt="" loading="lazy"><span>${c.name}<small>${c.sub}</small></span></a>`).join("")}<a class="cm all" href="shop.html">Browse all products ${I.arrow}</a></div>
      </li>
      ${NAV.filter(([k])=>!ENQ.some(d=>d.key===k)).map(navLi).join("")}
    </ul>
    <ul class="navlinks more">${MORE.filter(([k])=>k!=="accessories").map(navLi).join("")}</ul>
  </div></nav></header>
  <div class="enq-bar"><div class="wrap">${enqBtns()}</div></div>
  <nav class="mnav" id="mnav" aria-label="Menu">
    <div class="mnav-head"><a href="${HOME}" class="logo">${mark}<span><b>Sabari <em>Global</em></b><small>Technology</small></span></a><button id="mnavClose" type="button" aria-label="Close menu">${I.close}</button></div>
    ${NAV.map(([k,l,h])=>`<a class="ml ${k===here?"active":""}" href="${h}">${l}${I.arrow.replace('class="ic"','class="ic" style="width:16px;height:16px;opacity:.4"')}</a>`).join("")}
    <h5>More</h5>
    ${MORE.map(([k,l,h])=>`<a class="ml ${k===here?"active":""}" href="${h}">${l}${I.arrow.replace('class="ic"','class="ic" style="width:16px;height:16px;opacity:.4"')}</a>`).join("")}
    <h5>Browse by type</h5>
    <div class="mcats">${CATS.map(c=>`<a href="shop.html#cat-${c.slug}"><img src="${IMG(c.img)}" alt="" loading="lazy">${c.name}</a>`).join("")}</div>
    <a class="btn btn-wa" href="#" data-wa="Hi Sabari Global Technology, I need help choosing a laptop.">${WA_SVG}Chat on WhatsApp</a>
    <div class="mnav-wa">${waNums("")}</div>
  </nav>`;
}
function footer(){
  return `
  <footer class="dark"><div class="wrap">
    <div class="news">
      <svg class="ic env" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>
      <div class="txt"><div class="eyebrow">Stay Updated</div><h3>Subscribe to Our Newsletter</h3><p>Get the latest deals, new arrivals, and exclusive offers.</p></div>
      <form id="newsForm"><input id="newsEmail" type="email" required placeholder="Enter your email address" aria-label="Email address"><button type="submit">SUBSCRIBE</button></form>
    </div>
    <div class="foot-grid">
      <div>
        <a href="${HOME}" class="logo"><span class="mark">${LOGO_SVG("#fff")}</span><span><b>Sabari <em>Global</em></b><small>Technology</small></span></a>
        <p>Your one-stop destination for premium laptops and gadgets. Quality, trust, and performance guaranteed.</p>
        <div class="social">
          <a href="https://facebook.com" target="_blank" rel="noopener" aria-label="Facebook"><svg class="ic" viewBox="0 0 24 24"><path d="M15 3h-2.5A3.5 3.5 0 0 0 9 6.5V10H6v4h3v7h4v-7h3l1-4h-4V7a1 1 0 0 1 1-1h2z"/></svg></a>
          <a href="https://instagram.com" target="_blank" rel="noopener" aria-label="Instagram"><svg class="ic" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/></svg></a>
          <a href="https://x.com" target="_blank" rel="noopener" aria-label="X"><svg class="ic" viewBox="0 0 24 24"><path d="M4 4l16 16M20 4 4 20"/></svg></a>
          <a href="https://youtube.com" target="_blank" rel="noopener" aria-label="YouTube"><svg class="ic" viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="14" rx="4"/><path d="m10 9 5 3-5 3z"/></svg></a>
        </div>
        <div class="pay"><span>VISA</span><span>MasterCard</span><span>RuPay</span><span>UPI</span><span>GPay</span><span>PhonePe</span></div>
      </div>
      <div><h4>Quick Links</h4><ul><li><a href="${HOME}">Home</a></li><li><a href="shop.html">All Products</a></li><li><a href="shop.html#cat-accessories">Accessories</a></li><li><a href="deals.html#brands">Brands</a></li><li><a href="deals.html">Deals</a></li><li><a href="about.html">About Us</a></li><li><a href="contact.html">Contact Us</a></li></ul></div>
      <div><h4>Customer Service</h4><ul><li><a href="#" data-wa="Hi Sabari Global Technology, I want to track my order. Order ID: ">Track Order</a></li><li><a href="contact.html#faq">Shipping &amp; Delivery</a></li><li><a href="contact.html#faq">Returns &amp; Refunds</a></li><li><a href="contact.html#faq">Warranty</a></li><li><a href="contact.html#faq">FAQs</a></li><li><a href="contact.html">Help Center</a></li></ul></div>
      <div><h4>Products &amp; Services</h4><ul>${DEPTS.map(d=>`<li><a href="${d.url}">${d.name}</a></li>`).join("")}</ul></div>
      <div><h4>Contact Us</h4><ul class="contact">
        <li>${I.chat}<span>WhatsApp orders:<br>${waNums("<br>")}</span></li>
        <li>${I.phone}<span style="user-select:all">${WA_SHOW}</span></li>
        <li>${I.mail}<span>support@sabariglobaltechnology.com</span></li>
        <li><a class="btn btn-wa btn-sm" href="#" data-wa="Hi Sabari Global Technology, I'd like to order a gadget.">Chat on WhatsApp</a></li>
      </ul></div>
      
    </div>
  </div>
  <div class="copy"><div class="wrap"><span>© 2026 Sabari Global Technology. All Rights Reserved.</span><span>Privacy Policy &nbsp;|&nbsp; Terms &amp; Conditions</span><span class="made-by">Made by <a href="https://trinityai.in" target="_blank" rel="noopener">trinityai.in</a></span></div></div>
  </footer>
  <button class="to-top" id="toTop" type="button" aria-label="Back to top">${I.arrow}</button>
  <a class="wa-float" href="#" data-wa="Hi Sabari Global Technology, I'd like to order a gadget." aria-label="Order on WhatsApp">${WA_SVG}</a>
  <div class="overlay" id="overlay"></div>
  <aside class="drawer" id="drawer" aria-label="Shopping cart">
    <div class="drawer-head"><h3>Your Cart (<span id="cartN">0</span>)</h3><button id="closeCart" type="button" aria-label="Close cart">${I.close}</button></div>
    <div class="drawer-body" id="cartBody"></div>
    <div class="drawer-foot" id="cartFoot">
      <div class="total"><span>Total</span><span id="cartTotal">₹0</span></div>
      <a class="btn btn-outline" href="cart.html">View Cart &amp; Checkout</a>
      <a class="btn btn-wa" id="cartWa" href="#" target="_blank" rel="noopener">${WA_SVG.replace("<svg",'<svg style="width:18px;height:18px;fill:#fff"')}Order on WhatsApp</a>
      <small>Your order opens in a WhatsApp chat with ${WA_SHOW}. Send the message to confirm.</small>
    </div>
  </aside>
  <div class="toast" id="toast" role="status" aria-live="polite"></div>
  <div class="qv" id="qv" role="dialog" aria-modal="true" aria-labelledby="qvTitle" hidden>
    <div class="qv-back" data-qvclose></div>
    <div class="qv-box">
      <button class="qv-x" type="button" data-qvclose aria-label="Close quick view">${I.close}</button>
      <div class="qv-body" id="qvBody"></div>
    </div>
  </div>`;
}

/* ---------- Components ---------- */
const stars = r => { const f=Math.floor(r), h=r-f>=.5; return "★".repeat(f)+(h?"⯪":"")+"☆".repeat(5-f-(h?1:0)); };
const productMsg = (p,q=1) => `Hi Sabari Global Technology! I want to order:\n\n*${p.name}*\n${p.spec}\nQty: ${q}\nPrice: ${inr(p.price*q)}\nLink: ${absUrl("product-"+p.slug+".html")}\n\nPlease confirm availability and delivery details.`;
const pUrl = p => "product-" + p.slug + ".html";
const absUrl = u => { try{ return new URL(u, location.href).href; }catch(e){ return u; } };
const newOrderId = () => "LP" + new Date().toISOString().slice(2,10).replace(/-/g,"") + "-" + Math.random().toString(36).slice(2,6).toUpperCase();
const orderId = () => { try{ let v=sessionStorage.getItem("lp_oid"); if(!v){ v=newOrderId(); sessionStorage.setItem("lp_oid",v); } return v; }catch(e){ return "LP-"+Date.now().toString(36).toUpperCase(); } };
function card(p){
  const pills = p.spec.split("|").map(x=>x.trim()).filter(Boolean).slice(0,3).map(x=>`<span>${esc(x)}</span>`).join("");
  return `<article class="card">
    <div class="card-media">
      <span class="off-tag">-${p.off}%</span>
      <button class="wish ${wish.includes(p.id)?"on":""}" data-wish="${p.id}" type="button" aria-label="Save ${esc(p.name)} to wishlist">${I.heart}</button>
      <button class="qv-btn" data-qv="${p.id}" type="button" aria-label="Quick view ${esc(p.name)}" title="Quick view">${I.eye}</button>
      <a class="thumb" href="${pUrl(p)}" aria-label="View details of ${esc(p.name)}">${imgTag(p)}</a>
      <div class="quick"><button type="button" data-qv="${p.id}">${I.eye} Quick view</button></div>
    </div>
    <div class="card-body">
      <div class="meta"><span class="br">${esc(p.brand)}</span>${p.refurb ? `<span class="refurb-tag">Refurbished</span>` : `<span class="rate"><i>★</i>${p.rating}<small>(${p.rev})</small></span>`}</div>
      <h3><a href="${pUrl(p)}">${esc(p.name)}</a></h3>
      <div class="pills">${pills}</div>
      <div class="card-foot">
        <div class="price"><b>${inr(p.price)}</b><s>${inr(p.mrp)}</s></div>
        <div class="card-acts">
          <button class="add" data-add="${p.id}" type="button" aria-label="Add ${esc(p.name)} to cart" title="Add to cart">${I.cart}</button>
          <a class="wa-ic" href="${waLink(productMsg(p))}" target="_blank" rel="noopener" aria-label="Order ${esc(p.name)} on WhatsApp" title="Order on WhatsApp">${WA_SVG}</a>
        </div>
      </div>
    </div>
  </article>`;
}

/* ---------- Cart rendering ---------- */
function orderMessage(details){
  const items = cartItems(), sub = cartTotal(), ship = sub >= FREE_SHIP || !sub ? 0 : SHIP_FEE;
  let m = `Hi Sabari Global Technology! I'd like to place an order.\n*Order ID: ${orderId()}*\n\n` + items.map((i,n)=>`${n+1}. *${i.p.name}* (${i.p.spec})\n   Qty: ${i.q} × ${inr(i.p.price)} = ${inr(i.q*i.p.price)}\n   ${absUrl("product-"+i.p.slug+".html")}`).join("\n");
  m += `\n\nSubtotal: ${inr(sub)}\nShipping: ${ship ? inr(ship) : "Free"}\n*Total: ${inr(sub+ship)}*`;
  if(details){
    m += `\n\n*Delivery details*\nName: ${details.name}\nPhone: ${details.phone}\nAddress: ${details.address}\nCity: ${details.city}\nPincode: ${details.pin}\nPayment: ${details.pay}`;
    if(details.note) m += `\nNote: ${details.note}`;
  } else m += "\n\nName:\nDelivery address:\nPincode:";
  return m;
}
function renderCart(){
  const items = cartItems(), count = items.reduce((s,i)=>s+i.q,0);
  $("#cartCount").textContent = count; $("#cartN").textContent = count;
  $("#cartTotal").textContent = inr(cartTotal());
  $("#cartFoot").hidden = !items.length;
  $("#cartBody").innerHTML = items.length ? items.map(({p,q})=>`
    <div class="citem"><a href="${pUrl(p)}">${imgTag(p)}</a>
      <div><b>${esc(p.name)}</b><small>${inr(p.price)} × ${q}</small>
        <div class="qty"><button data-dec="${p.id}" type="button" aria-label="Decrease">−</button><span>${q}</span><button data-inc="${p.id}" type="button" aria-label="Increase">+</button></div></div>
      <button class="rm" data-rm="${p.id}" type="button" aria-label="Remove ${esc(p.name)}">${I.trash}</button>
    </div>`).join("") : `<div class="cart-empty">${I.cart}<p>Your cart is empty.<br><a class="link-blue" href="shop.html">Browse laptops</a></p></div>`;
  $("#cartWa").href = waLink(orderMessage());
  const w = $("#wishCount"); w.textContent = wish.length; w.hidden = !wish.length;
  if(page === "cart") renderCartPage();
}
const openCart = () => { $("#drawer").classList.add("show"); $("#overlay").classList.add("show"); };
const closeCart = () => { $("#drawer").classList.remove("show"); $("#overlay").classList.remove("show"); };
let tt; function toast(m){ const t=$("#toast"); t.textContent=m; t.classList.add("show"); clearTimeout(tt); tt=setTimeout(()=>t.classList.remove("show"),2400); }
function addToCart(id,q=1){ cart[id]=(cart[id]||0)+q; saveCart(); renderCart(); toast(byId(id).name+" added to cart"); }
function wireWa(root=document){ $$("[data-wa]",root).forEach(a=>{ a.href=waLink(a.dataset.wa, a.dataset.waNum); a.target="_blank"; a.rel="noopener"; }); }

/* ---------- Mount ---------- */
$("#site-header").innerHTML = header();
$("#site-footer").innerHTML = footer();

document.addEventListener("click", e=>{
  const t = e.target.closest("[data-add],[data-wish],[data-inc],[data-dec],[data-rm]");
  if(!t){ if(!e.target.closest("#catWrap") || e.target.closest(".cat-menu a")) setCats(false); return; }
  const d = t.dataset;
  if(d.add) addToCart(d.add);
  else if(d.wish){ const id=+d.wish; wish = wish.includes(id) ? wish.filter(x=>x!==id) : [...wish,id]; store.set("lp_wish",wish); $$(`[data-wish="${id}"]`).forEach(b=>b.classList.toggle("on",wish.includes(id))); renderCart(); toast(wish.includes(id)?"Saved to wishlist":"Removed from wishlist"); if(page==="shop") document.dispatchEvent(new Event("lp:wish")); }
  else if(d.inc){ cart[d.inc]++; saveCart(); renderCart(); }
  else if(d.dec){ cart[d.dec]--; if(cart[d.dec]<=0) delete cart[d.dec]; saveCart(); renderCart(); }
  else if(d.rm){ delete cart[d.rm]; saveCart(); renderCart(); }
});
const setCats = on => { $("#catWrap").classList.toggle("open", on); $("#catBtn").setAttribute("aria-expanded", on); };
$("#catBtn").addEventListener("click", ()=>setCats(!$("#catWrap").classList.contains("open")));
const setMenu = on => { document.body.classList.toggle("menu-open", on); document.body.style.overflow = on ? "hidden" : ""; };
$("#menuBtn").addEventListener("click", ()=>setMenu(true));
$("#mnavClose").addEventListener("click", ()=>setMenu(false));
$("#searchBtn").addEventListener("click", ()=>{ const h=$("#navbar"); h.classList.toggle("search-open"); if(h.classList.contains("search-open")) setTimeout(()=>$("#q").focus(),60); });
$("#toTop").addEventListener("click", ()=>window.scrollTo({top:0,behavior:"smooth"}));
$("#cartBtn").addEventListener("click", ()=> page==="cart" ? window.scrollTo({top:0,behavior:"smooth"}) : openCart());
$("#closeCart").addEventListener("click", closeCart);
$("#overlay").addEventListener("click", ()=>{ closeCart(); setMenu(false); });
document.addEventListener("keydown", e=>{ if(e.key==="Escape"){ setCats(false); closeCart(); setMenu(false); $("#navbar").classList.remove("search-open"); } });
$("#searchForm").addEventListener("submit", e=>{
  e.preventDefault();
  try{ sessionStorage.setItem("lp_q", $("#q").value.trim()); sessionStorage.setItem("lp_qcat", $("#qcat").value); }catch(err){}
  if(page==="shop" && !dept){ location.hash = "search"; document.dispatchEvent(new Event("lp:search")); }
  else location.href = "shop.html#search";
});
$("#newsForm").addEventListener("submit", e=>{ e.preventDefault(); toast("Subscribed! Watch your inbox for deals."); $("#newsEmail").value=""; });

/* ---------- Quick view ---------- */
let qvLast = null;
function openQV(id){
  const p = byId(id); if(!p) return;
  qvLast = document.activeElement;
  let q = 1;
  const specs = Object.entries(p.specs).slice(0,6).map(([k,v])=>`<tr><th>${k}</th><td>${esc(v)}</td></tr>`).join("");
  $("#qvBody").innerHTML = `
    <div class="qv-media"><span class="off-tag">-${p.off}%</span>${imgTag(p,"",true)}</div>
    <div class="qv-info">
      <a class="pd-brand" href="shop.html#brand-${slug(p.brand)}">${esc(p.brand)}</a>
      <h2 id="qvTitle">${esc(p.name)}</h2>
      ${p.refurb ? `<span class="refurb-tag">Refurbished</span>` : `<div class="stars">${stars(p.rating)}<small>${p.rating} · ${p.rev} reviews</small></div>`}
      <div class="pd-price"><b>${inr(p.price)}</b><s>${p.refurb?"New":"MRP"} ${inr(p.mrp)}</s><span class="save">Save ${inr(p.mrp-p.price)}</span></div>
      <p class="muted qv-about">${esc(p.about||p.spec)}</p>
      <table class="spec-table qv-specs"><tbody>${specs}</tbody></table>
      <div class="buy-row">
        <div class="qty lg"><button type="button" data-qvq="-1" aria-label="Decrease quantity">−</button><span id="qvQty">1</span><button type="button" data-qvq="1" aria-label="Increase quantity">+</button></div>
        <button class="btn btn-primary" type="button" id="qvAdd">${I.cart}Add to Cart</button>
        <a class="btn btn-wa" id="qvWa" href="${waLink(productMsg(p))}" target="_blank" rel="noopener">${WA_SVG}WhatsApp</a>
      </div>
      <a class="link-blue" href="${pUrl(p)}">View full details ${I.arrow}</a>
    </div>`;
  const setQ = n => { q = Math.max(1, Math.min(10, n)); $("#qvQty").textContent = q; $("#qvWa").href = waLink(productMsg(p,q)); };
  $$("[data-qvq]").forEach(b=>b.onclick = () => setQ(q + +b.dataset.qvq));
  $("#qvAdd").onclick = () => { addToCart(p.id, q); closeQV(); };
  const m = $("#qv"); m.hidden = false; document.body.style.overflow = "hidden";
  requestAnimationFrame(()=>m.classList.add("show"));
  setTimeout(()=>$(".qv-x").focus(), 50);
}
function closeQV(){
  const m = $("#qv"); if(m.hidden) return;
  m.classList.remove("show"); document.body.style.overflow = "";
  setTimeout(()=>{ m.hidden = true; }, 280);
  qvLast && qvLast.focus && qvLast.focus();
}
document.addEventListener("click", e=>{
  const o = e.target.closest("[data-qv]"); if(o){ e.preventDefault(); openQV(o.dataset.qv); return; }
  if(e.target.closest("[data-qvclose]")) closeQV();
});
document.addEventListener("keydown", e=>{ if(e.key==="Escape") closeQV(); });

/* ================= PAGES ================= */

/* ---------- Home ---------- */
function heroArt(){
  return `<div class="hero-stage"><span class="glow"></span><span class="ring"></span><span class="ring r2"></span>
    <img class="h-back" src="${IMG("macbook-pro-14")}" alt="" decoding="async">
    <img class="h-front" src="${IMG("hp-spectre-x360-14")}" alt="Laptop with a colourful display" fetchpriority="high" decoding="async">
    <div class="float-chip c1"><span class="ci">${I.shield}</span><span><b>Brand warranty</b>Sealed &amp; genuine</span></div>
    <div class="float-chip c2"><span class="ci">${I.truck}</span><span><b>Free delivery</b>Pan-India, 3–6 days</span></div>
    <div class="sale-ring"><div><small>UP TO</small><b>25<sup>%</sup></b><small>OFF</small></div></div>
  </div>`;
}
function initHero(){
  const track = $("#hsTrack"); if(!track) return;
  const SLIDES = [17,1,3,5,14,4].map(byId).filter(Boolean);
  const ACC = ["#1d5bea","#0ea5e9","#7c3aed","#ea580c","#059669","#e11d48"];
  track.innerHTML = SLIDES.map((p,i)=>{
    const pills = p.spec.split("|").map(x=>x.trim()).filter(Boolean).slice(0,4).map(x=>`<span>${esc(x)}</span>`).join("");
    return `<div class="hs-slide${i?"":" on"}" style="--acc:${ACC[i%ACC.length]}" role="group" aria-roledescription="slide" aria-label="${i+1} of ${SLIDES.length}: ${esc(p.name)}" ${i?'aria-hidden="true"':""}>
      <div class="hs-copy">
        <span class="hs-tag"><b>-${p.off}%</b>${esc(p.cat)}</span>
        <span class="hs-brand">${esc(p.brand)}</span>
        <h2>${esc(p.name)}</h2>
        <div class="hs-pills">${pills}</div>
        <div class="hs-price"><b>${inr(p.price)}</b><s>${inr(p.mrp)}</s><em>Save ${inr(p.mrp-p.price)}</em></div>
        <div class="hs-acts">
          <a class="btn btn-primary" href="${pUrl(p)}">Shop Now ${I.arrow}</a>
          <button class="btn btn-outline" type="button" data-add="${p.id}">${I.cart}<span>Add to Cart</span></button>
        </div>
      </div>
      <div class="hs-visual">
        <a class="hs-media" href="${pUrl(p)}" tabindex="-1" aria-hidden="true"><span class="hs-glow"></span><span class="hs-disc"></span>
          <img src="${IMG(p.img)}" alt="" ${i?'':'fetchpriority="high"'} decoding="async"></a>
        <button class="hs-eye" type="button" data-qv="${p.id}" aria-label="Quick view ${esc(p.name)}">${I.eye}<span>Quick view</span></button>
      </div>
    </div>`;
  }).join("");
  $("#hsThumbs").innerHTML = SLIDES.map((p,i)=>`<button class="hs-thumb${i?"":" on"}" type="button" role="tab" aria-selected="${!i}" aria-label="${esc(p.name)}" data-go="${i}">
      <img src="${IMG(p.img)}" alt="" loading="lazy"><span><b>${esc(p.name)}</b><small>${inr(p.price)}</small></span><i class="bar"></i></button>`).join("");
  const accMax = Math.max(...P.filter(p=>p.cat==="Accessories").map(p=>p.off));
  const gam = P.filter(p=>p.cat==="Gaming Laptops"), gamMax = Math.max(...gam.map(p=>p.off));
  $("#heroSide").innerHTML = `
    <a class="side-promo sp1" href="shop.html#cat-accessories"><span><small>Accessories</small><b>Up to ${accMax}% off</b><em>Headphones, earbuds &amp; watches ${I.arrow}</em></span><img src="${IMG("headphones-copper")}" alt="" loading="lazy"></a>
    <a class="side-promo sp2" href="shop.html#cat-gaming-laptops"><span><small>Gaming Week</small><b>Up to ${gamMax}% off</b><em>${gam.length} gaming models ${I.arrow}</em></span><img src="${IMG("msi-katana-15")}" alt="" loading="lazy"></a>`;
  const slides = $$(".hs-slide", track), thumbs = $$(".hs-thumb");
  let cur = 0;
  const go = n => {
    n = (n + slides.length) % slides.length; if(n === cur) return;
    const dir = n > cur ? 1 : -1;
    slides[cur].classList.remove("on"); slides[cur].setAttribute("aria-hidden","true");
    slides[n].style.setProperty("--dir", dir);
    slides[n].classList.add("on"); slides[n].removeAttribute("aria-hidden");
    thumbs.forEach((t,i)=>{ t.classList.toggle("on", i===n); t.setAttribute("aria-selected", i===n); });
    cur = n;
    const t = thumbs[n]; t.parentNode.scrollTo({left: t.offsetLeft - 12, behavior:"smooth"});
  };
  /* Autoplay is driven by the active thumb's progress bar: when its animation ends, advance.
     Hovering the slider pauses the bar (and so the autoplay); reduced-motion turns it off. */
  $("#hsThumbs").addEventListener("animationend", e=>{ if(e.target.classList.contains("bar")) go(cur+1); });
  $("#hsThumbs").addEventListener("click", e=>{ const b=e.target.closest("[data-go]"); if(b) go(+b.dataset.go); });
  $("#hsPrev").onclick = () => go(cur-1);
  $("#hsNext").onclick = () => go(cur+1);
  const hs = $("#heroSlider");
  hs.addEventListener("keydown", e=>{ if(e.key==="ArrowLeft") go(cur-1); if(e.key==="ArrowRight") go(cur+1); });
  let x0 = null;
  hs.addEventListener("pointerdown", e=>{ if(e.pointerType!=="mouse") x0 = e.clientX; });
  hs.addEventListener("pointerup", e=>{ if(x0===null) return; const dx = e.clientX - x0; x0 = null; if(Math.abs(dx) > 45) go(cur + (dx < 0 ? 1 : -1)); });
  document.addEventListener("visibilitychange", ()=>hs.classList.toggle("paused", document.hidden));
}
function dealArt(){
  return `<div class="deal-stage"><svg viewBox="0 0 300 200" aria-hidden="true"><ellipse cx="150" cy="100" rx="128" ry="92" fill="none" stroke="#7b6bff" stroke-width="4" opacity=".9"/><ellipse cx="150" cy="100" rx="140" ry="98" fill="none" stroke="#4d7dff" stroke-width="1.5" opacity=".5"/></svg>
    <img src="${IMG("msi-raider-16-oled")}" alt="Gaming laptop deal" loading="lazy" decoding="async"></div>`;
}
function startCountdown(){
  if(!$("#cd-d")) return;
  const end = new Date("2026-12-31T23:59:59+05:30").getTime();
  const tick = () => {
    let d = Math.max(0, end - Date.now());
    const u = [86400000,3600000,60000,1000].map(x=>{ const v=Math.floor(d/x); d-=v*x; return v; });
    ["cd-d","cd-h","cd-m","cd-s"].forEach((id,i)=>$("#"+id).textContent=String(u[i]).padStart(2,"0"));
  };
  tick(); setInterval(tick,1000);
}
if(page==="home"){
  initHero();
  $("#dealSvg").innerHTML = dealArt();
  if($("#kpis")){
    const nb = new Set(NEW.map(p=>p.brand)).size, best = Math.max(...NEW.map(p=>p.off));
    $("#kpis").innerHTML = [[NEW.length+"+","Genuine products in stock"],[nb,"Top brands, one store"],["Up to "+best+"%","Off on selected models"],["7 days","Easy replacement"]]
      .map(([b,s])=>`<div><b>${b}</b><small>${s}</small></div>`).join("");
  }
  if($("#budget")){
    const ub = CATS.find(c=>c.name==="Ultrabooks");
    const tiers = [[50000,"Students & everyday","Under ₹50,000","lenovo-ideapad-slim-3"],[80000,"Work & study","Under ₹80,000","acer-swift-go-14"],[120000,"Creators & gaming","Under ₹1,20,000","asus-rog-zephyrus-g14"],[0,"Thin, light & premium","Premium ultrabooks","macbook-pro-14"]];
    $("#budget").innerHTML = tiers.map(([max,who,label,img])=>{
      const n = max ? P.filter(p=>p.price<=max).length : P.filter(p=>p.cat==="Ultrabooks").length;
      return `<a class="bud" href="shop.html#${max?"under-"+max:"cat-"+(ub?ub.slug:"")}"><small>${who}</small><b>${label}</b><span>${max?n+" products":n+" ultrabooks"}</span><em>Shop now ${I.arrow}</em><img src="${IMG(img)}" alt="" loading="lazy" decoding="async"></a>`;
    }).join("");
  }
  $("#cats").innerHTML = DEPTS.map((d,i)=>{
    const n = d.cats ? P.filter(p=>d.cats.includes(p.cat)).length + " models" : ENQ.includes(d) ? "Open form" : "Ask for price";
    const art = d.img ? `<img src="${IMG(d.img)}" alt="" loading="lazy" decoding="async">` : `<span class="cat-art" aria-hidden="true">${I[d.icon]}</span>`;
    return `<a class="cat" href="${d.url}"><span><b>${d.name}</b><small>${d.sub}</small><span class="cnt">${n}</span></span>${art}
      ${i===0 ? `<span class="big-copy"><span class="btn btn-sm" style="background:#fff;color:var(--ink)">Shop laptops ${I.arrow}</span></span>` : ""}
      <span class="go">${I.arrow}</span></a>`;
  }).join("");
  const brandLinks = BRANDS.map(b=>`<a href="shop.html#brand-${slug(b)}">${b}</a>`).join("");
  $("#brands").innerHTML = brandLinks + brandLinks.replace(/<a /g,'<a aria-hidden="true" tabindex="-1" ');
  const TABS = [["Popular",p=>p.popular],["Gaming",p=>p.cat==="Gaming Laptops"],["Ultrabooks",p=>p.cat==="Ultrabooks"],["Business",p=>p.cat==="Business Laptops"],["Student",p=>p.cat==="Student Laptops"],["2-in-1",p=>p.cat==="2-in-1 Laptops"]];
  const showTab = i => {
    $$("#popTabs .chip").forEach((b,j)=>{ b.classList.toggle("on", i===j); b.setAttribute("aria-selected", i===j); });
    const g = $("#grid"), list = P.filter(TABS[i][1]).slice(0,5);
    g.innerHTML = (list.length ? list : P.filter(p=>p.popular)).map(card).join("");
  };
  $("#popTabs").innerHTML = TABS.map(([l],i)=>`<button class="chip" type="button" role="tab" data-tab="${i}">${l}</button>`).join("");
  $("#popTabs").addEventListener("click", e=>{ const b=e.target.closest("[data-tab]"); if(b) showTab(+b.dataset.tab); });
  showTab(0);
  $("#accGrid").innerHTML = P.filter(p=>p.cat==="Accessories").slice(0,5).map(card).join("");
  startCountdown();
}

/* ---------- Shop ---------- */
if(page==="shop"){
  const D0 = DEPTS.find(d=>d.key===dept && d.cats);             /* laptops, desktops and refurbished-laptops.html show one section only */
  const LIST = D0 ? P.filter(p=>D0.cats.includes(p.cat)) : P;
  const LCATS = D0 ? CATS.filter(c=>D0.cats.includes(c.name)) : CATS;
  const maxPrice = Math.max(...LIST.map(p=>p.price));
  const brands = [...new Set(LIST.map(p=>p.brand))].sort();
  let F = {cats:new Set(), brands:new Set(), max:maxPrice, q:"", sort:"popular", wish:false, deals:false};
  const count = fn => LIST.filter(fn).length;
  $("#fCats").parentNode.hidden = LCATS.length < 2;
  $("#fCats").innerHTML = LCATS.map(c=>`<label class="opt"><span><input type="checkbox" value="${c.name}" data-f="cat">${c.name}</span><small>${count(p=>p.cat===c.name)}</small></label>`).join("");
  $("#fBrands").innerHTML = brands.map(b=>`<label class="opt"><span><input type="checkbox" value="${b}" data-f="brand">${b}</span><small>${count(p=>p.brand===b)}</small></label>`).join("");
  const range = $("#fPrice"); range.max = maxPrice; range.value = maxPrice; range.step = 1000;
  const syncInputs = () => {
    $$("[data-f=cat]").forEach(i=>i.checked=F.cats.has(i.value));
    $$("[data-f=brand]").forEach(i=>i.checked=F.brands.has(i.value));
    range.value = F.max; $("#fPriceVal").textContent = inr(F.max);
    $("#sort").value = F.sort;
  };
  function fromHash(){
    const h = decodeURIComponent(location.hash.slice(1)).replace("cat-workstations","cat-desktops");
    F = {cats:new Set(), brands:new Set(), max:maxPrice, q:"", sort:F.sort, wish:false, deals:false};
    if(h.startsWith("cat-")){ const c = LCATS.find(c=>c.slug===h.slice(4)); if(c) F.cats.add(c.name); }
    else if(h.startsWith("brand-")){ const b = brands.find(b=>slug(b)===h.slice(6)); if(b) F.brands.add(b); }
    else if(/^under-\d+$/.test(h)) F.max = Math.min(maxPrice, +h.slice(6));
    else if(h==="wishlist") F.wish = true;
    else if(h==="deals"){ F.deals = true; F.sort = "discount"; }
    else if(h==="search"){ try{ F.q = sessionStorage.getItem("lp_q")||""; const qc = sessionStorage.getItem("lp_qcat"); const c = CATS.find(c=>c.slug===qc); if(c) F.cats.add(c.name); }catch(e){} $("#q").value = F.q; }
    syncInputs(); render();
  }
  function render(){
    const q = F.q.toLowerCase();
    let list = LIST.filter(p =>
      (!F.cats.size || F.cats.has(p.cat)) && (!F.brands.size || F.brands.has(p.brand)) && p.price <= F.max &&
      (!F.wish || wish.includes(p.id)) && (!F.deals || (p.off >= 15 && !p.refurb)) &&
      (!q || (p.name+" "+p.brand+" "+p.cat+" "+p.spec).toLowerCase().includes(q)));
    const sorters = {popular:(a,b)=>(b.popular||0)-(a.popular||0)||b.rev-a.rev, low:(a,b)=>a.price-b.price, high:(a,b)=>b.price-a.price, discount:(a,b)=>b.off-a.off, rating:(a,b)=>b.rating-a.rating};
    list.sort(sorters[F.sort]);
    const title = F.wish ? "My Wishlist" : F.deals ? "Top Deals" : F.q ? `Results for “${F.q}”` : F.cats.size===1 && !F.brands.size ? [...F.cats][0] : F.brands.size===1 && !F.cats.size ? [...F.brands][0]+" Products" : D0 ? D0.name : "All Products";
    $("#shopTitle").textContent = title; $("#crumbNow").textContent = title;
    $("#resCount").textContent = `${list.length} product${list.length===1?"":"s"}`;
    const tags = [...F.cats, ...F.brands, ...(F.max<maxPrice?["Under "+inr(F.max)]:[]), ...(F.q?[`“${F.q}”`]:[]), ...(F.wish?["Wishlist"]:[]), ...(F.deals?["15%+ off"]:[])];
    $("#tags").innerHTML = tags.map(t=>`<span class="tag">${esc(t)}</span>`).join("") + (tags.length?`<button class="link-blue" id="clearF" type="button">Clear all</button>`:"");
    $("#clearF") && $("#clearF").addEventListener("click", ()=>{ history.replaceState(null,"",location.pathname); $("#q").value=""; fromHash(); });
    $("#shopGrid").innerHTML = list.length ? list.map(card).join("") : `<div class="empty">${F.wish ? "Your wishlist is empty. Tap the heart on any product to save it here." : `No products match these filters. Message us on WhatsApp at <b>${WA_SHOW}</b> and we'll source it for you.`}</div>`;
  }
  $("#fCats").addEventListener("change", e=>{ const v=e.target.value; e.target.checked?F.cats.add(v):F.cats.delete(v); render(); });
  $("#fBrands").addEventListener("change", e=>{ const v=e.target.value; e.target.checked?F.brands.add(v):F.brands.delete(v); render(); });
  range.addEventListener("input", ()=>{ F.max=+range.value; $("#fPriceVal").textContent=inr(F.max); render(); });
  $("#sort").addEventListener("change", e=>{ F.sort=e.target.value; render(); });
  $("#filterToggle").addEventListener("click", ()=>$("#sidebar").classList.toggle("show"));
  window.addEventListener("hashchange", fromHash);
  document.addEventListener("lp:search", fromHash);
  document.addEventListener("lp:wish", ()=>{ if(F.wish) render(); });
  $("#fMin").textContent = inr(0);
  fromHash();
}

/* ---------- Product ---------- */
if(page==="product"){
  function show(){
    const p = P.find(x=>x.slug===(document.body.dataset.product || location.hash.slice(1))) || P[0];
    let qty = 1;
    document.title = p.name + " | Sabari Global Technology";
    const cat = CATS.find(c=>c.name===p.cat);
    $("#pdCrumbs").innerHTML = `<a href="${HOME}">Home</a><span>/</span><a href="shop.html">Shop</a><span>/</span><a href="shop.html#cat-${cat.slug}">${p.cat}</a><span>/</span>${esc(p.name)}`;
    const hl = Object.entries(p.specs).slice(0,4).map(([k,v])=>`<li>${I.check}<span><b>${k}:</b> ${esc(v)}</span></li>`).join("");
    $("#pd").innerHTML = `
      <div class="panel pd-media"><span class="off-tag">-${p.off}%</span>${imgTag(p,"zoom",true)}</div>
      <div class="pd-info">
        <a class="pd-brand" href="shop.html#brand-${slug(p.brand)}">${p.brand}</a>
        <h1>${esc(p.name)}</h1>
        ${p.refurb ? `<span class="refurb-tag">Refurbished</span>` : `<div class="stars">${stars(p.rating)}<small>${p.rating} · ${p.rev} reviews</small></div>`}
        <div class="pd-price"><b>${inr(p.price)}</b><s>${p.refurb?"New":"MRP"} ${inr(p.mrp)}</s><span class="save">Save ${inr(p.mrp-p.price)} (${p.off}%)</span></div>
        <small class="muted">Inclusive of all taxes</small>
        <ul class="highlights">${hl}</ul>
        <div class="buy-row">
          <div class="qty lg"><button type="button" id="qDec" aria-label="Decrease quantity">−</button><span id="qVal">1</span><button type="button" id="qInc" aria-label="Increase quantity">+</button></div>
          <button class="btn btn-primary" id="pdAdd" type="button">${I.cart}Add to Cart</button>
          <a class="btn btn-wa" id="pdWa" href="${waLink(productMsg(p))}" target="_blank" rel="noopener">${WA_SVG.replace("<svg",'<svg style="width:17px;height:17px;fill:#fff"')}Buy on WhatsApp</a>
          <button class="wish ${wish.includes(p.id)?"on":""}" style="position:static;width:44px;height:44px" data-wish="${p.id}" type="button" aria-label="Save to wishlist">${I.heart}</button>
        </div>
        <div class="perks"><div>${I.shield}${p.refurb?"Photos of the unit on request":"Genuine brand warranty"}</div><div>${I.truck}Free shipping over ${inr(FREE_SHIP)}</div><div>${I.ret}${p.refurb?"Ask for return terms":"7-day easy returns"}</div></div>
        <div class="pin"><input id="pinIn" inputmode="numeric" maxlength="6" placeholder="Enter pincode" aria-label="Pincode"><button type="button" id="pinBtn">CHECK</button></div>
        <div class="pin-msg" id="pinMsg"></div>
      </div>`;
    $("#specBody").innerHTML = `<table class="spec-table"><tbody>${Object.entries(p.specs).map(([k,v])=>`<tr><th>${k}</th><td>${esc(v)}</td></tr>`).join("")}<tr><th>Brand</th><td>${p.brand}</td></tr><tr><th>Category</th><td>${p.cat}</td></tr></tbody></table>`;
    $("#descBody").innerHTML = `<div class="prose"><p>${esc(p.about)}</p><p>${p.refurb ? "This is a pre-owned laptop, not a new one. The photo is for reference only and is not the exact unit." : "Every new product from Sabari Global Technology is sealed and covered by the official manufacturer warranty."} Message us on WhatsApp to confirm stock, ask for the latest price or request a GST invoice for your business.</p></div>`;
    $("#warBody").innerHTML = p.refurb ? `<div class="prose"><p><b>Warranty and returns:</b> these differ from unit to unit for refurbished laptops. Ask us on WhatsApp and get the terms in writing before you pay.</p></div>` : `<div class="prose"><p><b>Warranty:</b> ${esc(p.specs.Warranty || "1 year manufacturer warranty")} (onsite or carry-in, as per brand policy).</p><p><b>Returns:</b> 7-day replacement for manufacturing defects or damage in transit. Keep the original box and invoice.</p><p><b>Extended warranty:</b> available on request for most laptops. Ask us on WhatsApp.</p></div>`;
    const setQ = n => { qty = Math.max(1, Math.min(10, n)); $("#qVal").textContent = qty; $("#pdWa").href = waLink(productMsg(p,qty)); };
    $("#qDec").onclick = () => setQ(qty-1); $("#qInc").onclick = () => setQ(qty+1);
    $("#pdAdd").onclick = () => addToCart(p.id, qty);
    $("#pinBtn").onclick = () => { const v=$("#pinIn").value.trim(); const m=$("#pinMsg");
      if(!/^[1-9][0-9]{5}$/.test(v)){ m.style.color="#d92d20"; m.textContent="Enter a valid 6-digit pincode."; return; }
      m.style.color="#137a3e"; m.textContent=`We deliver across India. Usually 3–6 working days to ${v}. Confirm exact timing on WhatsApp.`; };
    const related = P.filter(x=>x.cat===p.cat && x.id!==p.id).concat(P.filter(x=>x.cat!==p.cat && x.popular)).slice(0,4);
    $("#related").innerHTML = related.map(card).join("");
    window.scrollTo({top:0});
  }
  $$(".tabs button").forEach(b=>b.addEventListener("click", ()=>{
    $$(".tabs button").forEach(x=>x.classList.toggle("on", x===b));
    $$(".tab-body").forEach(x=>x.hidden = x.id!==b.dataset.tab);
  }));
  window.addEventListener("hashchange", show);
  show();
}

/* ---------- Deals ---------- */
if(page==="deals"){
  $("#dealSvg").innerHTML = dealArt();
  startCountdown();
  $("#brandGrid").innerHTML = BRANDS.slice(0,6).map(b=>{
    const best = Math.max(...NEW.filter(p=>p.brand===b).map(p=>p.off));
    return `<a class="brand-tile" href="shop.html#brand-${slug(b)}"><b>${b}</b><small>Up to ${best}% off</small></a>`;
  }).join("");
  $("#dealGrid").innerHTML = NEW.filter(p=>p.cat!=="Accessories").sort((a,b)=>b.off-a.off).slice(0,8).map(card).join("");
  $("#accDeals").innerHTML = P.filter(p=>p.cat==="Accessories").sort((a,b)=>b.off-a.off).slice(0,4).map(card).join("");
}

/* ---------- Contact ---------- */
if(page==="contact"){
  $$(".copy-btn").forEach(b=>b.addEventListener("click", ()=>{
    navigator.clipboard && navigator.clipboard.writeText(b.dataset.copy).then(()=>toast("Copied "+b.dataset.copy), ()=>toast("Copy blocked — select the number to copy it"));
  }));
  const f = $("#contactForm"), send = $("#cSend");
  const build = () => {
    const v = id => $("#"+id).value.trim();
    send.href = waLink(`Hi Sabari Global Technology!\n\nName: ${v("cName")}\nPhone: ${v("cPhone")}\nTopic: ${v("cTopic")}\n\n${v("cMsg")}`);
  };
  f.addEventListener("input", build); build();
  send.addEventListener("click", e=>{
    const err = $("#cErr");
    if(!$("#cName").value.trim() || !$("#cMsg").value.trim()){ e.preventDefault(); err.textContent = "Add your name and a message, then tap Send again."; return; }
    err.textContent = "";
  });
  f.addEventListener("submit", e=>e.preventDefault());
}

/* ---------- Enquiry forms (printers, networking, refurbished, sales, service) ----------
   Every field with a data-label goes into the WhatsApp message. */
$$("form[data-enquiry]").forEach(f=>{
  const send = $("[data-send]", f), err = $(".err", f), fields = $$("[data-label]", f);
  const build = () => { send.href = waLink(`Hi Sabari Global Technology!\n\n*${f.dataset.enquiry}*\n` + fields.filter(i=>i.value.trim()).map(i=>`${i.dataset.label}: ${i.value.trim()}`).join("\n")); };
  const check = () => {
    const bad = fields.filter(i => i.required && (i.type==="tel" ? !/^[6-9]\d{9}$/.test(i.value.replace(/\D/g,"").slice(-10)) : !i.value.trim()));
    err.textContent = bad.length ? "Please add: " + bad.map(i=>i.type==="tel" ? "10-digit mobile number" : i.dataset.label.toLowerCase()).join(", ") + "." : "";
    if(bad.length) bad[0].focus();
    return !bad.length;
  };
  f.addEventListener("input", build); build();
  send.addEventListener("click", e=>{ build(); if(!check()) e.preventDefault(); });
  f.addEventListener("submit", e=>{ e.preventDefault(); send.click(); });
});

/* ---------- Cart page ---------- */
function renderCartPage(){
  if(window.__orderDone) return;
  const items = cartItems(), sub = cartTotal(), ship = sub >= FREE_SHIP || !sub ? 0 : SHIP_FEE;
  $("#cartPage").hidden = !items.length; $("#cartEmpty").hidden = !!items.length;
  $("#cartList").innerHTML = items.map(({p,q})=>`
    <div class="row"><a href="${pUrl(p)}">${imgTag(p)}</a>
      <div><h3><a href="${pUrl(p)}">${esc(p.name)}</a></h3><small class="muted">${esc(p.spec)}</small><br><small class="muted">${inr(p.price)} each</small>
        <div class="qty"><button data-dec="${p.id}" type="button" aria-label="Decrease">−</button><span>${q}</span><button data-inc="${p.id}" type="button" aria-label="Increase">+</button></div></div>
      <div class="line">${inr(p.price*q)}</div>
      <button class="rm" data-rm="${p.id}" type="button" aria-label="Remove ${esc(p.name)}">${I.trash}</button></div>`).join("");
  $("#sSub").textContent = inr(sub);
  $("#sShip").textContent = ship ? inr(ship) : "Free";
  $("#sTotal").textContent = inr(sub+ship);
  $("#sNote").textContent = ship ? `Add ${inr(FREE_SHIP-sub)} more for free shipping.` : "You get free shipping on this order.";
  updateCheckoutLink();
}
function checkoutDetails(){
  const v = id => ($("#"+id) ? $("#"+id).value.trim() : "");
  const pay = ($("input[name=pay]:checked")||{}).value || "UPI";
  return {name:v("oName"), phone:v("oPhone"), address:v("oAddr"), city:v("oCity"), pin:v("oPin"), pay, note:v("oNote")};
}
function updateCheckoutLink(){ const a=$("#placeOrder"); if(a) a.href = waLink(orderMessage(checkoutDetails())); }
function showConfirmation(o){
  window.__orderDone = true;
  cart = {}; saveCart(); try{ sessionStorage.removeItem("lp_oid"); }catch(e){}
  renderCart();
  $("#cartEmpty").hidden = true; $("#cartPage").hidden = true;
  let box = $("#orderDone");
  if(!box){ box = document.createElement("div"); box.id = "orderDone"; $("#cartPage").parentNode.appendChild(box); }
  box.className = "panel order-done";
  box.innerHTML = `<span class="ok">${I.check}</span>
    <h2>Almost done. Send your order on WhatsApp</h2>
    <p class="muted">Your order <b>${o.id}</b> is ready. If WhatsApp did not open, or you haven't pressed <b>Send</b> yet, tap the button below. Your order reaches us on <b>${WA_SHOW}</b> as soon as you send the message, and we will reply there to confirm stock, final price and payment.</p>
    <div class="od-actions"><a class="btn btn-wa" href="${waLink(o.msg)}" target="_blank" rel="noopener">Open WhatsApp again</a><button class="btn btn-outline" id="copyOid" type="button">Copy Order ID</button><a class="btn btn-outline" href="shop.html">Continue Shopping</a></div>
    <div class="od-sum"><h3>Order summary</h3>${o.items.map(i=>`<div class="od-row"><img src="${IMG(i.img)}" alt=""><span>${esc(i.name)} × ${i.q}</span><b>${inr(i.price*i.q)}</b></div>`).join("")}
      <div class="od-row tot"><span>Total (incl. shipping)</span><b>${inr(o.total)}</b></div>
      <p class="muted" style="margin:10px 0 0;font-size:12.5px">Deliver to: ${esc(o.d.name)}, ${esc(o.d.address)}, ${esc(o.d.city)} ${esc(o.d.pin)} · Phone ${esc(o.d.phone)} · Payment: ${esc(o.d.pay)}</p></div>`;
  $("#copyOid").onclick = () => { navigator.clipboard && navigator.clipboard.writeText(o.id).then(()=>toast("Order ID copied"),()=>toast(o.id)); };
  window.scrollTo({top:0,behavior:"smooth"});
}
if(page==="cart"){
  $("#checkoutForm").addEventListener("input", updateCheckoutLink);
  $("#checkoutForm").addEventListener("submit", e=>e.preventDefault());
  $("#placeOrder").addEventListener("click", e=>{
    const d = checkoutDetails(), err = $("#oErr");
    const missing = [];
    if(!d.name) missing.push("name"); if(!/^[6-9]\d{9}$/.test(d.phone.replace(/\D/g,"").slice(-10))) missing.push("10-digit mobile number");
    if(!d.address) missing.push("address"); if(!d.city) missing.push("city"); if(!/^[1-9]\d{5}$/.test(d.pin)) missing.push("6-digit pincode");
    if(missing.length){ e.preventDefault(); err.textContent = "Please add your " + missing.join(", ") + "."; return; }
    err.textContent = "";
    const o = {id:orderId(), time:new Date().toISOString(), msg:orderMessage(d), total:cartTotal() + (cartTotal()>=FREE_SHIP?0:SHIP_FEE),
      items:cartItems().map(i=>({name:i.p.name,q:i.q,price:i.p.price,slug:i.p.slug,img:i.p.img})), d};
    const all = store.get("lp_orders",[]); all.unshift(o); store.set("lp_orders", all.slice(0,20));
    setTimeout(()=>showConfirmation(o), 500);
  });
}

/* ---------- Finish ---------- */
wireWa();
renderCart();
})();

/* ================= Motion: scroll reveal, card tilt, ripples ================= */
(function(){
  const reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const SEL = ".card,.cat,.why > div,.flow > div,.trust,.brand-tile,.offer,.ccard,.step,.value,.stats,.sec-head,.sec-center,.sec-title,.deal,.cta-band,.about-grid > *,.pd-media,.pd-info,.cart-list .row,.faq details,.toolbar";

  /* Scroll reveal, staggered per batch. New nodes (shop filters, wishlist, related) are picked up too. */
  if(!reduce && "IntersectionObserver" in window){
    document.documentElement.classList.add("js-motion");
    const io = new IntersectionObserver(entries=>{
      let i = 0;
      entries.forEach(e=>{
        if(!e.isIntersecting) return;
        const el = e.target;
        el.style.setProperty("--d", Math.min(i++, 10) * 65 + "ms");
        el.classList.add("in");
        io.unobserve(el);
        /* Drop the reveal classes once done so hover transitions run without the stagger delay */
        setTimeout(()=>{ el.classList.remove("reveal","in"); el.style.removeProperty("--d"); }, 1400);
      });
    }, {rootMargin:"0px 0px -6% 0px", threshold:.08});
    const watch = root => {
      const list = root.matches && root.matches(SEL) ? [root] : [];
      root.querySelectorAll && list.push(...root.querySelectorAll(SEL));
      list.forEach(el=>{ if(el.dataset.rv) return; el.dataset.rv = 1; el.classList.add("reveal"); io.observe(el); });
    };
    watch(document.body);
    new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(n=>{ if(n.nodeType===1) watch(n); })))
      .observe(document.body, {childList:true, subtree:true});
  }

  /* 3D tilt on product cards — mouse/trackpad only */
  if(!reduce && matchMedia("(hover: hover) and (pointer: fine)").matches){
    let raf = 0;
    document.addEventListener("pointermove", e=>{
      const c = e.target.closest && e.target.closest(".card");
      if(!c || c.classList.contains("reveal")) return;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(()=>{
        const r = c.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        c.classList.add("tilting");
        c.style.transform = `perspective(1000px) translateY(-8px) rotateX(${(-y*5).toFixed(2)}deg) rotateY(${(x*6).toFixed(2)}deg)`;
      });
    }, {passive:true});
    document.addEventListener("pointerout", e=>{
      const c = e.target.closest && e.target.closest(".card");
      if(!c || (e.relatedTarget && c.contains(e.relatedTarget))) return;
      cancelAnimationFrame(raf);
      c.classList.remove("tilting"); c.style.transform = "";
    });
  }

  /* Ripple on buttons + cart badge bump */
  document.addEventListener("pointerdown", e=>{
    const b = e.target.closest(".btn,.btn-view,.add,.wa-ic,.chip");
    if(!b || reduce) return;
    const r = b.getBoundingClientRect(), s = Math.max(r.width, r.height);
    const sp = document.createElement("span");
    sp.className = "ripple";
    sp.style.cssText = `width:${s}px;height:${s}px;left:${e.clientX - r.left - s/2}px;top:${e.clientY - r.top - s/2}px`;
    b.appendChild(sp);
    setTimeout(()=>sp.remove(), 650);
  });
  document.addEventListener("click", e=>{
    if(!e.target.closest("[data-add],[data-wish]")) return;
    const id = e.target.closest("[data-add]") ? "#cartCount" : "#wishCount";
    const badge = document.querySelector(id);
    if(!badge) return;
    badge.classList.remove("bump"); void badge.offsetWidth; badge.classList.add("bump");
  });

  /* Shadow under the sticky nav once the page scrolls */
  const nav = document.getElementById("navbar");
  if(nav){
    const top = document.getElementById("toTop");
    const onScroll = () => { nav.classList.toggle("scrolled", window.scrollY > 10); top && top.classList.toggle("show", window.scrollY > 700); };
    window.addEventListener("scroll", onScroll, {passive:true}); onScroll();
  }
})();

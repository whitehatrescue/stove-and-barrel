const file = (name, width = 1200) =>
  `https://stoveandbarrel.com/cdn/shop/files/${name}${name.includes("?") ? "&" : "?"}width=${width}`;

export const assets = {
  logo: file("tan_SB_logo_web_TM.png?v=1796056724", 740),
  favicon: "https://stoveandbarrel.com/cdn/shop/files/RUSTIC_SMOKE_mockup_3.png?crop=center&height=32&v=1675378230&width=32",
  hero: file("home-banner-cropped.webp?v=1779267054", 2000),
  texas: file("texas-outline-transparent-thick.png?v=1781586061", 160),
  premium: file("premium-ingredients.webp?v=1779278017", 160),
  scent: file("long-lasting-scent.webp?v=1779278031", 160),
  shield: file("beard-shield-logo.webp?v=1779277931", 160),
  mix: file("mix-match-ve-vh.png?v=1795380898", 1400),
  scentBanner: file("stove-barrel-beard-oil-banner-velvet-honey-4k.jpg?v=1785731864", 1800),
  fourBottles: file("stove-barrel-beard-oil-4-bottles-transparent-1400x919.png?v=10788956334571286319", 1400),
  story: file("stove-barrel-hero-with-logo_c511a030-b2ce-479a-b0be-c4d4e7559805.webp?v=1779433943", 2000),
  giftComplete: file("gift-bundle-complete-beard-care-kit-2.png?v=1791965756", 1400),
  giftUltimate: file("gift-bundle-ultimate-gift-set_-2.png?v=1791965769", 1400),
  aboutBanner: file("aboutus-banner-revised.png?v=1779792494", 2000),
  aboutHands: file("aboutus-image-revised.png?v=1779790559", 1400),
  founder: file("about_us_founder.webp?v=1784266628", 1200),
  drop: file("IMGL8733_8bc26b64-6995-465f-946c-553d0ca5d311.jpg?v=1784174330", 1200),
  shopBanner: file("bundles-banner-2.png?v=1794306383", 2000),
  oilsBanner: file("landing-page-banner-v3.webp?v=1779893513", 2000),
  catOils: file("beard-oil-category-750x640.png?v=1782448894", 900),
  catBalm: file("beard-calm-category-750x640.png?v=1782448902", 900),
  catTools: file("grooming-tools-category-750x640.png?v=1782448916", 900),
  catLife: file("lifestyle-category-750x640.png?v=1782448930", 900),
  catBundles: file("collection-category-2.png?v=1794305670", 900),
  cardOil: file("stove-barrel-beard-oils-card-vanilla-embers-bottle-edit.png?v=1779793919", 900),
  cardBalm: file("stove-barrel-beard-balms-card-branded-2400x3200.webp?v=1779287255", 900),
  cardBrush: file("Stove_and_Barrel_Hair_Brush.webp?v=1779799908", 900),
  cardRazor: file("ig_09f7721e2ea01e6b016a15806962b48191ad85b1a288a0a162.png?v=1779794256", 900),
  cardMug: file("ig_0d60bf21db52f077016a15879ffb508191a5d1cdb2940f6d75.png?v=1779796124", 900),
  iconEye: file("eye.svg?v=1779430028", 96),
  iconBalm: file("hair-mask.svg?v=1779430043", 96),
  iconBeard: file("beard.svg?v=1779430055", 96),
  iconRazor: file("razor.svg?v=1779430067", 96),
  iconMug: file("coffee-shop.svg?v=1779430078", 96),
};

export const categories = [
  {
    slug: "beard-oils",
    title: "Beard Oils",
    blurb: "Nourish. Hydrate. Last.",
    shopBlurb: "Nourish & Protect",
    image: assets.catOils,
    card: assets.cardOil,
    icon: assets.iconEye,
    href: "/shop/beard-oils",
  },
  {
    slug: "beard-balms",
    title: "Beard Balms",
    blurb: "Shape and control without stiffness.",
    shopBlurb: "Shape & Style",
    image: assets.catBalm,
    card: assets.cardBalm,
    icon: assets.iconBalm,
    href: "/beard-balm",
    comingSoon: true,
  },
  {
    slug: "grooming-tools",
    title: "Grooming Tools",
    blurb: "Built for precision and attention to detail.",
    shopBlurb: "Clean & Condition",
    homeTitle: "Beard Care",
    image: assets.catTools,
    card: assets.cardBrush,
    icon: assets.iconBeard,
    href: "/shop/grooming-tools",
  },
  {
    slug: "shave",
    title: "Shave",
    blurb: "Close & Comfortable",
    shopBlurb: "Close & Comfortable",
    image: assets.cardRazor,
    card: assets.cardRazor,
    icon: assets.iconRazor,
    href: "/shop/grooming-tools",
  },
  {
    slug: "lifestyle",
    title: "Lifestyle",
    blurb: "Carry the standard beyond the sink.",
    shopBlurb: "Gear for Daily Life",
    image: assets.catLife,
    card: assets.cardMug,
    icon: assets.iconMug,
    href: "/shop/lifestyle",
  },
  {
    slug: "bundles",
    title: "Bundles",
    blurb: "More value. More routine. One disciplined setup.",
    image: assets.catBundles,
    href: "/shop/bundles",
  },
];

const oilFacts = {
  size: "1 fl oz / 30 mL",
  ingredients: "Jojoba seed oil, vitamin E, fragrance",
  howTo: [
    "Start with a few drops (3–5) in your palm; add more for longer beards.",
    "Rub your hands together.",
    "Massage evenly into beard and skin.",
    "Finish with a comb or brush.",
  ],
  benefits: [
    "Helps reduce dryness and soothe dry, itchy-feeling skin",
    "Softens coarse, rigid beard hair",
    "Absorbs cleanly — no heavy shine",
    "Delivers a smooth, long-lasting scent",
  ],
};

export const products = [
  {
    slug: "vanilla-embers",
    name: "Stove & Barrel Beard Oil – Vanilla Embers, 1 fl oz",
    short: "Smooth. Steady. Refined.",
    price: 22,
    category: "beard-oils",
    hero: true,
    strength: "Moderate",
    wear: "Lasts all day",
    finish: "Absorbs cleanly — no greasy feel or heavy shine",
    images: [
      file("Vanilla_Embers.webp?v=1784184702", 900),
      file("vanilla-embers-scent-card.jpg?v=1795220339", 900),
    ],
    scent: "Warm vanilla with a clean, cologne-like edge. Notes: rich vanilla, soft amber, clean musk, smooth woods.",
    notes: "Rich vanilla, soft amber, clean masculine musk, smooth woods",
    bestFor: "Men who want a smooth everyday vanilla with a refined, cologne-like finish",
    profile:
      "A luxurious vanilla fragrance elevated with a subtle masculine edge. Creamy vanilla is layered with a clean, modern cologne accord, creating a scent that’s warm, sophisticated, and inviting rather than overly sweet.",
    story:
      "Vanilla Embers is a warm vanilla beard oil with a clean, cologne-like edge — rich vanilla, soft amber, clean musk, and smooth woods. It softens coarse beard hair, conditions the skin underneath, and absorbs cleanly, without a greasy feel or heavy shine.",
    ...oilFacts,
  },
  {
    slug: "rustic-smoke",
    name: "Stove & Barrel Beard Oil – Rustic Smoke, 1 fl oz",
    short: "Warm. Grounded. Confident.",
    price: 22,
    category: "beard-oils",
    strength: "Moderate",
    wear: "Lasts all day",
    finish: "Absorbs cleanly — no greasy feel or heavy shine",
    images: [
      file("Rustic_Smoke.webp?v=1784183666", 900),
      file("rustic-smoke-scent-card.jpg?v=1795220340", 900),
    ],
    scent: "Warm. Grounded. Confident. Smoked tobacco, weathered leather, warm woods, and soft vanilla undertones.",
    notes: "Smoked tobacco, weathered leather, warm woods, soft vanilla undertones",
    bestFor: "Men who want a rugged, lodge-like scent built on tobacco and leather",
    profile:
      "Rugged and grounded. Warm tobacco and worn leather, with a hint of toasted sweetness; finishes like an old lodge and a well-worn leather jacket.",
    story:
      "Rustic Smoke is a grounded beard oil built on smoked tobacco, weathered leather, warm woods, and soft vanilla. It softens coarse beard hair and absorbs cleanly.",
    ...oilFacts,
  },
  {
    slug: "urban-forge",
    name: "Stove & Barrel Beard Oil – Urban Forge, 1 fl oz",
    short: "Smoky. Woody. Refined.",
    price: 22,
    category: "beard-oils",
    strength: "Strong",
    wear: "Lasts all day",
    finish: "Absorbs cleanly — no greasy feel or heavy shine",
    images: [
      file("Urban_Forge.webp?v=1784184733", 900),
      file("urban-forge-scent-card.jpg?v=1795220341", 900),
    ],
    scent: "Smoky. Woody. Refined. Campfire embers, mahogany, tobacco vanilla, and warm amber woods.",
    notes: "Smoldering campfire, mahogany, tobacco vanilla, warm amber woods",
    bestFor: "Men who want a structured, polished scent that works from the workshop to the office",
    profile:
      "Deep and confident. Smoky campfire embers with tobacco vanilla and polished mahogany; smoky without being overpowering.",
    story:
      "Urban Forge is a smoky, woody beard oil — campfire embers, mahogany, tobacco vanilla, and warm amber woods — made to condition without a greasy finish.",
    ...oilFacts,
  },
  {
    slug: "velvet-honey",
    name: "Stove & Barrel Beard Oil – Velvet Honey, 1 fl oz",
    short: "Warm. Smooth. Magnetic.",
    price: 22,
    category: "beard-oils",
    strength: "Light",
    wear: "Lasts all day",
    finish: "Absorbs cleanly — no greasy feel or heavy shine",
    images: [
      file("Velvet_Honey.webp?v=1784529917", 900),
      file("velvet-honey-scent-card.jpg?v=1795220338", 900),
    ],
    scent: "Warm. Smooth. Magnetic. Golden honey, warm vanilla, soft woods, and light amber.",
    notes: "Golden honey, warm vanilla, soft woods, light amber",
    bestFor: "Men who want a softer, comforting scent led by honey and vanilla",
    profile:
      "Warm and inviting. Golden honey with smooth woods and soft vanilla; sweet without being sugary, with a velvety finish.",
    story:
      "Velvet Honey is a warm beard oil led by golden honey, warm vanilla, soft woods, and light amber. Sweet without being sugary, and made to absorb cleanly.",
    ...oilFacts,
  },
  {
    slug: "mix-and-match-two-scent-set",
    name: "Stove & Barrel Mix & Match Two-Scent Set – Any Two Oils",
    short: "Two scents. One price.",
    price: 36,
    compareAt: 44,
    category: "bundles",
    also: ["beard-oils"],
    images: [
      file("mix-match-ve-vh.png?v=1795380898", 1000),
      file("bundle-scent-card.jpg?v=1795220343", 900),
    ],
    story:
      "Pick any two Stove & Barrel beard oils — mix two scents or double up on one — for $36. Free U.S. shipping on retail orders.",
    notes: "Any two signature scents",
  },
  {
    slug: "bundle",
    name: "Stove & Barrel Signature Collection – Four Beard Oils",
    short: "Four scents. One standard.",
    price: 66,
    compareAt: 88,
    category: "bundles",
    also: ["beard-oils"],
    images: [
      file("Signature_Collection_with_Velvet_Honey.webp?v=1785732616", 1000),
      file("bundle-scent-card.jpg?v=1795220343", 900),
    ],
    story:
      "Rustic Smoke, Urban Forge, Vanilla Embers, and Velvet Honey. Save 25% and get free U.S. shipping. The Signature Collection includes all four core scents, offering versatility while maintaining consistency.",
    notes: "All four signature scents",
  },
  {
    slug: "premium-grooming-kit",
    name: "Stove & Barrel Premium Grooming Kit – Four Oils, Brush, Comb",
    short: "Four scents. Everyday essentials.",
    price: 89.99,
    compareAt: 122,
    category: "bundles",
    images: [
      file("premium-gift-bundle-product-2.png?v=1792495661", 1000),
      file("gift-bundle-premium-gooming-kit.png?v=1791964928", 1000),
    ],
    story:
      "Four 1 fl oz beard oils — Rustic Smoke, Vanilla Embers, Urban Forge, and Velvet Honey — with a boar bristle brush and wooden pocket comb.",
  },
  {
    slug: "complete-beard-care-kit",
    name: "Stove & Barrel Complete Beard Care Kit – Oils, Brush, Combs",
    short: "Condition. Groom. Define.",
    price: 99.99,
    compareAt: 136,
    category: "bundles",
    images: [
      file("gift-bundle-complete-beard-care-kit-product.png?v=1792566839", 1000),
      file("gift-bundle-complete-beard-care-kit-2.png?v=1791965756", 1000),
    ],
    story:
      "Four signature beard oils with a boar bristle brush, wooden pocket comb, and wooden beard shaping comb.",
  },
  {
    slug: "ultimate-gift-set",
    name: "Stove & Barrel Ultimate Gift Set – Oils, Razor and Dopp Kit",
    short: "The full setup. At home or away.",
    price: 129.99,
    compareAt: 185,
    category: "bundles",
    images: [
      file("gift-bundle-ultimate-gift-set-product.png?v=1792567879", 1000),
      file("gift-bundle-ultimate-gift-set_-2.png?v=1791965769", 1000),
    ],
    story:
      "Four signature beard oils, a boar bristle brush, wooden pocket comb, black precision razor, and tan canvas dopp kit.",
  },
  {
    slug: "beard-shaping-comb",
    name: "Stove & Barrel Beard Shaping Comb – Wooden Fine-Tooth Comb",
    short: "Shape. Define. Finish.",
    price: 14,
    category: "grooming-tools",
    images: [
      file("Beard_Shaping_Comb.webp?v=1783025768", 900),
      file("Beard_Shaping_Comb_-_1.webp?v=1782752059", 900),
    ],
    story: "A handcrafted wooden fine-tooth comb for shaping, styling, and detangling facial hair.",
  },
  {
    slug: "pocket-detailing-comb",
    name: "Stove & Barrel Pocket Detailing Comb – Wooden, Double-Sided",
    short: "Compact. Precise. Controlled.",
    price: 12,
    category: "grooming-tools",
    images: [
      file("Pocket_Detailing_Comb.webp?v=1783026794", 900),
      file("Pocket_Detailing_Comb_-_1.webp?v=1782751797", 900),
    ],
    story: "A wooden double-sided comb with dual tooth sizes, made to travel in a pocket.",
  },
  {
    slug: "beard-brush",
    name: "Beard Brush – Boar Bristle",
    short: "Precision. Distribution. Control.",
    price: 22,
    category: "grooming-tools",
    images: [
      file("Stove_Barrel_Signature_Beard_Brush.webp?v=1783025793", 900),
      file("Stove_and_Barrel_Hair_Brush.webp?v=1779799908", 900),
    ],
    story: "A dark wooden boar-bristle brush for distributing oil and training the beard.",
  },
  {
    slug: "precision-razor",
    name: "Stove & Barrel Precision Razor Blade",
    short: "Sharp. Controlled. Intentional.",
    price: 18,
    category: "grooming-tools",
    images: [
      file("Stove_Barrel_Precision_Razor_Blade.webp?v=1783025783", 900),
      file("a1055178-2480-43bc-a3db-e81e0c6edd56_3d5759ed-33dc-4f34-b647-e0adf1545c84.png?v=1764033749", 900),
    ],
    story: "A matte black precision razor for clean lines and a controlled shave.",
  },
  {
    slug: "barber-shears",
    name: "Stove & Barrel Barber Shears – Matte Black, 5 Inch Stainless",
    short: "Sharp. Balanced. Controlled.",
    price: 18,
    category: "grooming-tools",
    images: [
      file("Matte_Black_Barber_Shears.webp?v=1783027164", 900),
      file("Matte_Black_Barber_Shears_-_1.webp?v=1782752158", 900),
    ],
    story: "Matte black 5-inch stainless barber shears for beard and hair.",
  },
  {
    slug: "walnut-folding-comb",
    name: "Walnut Folding Grooming Comb",
    short: "Crafted. Portable. Precise.",
    price: 18,
    category: "grooming-tools",
    images: [
      file("WalnutFoldingGroomingComb.jpg?v=1784530550", 900),
      file("Walnut_Folding_Grooming_Comb_-_2.jpg?v=1784530659", 900),
    ],
    story: "A walnut folding comb that closes flat for a pocket or dopp kit.",
  },
  {
    slug: "beard-bib",
    name: "Stove & Barrel Beard Bib – Mess-Free Beard Trimming Apron",
    short: "Mess-free. Controlled. Easy cleanup.",
    price: 19.99,
    category: "grooming-tools",
    images: [
      file("BeardCape.jpg?v=1784537807", 900),
      file("Beard_Cape_4.png?v=1784538021", 900),
    ],
    story: "A white grooming cape with black trim that catches trimmings while you shape the beard.",
  },
  {
    slug: "campfire-enamel-mug",
    name: "Stove & Barrel Campfire Enamel Mug – 12 oz Coated Steel",
    short: "Ritual. Routine. Presence.",
    price: 18,
    category: "lifestyle",
    images: [
      file("Campfire_Enamel_Mug.webp?v=1783026775", 900),
      file("Campfire_Enamel_Mug_-_1.webp?v=1782755108", 900),
    ],
    story: "A 12 oz coated-steel enamel mug marked A Man’s Mercantile.",
  },
  {
    slug: "frontier-ember-logo-cap",
    name: "Stove & Barrel Frontier Ember Logo Cap – Orangish-Red",
    short: "Wear the Standard.",
    price: 35,
    category: "lifestyle",
    images: [
      file("Frontier_Ember_Logo_Cap.webp?v=1783026761", 900),
      file("Frontier_Ember_Logo_Cap_eb4ca3cf-8af3-4220-a12c-5ab642458fa5.webp?v=1784530210", 900),
    ],
    story: "An orangish-red snapback with embroidered Stove & Barrel branding. EST MMXXIII.",
  },
  {
    slug: "summit-patch-trucker-cap",
    name: "Stove & Barrel Summit Patch Trucker Cap – Black, Adjustable",
    short: "Summit Patch Trucker Cap",
    price: 35,
    category: "lifestyle",
    images: [
      file("Summit_Patch_Trucker_Cap.webp?v=1783025805", 900),
      file("Summit_Patch_Trucker_Cap_-_1.webp?v=1782757530", 900),
    ],
    story: "A black adjustable trucker cap with the mountain logo patch.",
  },
  {
    slug: "heritage-canvas-dopp-kit",
    name: "Heritage Canvas Grooming Dopp Kit",
    short: "Organize the Standard.",
    price: 45,
    category: "lifestyle",
    images: [
      file("Heritage_Canvas_Grooming_Dopp_Kit.webp?v=1783027152", 900),
      file("Heritage_Canvas_Grooming_Dopp_Kit_-_2.webp?v=1782756509", 900),
    ],
    story: "A tan canvas grooming bag with leather accents for oils, combs, and a razor.",
  },
];

export function money(n) {
  return Number(n).toLocaleString("en-US", { style: "currency", currency: "USD" });
}

export function getProduct(slug) {
  return products.find((p) => p.slug === slug);
}

export function productsIn(category) {
  if (!category || category === "all") return products;
  return products.filter((p) => p.category === category || (p.also || []).includes(category));
}

export const homeReviews = [
  { name: "Jake M.", quote: "Best beard oil I've ever used. The scent lasts all day and my beard feels amazing." },
  { name: "Chris T.", quote: "Finally found an oil that doesn't feel greasy and actually helps with itching." },
  { name: "Brandon S.", quote: "My wife loves the smell. That says it all." },
  { name: "Gordon D.", quote: "My beard feels healthier, looks softer and is much easier to manage. Highly recommended!" },
];

export const reviews = [
  { name: "Anonymous", date: "Nov 30, 2026", product: "Signature Collection – Four Beard Oils", title: "I am very pleased with the Signature Collection.", body: "I am very pleased with the Signature Collection. Each one smells really good and it is a high quality product. It is a Christmas gift for my son and I am sure that he is going to love the oils!" },
  { name: "Kenneth", date: "Oct 7, 2026", product: "Walnut Folding Grooming Comb", title: "Works great", body: "Works great, quick delivery!" },
  { name: "Kenneth", date: "Oct 7, 2026", product: "Signature Collection – Four Beard Oils", title: "Great scent", body: "Great scent, long lasting, quick delivery!" },
  { name: "Gordon Daniels", date: "Jul 15, 2026", product: "Signature Collection – Four Beard Oils", title: "Pleasantly surprised and permanently hooked!", body: "I was absolutely amazed at the great scents and high quality of the Signature Series beard oils. They help soften the beard without feeling greasy, the fragrance lasts, and my beard feels smooth and easy to manage. The wooden beard comb has also quickly become my favorite comb in my grooming collection." },
  { name: "Kierstn Stolhandske", date: "Jan 10, 2026", product: "Vanilla Embers, 1 fl oz", title: "Love this beard oil", body: "Love this beard oil. The scent is great—clean and pleasant without being overpowering. It lasts all day and makes my beard look healthier and well-groomed. Definitely a staple in my routine." },
  { name: "Anonymous", date: "Nov 17, 2025", product: "Vanilla Embers, 1 fl oz", title: "Can't miss with Vanilla Embers", body: "This is my favorite fragrance of the three. It's very versatile, fresh with warm notes making it great year round." },
  { name: "Anonymous", date: "Sep 23, 2025", product: "Accessories and tools", title: "Excellent accessories and tools", body: "Excellent accessories and tools. I'm extremely happy with everything." },
  { name: "Kevin", date: "Sep 3, 2025", product: "Vanilla Embers, 1 fl oz", title: "Great stuff", body: "Great stuff. The wife loves the smell!" },
  { name: "Marty", date: "Jul 20, 2025", product: "Vanilla Embers, 1 fl oz", title: "Keeps my skin moisturized", body: "This beard oil not only helps with keeping my skin moisturized, but it smells amazing!" },
  { name: "Ben Rose", date: "Jun 3, 2025", product: "Vanilla Embers, 1 fl oz", title: "The right amount of weight", body: "I absolutely love this oil! It has the right amount of weight to help tame my favorite lengthy facial accessory. And the scent is well balanced and my lady likes it. Wonderful product!" },
  { name: "Kent Stewart", date: "May 21, 2025", product: "Vanilla Embers, 1 fl oz", title: "5 Star Great Product", body: "High-end quality and smells great. Works great as a skin moisturizer and a cologne." },
  { name: "Scott Harrell", date: "Mar 20, 2025", product: "Vanilla Embers, 1 fl oz", title: "Beard oil", body: "Great product. The scent is great and makes my beard soft." },
  { name: "Ben Stover", date: "Mar 20, 2025", product: "Signature Collection – Four Beard Oils", title: "Everyday oils", body: "Love the oils. Use them everyday!" },
];

export const faqs = [
  {
    q: "What makes Stove & Barrel beard oil different?",
    a: "Most beard oils are built to smell good. Stove & Barrel beard oils are built to perform. Our formulas are crafted to help reduce dryness and soothe dry, itchy-feeling skin, soften coarse facial hair, absorb cleanly without grease, and deliver a refined, lasting masculine scent. No overpowering fragrance. No artificial shine. No shortcuts.",
  },
  {
    q: "Will this help with beard itch?",
    a: "They can help soothe dry, itchy-feeling skin. Dryness of the skin under your beard is the primary cause of itch. Our beard oils condition both your beard and the skin beneath it when used consistently.",
  },
  {
    q: "Will it make my beard greasy?",
    a: "No. Stove & Barrel beard oils are formulated to absorb cleanly. Start with a few drops (3–5) in your palm and add more for longer beards. You’ll get conditioning and control without heavy residue.",
  },
  {
    q: "How long does the scent last?",
    a: "Our scents are designed to be noticeable without being overwhelming. You can expect a subtle, masculine presence that lasts several hours, making it appropriate for daily wear.",
  },
  {
    q: "How often should I use beard oil?",
    a: "Daily use is recommended. Apply in the morning after washing or showering. Start with a few drops (3–5) in your palm; add more for longer beards. Consistency builds results.",
  },
  {
    q: "What is in the oil?",
    a: "Simmondsia Chinensis (Jojoba) Seed Oil, Tocopherol (Vitamin E), and Fragrance. Selected for deep hydration, clean absorption, and beard manageability. Every ingredient has a purpose.",
  },
  {
    q: "Do you offer a guarantee?",
    a: "Yes. Stove & Barrel beard oils, including The Signature Collection, include a 30-day money-back guarantee. If you aren't satisfied for any reason, including the scent, contact us within 30 days of delivery with your order number and we'll refund your money. No need to send the oil back. Limit one guarantee refund per customer. Tools, accessories, apparel, the Campfire mug, the Heritage Dopp Kit, and other non-oil items are not returnable except when damaged, defective, or incorrect.",
  },
  {
    q: "How does shipping work?",
    a: "Free U.S. standard shipping on all retail orders. Optional expedited shipping is offered on the live store. This front-end replica does not place or ship orders.",
  },
  {
    q: "What if my order arrives damaged?",
    a: "If an order arrives damaged, defective, or incorrect, the brand asks you to email info@stoveandbarrel.com within 14 days of delivery, attach a photo, and include your order number. They send a replacement or a refund.",
  },
];

export const posts = [
  {
    slug: "discipline-behind-a-well-groomed-beard",
    title: "The Discipline Behind a Well-Groomed Beard",
    tag: "Beard Care",
    excerpt: "A well-groomed beard comes from consistency, not chance. Learn how a disciplined daily routine supports better control, a conditioned feel, and lasting presentation.",
    body: [
      "A well-groomed beard comes from consistency, not chance. The men who look put-together are usually the ones who treat grooming like any other standard they keep: small, repeatable, and done on purpose.",
      "Start with a clean beard. Apply a few drops of oil — three to five is enough for most beards, more if yours is long — and work it through the hair and the skin underneath. Finish with a comb or a boar-bristle brush so the oil is distributed instead of sitting on the surface.",
      "That is the whole routine. Wash. Oil. Comb. Do it daily. The scent should be noticeable without taking over the room, and the beard should feel conditioned, not greasy.",
      "Stove & Barrel was built around that idea. Four signature scents. One standard. The discipline is yours. The oil is there so the daily work actually shows.",
    ],
  },
  {
    slug: "winter-beard-care",
    title: "Winter Beard Care: How to Keep Your Beard Soft When the Cold Sets In",
    tag: "Beard Care",
    excerpt: "Cold air and indoor heat can leave a beard rough and scratchy. These simple winter habits — warmer (not hot) water, gentler washing, daily oil, and a quick brush — help keep yours soft until spring.",
    body: [
      "Cold air and indoor heat pull moisture out of hair and skin. A beard that felt fine in September can turn rough and scratchy by January, usually because the skin underneath is dry.",
      "Use warmer water, not hot. Wash less aggressively. Put oil on every morning, working it into the skin as well as the hair. A quick pass with a brush trains the hairs and spreads what you just applied.",
      "Vanilla Embers and Velvet Honey read warmer in cold weather. Rustic Smoke and Urban Forge stay grounded when you want something smokier. The formula is the same standard either way: jojoba seed oil, vitamin E, and a scent that is meant to last the day without shine.",
    ],
  },
  {
    slug: "gifts-for-men-with-beards",
    title: "Gifts for Men With Beards: An Honest Guide to Picking One He'll Actually Use",
    tag: "Gifts",
    read: "6 min read",
    excerpt: "Shopping for a guy with a beard? This honest guide shows how to match a gift to his beard and pick a scent he'll actually like, with ideas at every budget, from a $22 oil to complete kits.",
    body: [
      "The useful gift is the one he will open and use, not the one that looks impressive and then sits in a drawer. Match the gift to the beard he actually has and the scent he will actually wear.",
      "A single 1 fl oz oil is $22. If you know he likes vanilla, Vanilla Embers is the hero scent. If you do not know, the Mix & Match set is any two oils for $36. The Signature Collection is all four — Rustic Smoke, Urban Forge, Vanilla Embers, and Velvet Honey — for $66.",
      "Ready-to-give kits start at $89.99. The Premium Grooming Kit adds a brush and comb. The Complete Beard Care Kit adds a shaping comb. The Ultimate Gift Set adds a precision razor and a canvas dopp kit.",
      "If he already has oil, a wooden comb, a boar-bristle brush, or the Campfire mug is the simpler move. Free U.S. standard shipping applies to retail orders on the live store.",
    ],
  },
  {
    slug: "how-much-beard-oil",
    title: "How Much Beard Oil Should You Use? A Guide by Beard Length",
    tag: "Beard Care",
    excerpt: "Start with a few drops. Add more only when the beard is longer. Here is a simple way to judge the amount without soaking the shirt.",
    body: [
      "Start with a few drops — three to five — in your palm. That is the right amount for a short or medium beard. Rub your hands together, then massage evenly into the beard and the skin underneath.",
      "A longer beard needs more, not a puddle. Add drops until your palms feel lightly coated, then work from the skin outward. If the beard looks wet or your collar picks up oil, you used too much.",
      "Finish with a comb or brush. That step is what makes a small amount cover the whole beard. Daily use beats a heavy application once a week.",
    ],
  },
  {
    slug: "simple-beard-grooming-routine",
    title: "A Simple Beard Grooming Routine for a Softer Feel",
    tag: "Beard Care",
    excerpt: "A simple, repeatable beard routine — wash, apply oil carefully, and comb gently — can help the beard feel softer and look neater. This guide walks through each step without overcomplicating the shelf.",
    body: [
      "You do not need a shelf of products to keep a beard soft. You need a routine you will actually repeat.",
      "Wash with something that does not strip the skin. Pat dry. Apply oil to the beard and the skin under it. Comb gently, with the grain, then against it only where you want the shape.",
      "Tools earn their place after the oil does. A boar-bristle brush distributes product. A fine-tooth wooden comb defines the cheek and neck line. Shears and a razor are for the edges, not for everyday softness.",
      "Stove & Barrel’s beard balm is still in refinement. The oil line is the daily standard until that balm meets the same bar.",
    ],
  },
];

export const policies = {
  "privacy-policy": {
    title: "Privacy Policy",
    body: [
      "Stove & Barrel collects the details you give them when you place an order, join the list, or write in: name, email, shipping address, and whatever you put in a message.",
      "This replica does not collect, store, or send that information anywhere. The contact form, newsletter field, and cart live only in your browser for this session.",
      "The live store’s privacy policy, cookie policy, and privacy choices are published at stoveandbarrel.com. Read those pages for how the company itself handles data.",
    ],
  },
  "cookie-policy": {
    title: "Cookie Policy",
    body: [
      "The live Stove & Barrel store uses cookies for the cart, analytics, and preferences. This replica does not set tracking cookies and does not load their storefront scripts.",
      "A cart you build here stays in memory for the tab. Refreshing the page clears it.",
    ],
  },
  "refund-policy": {
    title: "Refund Policy",
    body: [
      "Beard oils, including The Signature Collection, carry a 30-day money-back guarantee. If you are not satisfied for any reason, including the scent, the brand asks you to email them with your order number within 30 days of delivery. No return is required for the oil. One guarantee refund per customer.",
      "If an order arrives damaged, defective, or incorrect, contact info@stoveandbarrel.com within 14 days of delivery, attach a photo, and include the order number. They send a replacement or a refund.",
      "Tools, accessories, apparel, the Campfire mug, the Heritage Dopp Kit, and other non-oil items are not returnable except when damaged, defective, or incorrect.",
    ],
  },
  "shipping-policy": {
    title: "Shipping Policy",
    body: [
      "Free U.S. standard shipping on all retail orders. Optional expedited shipping is available on the live store.",
      "Orders ship with tracking. The contact page asks you to check that tracking note before writing in, and to include the order number if you still need help. They typically respond within 1–2 business days.",
      "This replica does not take payment or ship anything.",
    ],
  },
  "terms-of-service": {
    title: "Terms of Service",
    body: [
      "STOVE & BARREL™ is a trademark of Stove and Barrel LLC. The products, copy, and photographs on the live site belong to that company.",
      "This project is an independent front-end replica for layout and reading. It is not the store, it is not affiliated with Stove and Barrel LLC, and it cannot sell, ship, or accept returns.",
    ],
  },
  "accessibility-statement": {
    title: "Accessibility Statement",
    body: [
      "The live Stove & Barrel site publishes an accessibility statement. This replica aims for the same reading order: a skip link, visible focus, labeled form fields, and text that is not carried only by color.",
      "If a page in this replica is hard to use, that is a gap in the replica, not a statement about the live store.",
    ],
  },
  "data-sharing-opt-out": {
    title: "Your Privacy Choices",
    body: [
      "The live store offers a privacy-choices page for data sharing opt-out. This replica does not share data, run ads, or keep an account.",
      "Nothing you type into the contact form or the email field is transmitted.",
    ],
  },
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/shop", label: "Shop" },
  { href: "/contact", label: "Contact" },
];

export const footer = {
  shop: [
    { href: "/shop/beard-oils", label: "Beard Oils" },
    { href: "/beard-balm", label: "Beard Balms" },
    { href: "/shop/grooming-tools", label: "Grooming Tools" },
    { href: "/shop/lifestyle", label: "Lifestyle" },
    { href: "/shop/bundles", label: "Bundles" },
  ],
  company: [
    { href: "/about", label: "About Us" },
    { href: "/journal", label: "Blog" },
    { href: "/contact", label: "Contact" },
    { href: "/wholesale", label: "Wholesale" },
    { href: "/reviews", label: "Reviews" },
  ],
  help: [
    { href: "/faq", label: "FAQ" },
    { href: "/policies/accessibility-statement", label: "Accessibility Statement" },
    { href: "/policies/privacy-policy", label: "Privacy Policy" },
    { href: "/policies/cookie-policy", label: "Cookie Policy" },
    { href: "/policies/refund-policy", label: "Refund Policy" },
    { href: "/policies/shipping-policy", label: "Shipping Policy" },
    { href: "/policies/terms-of-service", label: "Terms of Service" },
    { href: "/policies/data-sharing-opt-out", label: "Your privacy choices" },
  ],
};

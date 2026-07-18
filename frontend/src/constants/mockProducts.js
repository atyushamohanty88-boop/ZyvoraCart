export const MOCK_PRODUCTS = [
  {
    id: 1,
    name: "The Atelier Coat",
    category: "Fashion",
    price: 380,
    salePrice: 295,
    stock: 2, // Low stock -> trigger signal warning
    rating: 4.8,
    reviewsCount: 24,
    image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=800&q=80",
    description: "An unstructured outerwear silhouette cut from heavy double-faced wool. Features a dropped shoulder, deep welt pockets, and a clean horn-button closure.",
    details: [
      "100% Organic Double-faced Wool",
      "Relaxed drape silhouette",
      "Handcrafted stitched seam detailing",
      "Dry clean only",
      "Made in Portugal"
    ],
    sizes: ["S", "M", "L"],
    colors: ["Ink", "Oatmeal", "Forest"],
    reviews: [
      { id: 101, author: "Helena R.", rating: 5, comment: "The weight and hand-feel are incredible. A true heirloom piece.", date: "2026-06-12" },
      { id: 102, author: "Marc D.", rating: 4, comment: "Beautiful drape. Fits slightly oversized, recommend sizing down.", date: "2026-05-28" }
    ]
  },
  {
    id: 2,
    name: "Bespoke Silk Blouse",
    category: "Fashion",
    price: 185,
    stock: 12,
    rating: 4.6,
    reviewsCount: 16,
    image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=800&q=80",
    description: "Woven from sandwashed mulberry silk, this blouse features a fluid silhouette, mother-of-pearl buttons, and a subtle classic collar.",
    details: [
      "100% Sandwashed Mulberry Silk",
      "Mother-of-pearl button closure",
      "Tailored cuff details",
      "Hand wash cold",
      "Made in Italy"
    ],
    sizes: ["XS", "S", "M", "L"],
    colors: ["Chalk", "Sage", "Ink"],
    reviews: [
      { id: 201, author: "Claire M.", rating: 5, comment: "It feels like water on the skin. The sandwashed finish is so soft.", date: "2026-07-01" }
    ]
  },
  {
    id: 3,
    name: "Travertine Incense Block",
    category: "Home Decor",
    price: 75,
    stock: 4,
    rating: 4.9,
    reviewsCount: 38,
    image: "https://images.unsplash.com/photo-1602872030219-aa13470fac57?auto=format&fit=crop&w=800&q=80",
    description: "Carved from solid Italian travertine stone, this block serves as both a sculptural object and an incense holder. Naturally textured and unique.",
    details: [
      "Solid honed Italian Travertine",
      "Natural cavities and color variations",
      "Pre-drilled incense well",
      "Wipe clean with soft damp cloth",
      "Origin: Tuscany"
    ],
    sizes: ["One Size"],
    colors: ["Classic Cream", "Silver Travertine"],
    reviews: [
      { id: 301, author: "Julian K.", rating: 5, comment: "Stunning weight and texture. Each piece is unique.", date: "2026-06-30" },
      { id: 302, author: "Sophie A.", rating: 5, comment: "Looks like a small architectural relic on my shelf.", date: "2026-06-15" }
    ]
  },
  {
    id: 4,
    name: "Generalist Leather Tote",
    category: "Fashion",
    price: 320,
    salePrice: 280,
    stock: 5,
    rating: 4.7,
    reviewsCount: 19,
    image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80",
    description: "A heavy-duty tote bag crafted from full-grain vegetable-tanned leather. Unlined raw interior with an attached inner zip pocket.",
    details: [
      "100% Full-grain Vegetable Tanned Leather",
      "Unlined raw leather interior",
      "Solid brass rivets",
      "Hand-burnished edges",
      "Made in USA"
    ],
    sizes: ["One Size"],
    colors: ["Cognac", "Black", "Natural Tan"],
    reviews: [
      { id: 401, author: "Arthur L.", rating: 5, comment: "The leather smells amazing and is already developing a beautiful patina.", date: "2026-07-05" }
    ]
  },
  {
    id: 5,
    name: "Chamber Candle No. 4",
    category: "Beauty",
    price: 60,
    stock: 15,
    rating: 4.5,
    reviewsCount: 52,
    image: "https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=800&q=80",
    description: "A hand-poured soy wax candle inside a textured matte ceramic vessel. Scent notes of damp soil, cedar wood, smoke, and wild vetiver.",
    details: [
      "Matte stoneware ceramic vessel",
      "100% Natural Soy & Coconut wax",
      "Lead-free cotton wick",
      "Burn time: approximately 60 hours",
      "Hand-poured in small batches"
    ],
    sizes: ["8 oz"],
    colors: ["Matte Clay", "Charcoal Gray"],
    reviews: [
      { id: 501, author: "Emma S.", rating: 4, comment: "Very earthy scent profile. The ceramic jar is beautiful enough to reuse.", date: "2026-07-10" }
    ]
  },
  {
    id: 6,
    name: "Minimalist Chrono Watch",
    category: "Electronics",
    price: 450,
    stock: 1, // Urgency low stock!
    rating: 4.7,
    reviewsCount: 9,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80",
    description: "A timeless wrist piece stripped of all visual noise. Sandblasted titanium case housing a high-precision Swiss quartz movement, fitted with an Italian calfskin strap.",
    details: [
      "38mm Sandblasted Titanium Case",
      "Swiss Ronda Quartz Movement",
      "Scratch-resistant Sapphire Crystal",
      "Italian Calfskin strap with buckle",
      "Water resistant to 5 ATM"
    ],
    sizes: ["38mm", "42mm"],
    colors: ["Silver/Chalk", "Black/Ink"],
    reviews: [
      { id: 601, author: "Victor G.", rating: 5, comment: "Incredibly light due to the titanium. Understated elegance.", date: "2026-07-02" }
    ]
  },
  {
    id: 7,
    name: "Raw Ceramic Serving Set",
    category: "Home Decor",
    price: 95,
    stock: 8,
    rating: 4.8,
    reviewsCount: 31,
    image: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=800&q=80",
    description: "Set of three nesting bowls thrown on the wheel. Features a raw unglazed exterior showing natural iron speckling, and a milky satin interior glaze.",
    details: [
      "Speckled Stoneware Clay",
      "Satin white glazed interior",
      "Dishwasher and microwave safe",
      "Nesting design for easy storage",
      "Handmade in Japan"
    ],
    sizes: ["Set of 3"],
    colors: ["Unglazed Raw Speckle"],
    reviews: [
      { id: 701, author: "Naomi T.", rating: 5, comment: "I love the organic shapes. You can see the finger ridges from the potter's wheel.", date: "2026-06-25" }
    ]
  },
  {
    id: 8,
    name: "Asymmetric Linen Trousers",
    category: "Fashion",
    price: 155,
    stock: 7,
    rating: 4.4,
    reviewsCount: 14,
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80",
    description: "A wide-leg trouser cut from a crisp linen-wool blend. Finished with an asymmetric wrap-over waistband and structured double pleats.",
    details: [
      "60% Belgian Linen, 40% Virgin Wool",
      "Wide-leg pleat cut",
      "Asymmetric button-over waist",
      "Side slip pockets & rear welt pocket",
      "Dry clean only"
    ],
    sizes: ["XS", "S", "M", "L"],
    colors: ["Flax", "Ink"],
    reviews: [
      { id: 801, author: "Iris V.", rating: 4, comment: "Beautiful structure for linen trousers. The wool content helps them keep their shape.", date: "2026-07-09" }
    ]
  },
  {
    id: 9,
    name: "Stoneware Oil Diffuser",
    category: "Home Decor",
    price: 110,
    stock: 6,
    rating: 4.7,
    reviewsCount: 22,
    image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=800&q=80",
    description: "A sculptural mist diffuser crafted from porcelain stoneware. Quietly humidifies and scent-infuses your space with pure essential oils.",
    details: [
      "High-frequency ultrasonic technology",
      "Matte ceramic cover",
      "Run time: 4-hour continuous, 8-hour intermittent",
      "Automatic safety shut-off",
      "BPA-free water reservoir"
    ],
    sizes: ["One Size"],
    colors: ["Stone White", "Terracotta"],
    reviews: [
      { id: 901, author: "Elena P.", rating: 5, comment: "It looks like a piece of art on my nightstand, and the mist is so gentle.", date: "2026-07-03" }
    ]
  },
  {
    id: 10,
    name: "Suede Chelsea Boots",
    category: "Fashion",
    price: 260,
    salePrice: 220,
    stock: 3,
    rating: 4.6,
    reviewsCount: 15,
    image: "https://images.unsplash.com/photo-1520639888713-7851133b1ed0?auto=format&fit=crop&w=800&q=80",
    description: "Handcrafted Chelsea boots in Italian calfskin suede. Finished with elasticated side panels and a durable stacked leather sole.",
    details: [
      "100% Italian Suede leather",
      "Soft calfskin lining",
      "Blake-stitched construction",
      "Hand-painted edges",
      "Made in Spain"
    ],
    sizes: ["40", "41", "42", "43", "44"],
    colors: ["Tobacco Suede", "Black Suede"],
    reviews: [
      { id: 1001, author: "Luca S.", rating: 4, comment: "Extremely comfortable right out of the box. True to size.", date: "2026-06-18" }
    ]
  },
  {
    id: 11,
    name: "Merino Wool Beanie",
    category: "Fashion",
    price: 65,
    stock: 20,
    rating: 4.8,
    reviewsCount: 45,
    image: "https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?auto=format&fit=crop&w=800&q=80",
    description: "A heavy-rib knit beanie spun from ultra-soft extrafine Merino wool. Features a double-fold cuff for warmth and structural volume.",
    details: [
      "100% Extrafine Merino Wool",
      "Heavy 5-gauge rib stitch",
      "Comfortable non-itch texture",
      "Hand wash only",
      "Knitted in Scotland"
    ],
    sizes: ["One Size"],
    colors: ["Heather Gray", "Oatmeal", "Ink Black"],
    reviews: [
      { id: 1101, author: "Nils T.", rating: 5, comment: "Warm, thick, and not itchy at all. The fit is perfect.", date: "2026-07-11" }
    ]
  },
  {
    id: 12,
    name: "Walnut Wireless Charger",
    category: "Electronics",
    price: 120,
    stock: 10,
    rating: 4.9,
    reviewsCount: 29,
    image: "https://images.unsplash.com/photo-1622445262465-2481c457487f?auto=format&fit=crop&w=800&q=80",
    description: "A premium Qi wireless charging pad machined from solid American walnut wood and finished with hand-burnished oil. Complemented by a sandblasted aluminum base.",
    details: [
      "Solid American Walnut top",
      "Aircraft-grade aluminum housing",
      "Supports up to 15W fast charging",
      "Braided nylon USB-C cable included",
      "Compatible with MagSafe devices"
    ],
    sizes: ["Standard"],
    colors: ["Dark Walnut", "Natural Oak"],
    reviews: [
      { id: 1201, author: "Jordan B.", rating: 5, comment: "It blends perfectly with my wooden desk. Charges my phone quickly.", date: "2026-07-14" }
    ]
  },
  {
    id: 13,
    name: "Alabaster Table Lamp",
    category: "Home Decor",
    price: 310,
    stock: 2,
    rating: 4.8,
    reviewsCount: 11,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80",
    description: "Carved from a single block of translucent Spanish alabaster, this cylinder table lamp casts a warm, soft, natural glow showcasing organic stone veins.",
    details: [
      "Solid Spanish Alabaster",
      "Hand-turned brass hardware",
      "Dimmable cord switch",
      "Uses E12 LED bulb (included)",
      "Weight: 4.8 lbs"
    ],
    sizes: ["Small", "Large"],
    colors: ["Natural White"],
    reviews: [
      { id: 1301, author: "Chloe H.", rating: 5, comment: "The stone patterns are gorgeous when lit. It feels like a sculptural artifact.", date: "2026-06-29" }
    ]
  },
  {
    id: 14,
    name: "Restorative Botanical Oil",
    category: "Beauty",
    price: 85,
    stock: 14,
    rating: 4.7,
    reviewsCount: 67,
    image: "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=800&q=80",
    description: "A cold-pressed botanical face oil formulated to hydrate, calm redness, and restore skin elasticity. Packed with active antioxidants and rosehip seed extract.",
    details: [
      "100% Organic cold-pressed oils",
      "Rich in Vitamin A, C, and E",
      "Non-comedogenic formula",
      "Vegan and cruelty-free",
      "Made in small batches in France"
    ],
    sizes: ["30 ml"],
    colors: ["Clear Amber"],
    reviews: [
      { id: 1401, author: "Grace T.", rating: 5, comment: "My dry skin has never looked better. It absorbs beautifully overnight.", date: "2026-07-08" }
    ]
  },
  {
    id: 15,
    name: "Anodized Mechanical Keyboard",
    category: "Electronics",
    price: 290,
    stock: 4,
    rating: 4.9,
    reviewsCount: 18,
    image: "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?auto=format&fit=crop&w=800&q=80",
    description: "A compact 75% mechanical keyboard designed for typists. Features an anodized aluminum case, hot-swappable switches, and sound-dampening silicone gaskets.",
    details: [
      "CNC Anodized Aluminum case",
      "Hot-swappable PCB (5-pin)",
      "Linear silent switches factory-lubed",
      "Double-shot PBT keycaps in chalk white",
      "USB-C wired and Bluetooth connectivity"
    ],
    sizes: ["75% Layout"],
    colors: ["Space Gray", "Chalk White"],
    reviews: [
      { id: 1501, author: "Alex V.", rating: 5, comment: "The typing feel is incredibly solid and quiet. No pinging sound at all.", date: "2026-07-15" }
    ]
  },
  {
    id: 16,
    name: "Cashmere Crewneck Sweater",
    category: "Fashion",
    price: 210,
    salePrice: 175,
    stock: 8,
    rating: 4.6,
    reviewsCount: 23,
    image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=800&q=80",
    description: "A classic crewneck sweater spun from 100% Grade-A Mongolian cashmere. Exceptionally soft, lightweight yet insulating, with ribbed cuffs and hem.",
    details: [
      "100% Mongolian Cashmere",
      "2-ply tightly twisted yarn",
      "Pill-resistant finish",
      "Dry clean or hand wash",
      "Responsibly sourced wool"
    ],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Sand", "Charcoal", "Sage"],
    reviews: [
      { id: 1601, author: "Peter D.", rating: 4, comment: "Unbelievably soft. Fits true to size and isn't too thin.", date: "2026-07-06" }
    ]
  }
];

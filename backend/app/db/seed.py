import sys
import os
from sqlalchemy.orm import Session

# Add the backend root directory to the python path to run as a script
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))

from app.db.session import SessionLocal
from app.models.product import Product


def seed_db():
    db: Session = SessionLocal()

    products_data = [
        # =====================================================================
        # FASHION (12 items)
        # =====================================================================
        {
            "name": "The Atelier Cashmere Coat",
            "slug": "atelier-cashmere-coat",
            "category": "Fashion",
            "price": 380.0,
            "sale_price": 295.0,  # ~20% off
            "stock": 2,  # Low stock state
            "rating": 4.8,
            "reviews_count": 24,
            "image_urls": [
                "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=800&h=800&crop=entropy&q=70",
                "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=800&h=800&q=60"
            ],
            "description": "An unstructured outerwear silhouette cut from heavy double-faced wool. Features a dropped shoulder, deep welt pockets, and a clean horn-button closure.",
            "details": [
                "100% Organic Double-faced Wool",
                "Relaxed drape silhouette",
                "Handcrafted stitched seam detailing",
                "Dry clean only",
                "Made in Portugal"
            ],
            "sizes": ["S", "M", "L"],
            "colors": ["Ink", "Oatmeal", "Forest"],
            "reviews": [
                {"author": "Helena R.", "rating": 5, "comment": "The weight and hand-feel are incredible. A true heirloom piece.", "date": "2026-06-12"},
                {"author": "Marc D.", "rating": 4, "comment": "Beautiful drape. Fits slightly oversized, recommend sizing down.", "date": "2026-05-28"}
            ]
        },
        {
            "name": "Bespoke Silk Blouse",
            "slug": "bespoke-silk-blouse",
            "category": "Fashion",
            "price": 185.0,
            "sale_price": None,
            "stock": 12,
            "rating": 4.6,
            "reviews_count": 16,
            "image_urls": [
                "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=800&h=800&q=70"
            ],
            "description": "Woven from sandwashed mulberry silk, this blouse features a fluid silhouette, mother-of-pearl buttons, and a subtle classic collar.",
            "details": [
                "100% Sandwashed Mulberry Silk",
                "Mother-of-pearl button closure",
                "Tailored cuff details",
                "Hand wash cold",
                "Made in Italy"
            ],
            "sizes": ["XS", "S", "M", "L"],
            "colors": ["Chalk", "Sage", "Ink"],
            "reviews": [
                {"author": "Claire M.", "rating": 5, "comment": "It feels like water on the skin. The sandwashed finish is so soft.", "date": "2026-07-01"}
            ]
        },
        {
            "name": "Generalist Leather Tote",
            "slug": "generalist-leather-tote",
            "category": "Fashion",
            "price": 320.0,
            "sale_price": 280.0,  # Discount
            "stock": 5,
            "rating": 4.7,
            "reviews_count": 19,
            "image_urls": [
                "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&h=800&q=70"
            ],
            "description": "A heavy-duty tote bag crafted from full-grain vegetable-tanned leather. Unlined raw interior with an attached inner zip pocket.",
            "details": [
                "100% Full-grain Vegetable Tanned Leather",
                "Unlined raw leather interior",
                "Solid brass rivets",
                "Hand-burnished edges",
                "Made in USA"
            ],
            "sizes": ["One Size"],
            "colors": ["Cognac", "Black", "Natural Tan"],
            "reviews": [
                {"author": "Arthur L.", "rating": 5, "comment": "The leather smells amazing and is already developing a beautiful patina.", "date": "2026-07-05"}
            ]
        },
        {
            "name": "Asymmetric Linen Trousers",
            "slug": "asymmetric-linen-trousers",
            "category": "Fashion",
            "price": 155.0,
            "sale_price": None,
            "stock": 7,
            "rating": 4.4,
            "reviews_count": 14,
            "image_urls": [
                "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80"
            ],
            "description": "A wide-leg trouser cut from a crisp linen-wool blend. Finished with an asymmetric wrap-over waistband and structured double pleats.",
            "details": [
                "60% Belgian Linen, 40% Virgin Wool",
                "Wide-leg pleat cut",
                "Asymmetric button-over waist",
                "Side slip pockets & rear welt pocket",
                "Dry clean only"
            ],
            "sizes": ["XS", "S", "M", "L"],
            "colors": ["Flax", "Ink"],
            "reviews": [
                {"author": "Iris V.", "rating": 4, "comment": "Beautiful structure for linen trousers. The wool content helps them keep their shape.", "date": "2026-07-09"}
            ]
        },
        {
            "name": "Suede Chelsea Boots",
            "slug": "suede-chelsea-boots",
            "category": "Fashion",
            "price": 260.0,
            "sale_price": 220.0,  # Discount
            "stock": 3,  # Low stock state
            "rating": 4.6,
            "reviews_count": 15,
            "image_urls": [
                "https://images.unsplash.com/photo-1520639888713-7851133b1ed0?auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1520639888713-7851133b1ed0?auto=format&fit=crop&w=800&h=800&q=70"
            ],
            "description": "Handcrafted Chelsea boots in Italian calfskin suede. Finished with elasticated side panels and a durable stacked leather sole.",
            "details": [
                "100% Italian Suede leather",
                "Soft calfskin lining",
                "Blake-stitched construction",
                "Hand-painted edges",
                "Made in Spain"
            ],
            "sizes": ["40", "41", "42", "43", "44"],
            "colors": ["Tobacco Suede", "Black Suede"],
            "reviews": [
                {"author": "Luca S.", "rating": 4, "comment": "Extremely comfortable right out of the box. True to size.", "date": "2026-06-18"}
            ]
        },
        {
            "name": "Merino Wool Beanie",
            "slug": "merino-wool-beanie",
            "category": "Fashion",
            "price": 65.0,
            "sale_price": None,
            "stock": 20,
            "rating": 4.8,
            "reviews_count": 45,
            "image_urls": [
                "https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?auto=format&fit=crop&w=800&h=800&q=70"
            ],
            "description": "A heavy-rib knit beanie spun from ultra-soft extrafine Merino wool. Features a double-fold cuff for warmth and structural volume.",
            "details": [
                "100% Extrafine Merino Wool",
                "Heavy 5-gauge rib stitch",
                "Comfortable non-itch texture",
                "Hand wash only",
                "Knitted in Scotland"
            ],
            "sizes": ["One Size"],
            "colors": ["Heather Gray", "Oatmeal", "Ink Black"],
            "reviews": [
                {"author": "Nils T.", "rating": 5, "comment": "Warm, thick, and not itchy at all. The fit is perfect.", "date": "2026-07-11"}
            ]
        },
        {
            "name": "Cashmere Crewneck Sweater",
            "slug": "cashmere-crewneck-sweater",
            "category": "Fashion",
            "price": 210.0,
            "sale_price": 175.0,  # Discount
            "stock": 8,
            "rating": 4.6,
            "reviews_count": 23,
            "image_urls": [
                "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=800&h=800&q=70"
            ],
            "description": "A classic crewneck sweater spun from 100% Grade-A Mongolian cashmere. Exceptionally soft, lightweight yet insulating, with ribbed cuffs and hem.",
            "details": [
                "100% Mongolian Cashmere",
                "2-ply tightly twisted yarn",
                "Pill-resistant finish",
                "Dry clean or hand wash",
                "Responsibly sourced wool"
            ],
            "sizes": ["S", "M", "L", "XL"],
            "colors": ["Sand", "Charcoal", "Sage"],
            "reviews": [
                {"author": "Peter D.", "rating": 4, "comment": "Unbelievably soft. Fits true to size and isn't too thin.", "date": "2026-07-06"}
            ]
        },
        {
            "name": "Tailored Linen Blazer",
            "slug": "tailored-linen-blazer",
            "category": "Fashion",
            "price": 245.0,
            "sale_price": None,
            "stock": 0,  # Out of stock state
            "rating": 4.5,
            "reviews_count": 8,
            "image_urls": [
                "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&h=800&q=70"
            ],
            "description": "A lightweight tailored blazer cut from pure Belgian linen. Features structured shoulders, patch pockets, and a clean double-breasted closure.",
            "details": [
                "100% Belgian Linen",
                "Double-breasted front",
                "Partial inner lining for breathability",
                "Dry clean only",
                "Made in Portugal"
            ],
            "sizes": ["S", "M", "L"],
            "colors": ["Sand", "Flax White"],
            "reviews": [
                {"author": "Jessica K.", "rating": 5, "comment": "The perfect summer blazer. Keeps its shape while keeping you cool.", "date": "2026-07-02"}
            ]
        },
        {
            "name": "Classic Leather Derby Shoes",
            "slug": "classic-leather-derby-shoes",
            "category": "Fashion",
            "price": 195.0,
            "sale_price": None,
            "stock": 10,
            "rating": 4.7,
            "reviews_count": 12,
            "image_urls": [
                "https://images.unsplash.com/photo-1531310197839-ccf54634509e?auto=format&fit=crop&w=800&q=80"
            ],
            "description": "Timeless Derby shoes hand-welted from smooth, full-grain box calf leather. Features a durable Vibram rubber outsole for comfort.",
            "details": [
                "100% Box Calf Leather",
                "Blake-stitched construction",
                "Leather footbed with arch support",
                "Water-resistant finish",
                "Handcrafted in Italy"
            ],
            "sizes": ["41", "42", "43", "44"],
            "colors": ["Polished Black", "Tan Brown"],
            "reviews": [
                {"author": "Robert T.", "rating": 5, "comment": "Beautiful leather quality and finish. Breaking in took only a few days.", "date": "2026-06-25"}
            ]
        },
        {
            "name": "Organic Cotton Rib Tee",
            "slug": "organic-cotton-rib-tee",
            "category": "Fashion",
            "price": 45.0,
            "sale_price": None,
            "stock": 35,
            "rating": 4.3,
            "reviews_count": 52,
            "image_urls": [
                "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=800&q=80"
            ],
            "description": "A form-fitting rib-knit t-shirt woven from soft, long-staple organic cotton. Durable crew neckline and double-needle stitched hems.",
            "details": [
                "100% GOTS-certified Organic Cotton",
                "Breathable 2x2 rib knit",
                "Pre-shrunk fabric",
                "Machine wash warm",
                "Made in Peru"
            ],
            "sizes": ["XS", "S", "M", "L", "XL"],
            "colors": ["Chalk White", "Ink Black", "Heather Sage"],
            "reviews": [
                {"author": "Emily C.", "rating": 4, "comment": "A solid basic, fits snug. Might want to size up if you prefer a loose fit.", "date": "2026-07-15"}
            ]
        },
        {
            "name": "Alpaca Cable Cardigan",
            "slug": "alpaca-cable-cardigan",
            "category": "Fashion",
            "price": 280.0,
            "sale_price": 240.0,  # Discount
            "stock": 4,  # Low stock state
            "rating": 4.9,
            "reviews_count": 31,
            "image_urls": [
                "https://images.unsplash.com/photo-1608063615781-e5ef7bf04111?auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1608063615781-e5ef7bf04111?auto=format&fit=crop&w=800&h=800&q=70"
            ],
            "description": "A thick, cozy cardigan knitted from chunky Royal Alpaca blend wool. Finished with structured cable patterns and natural tagua nut buttons.",
            "details": [
                "70% Royal Alpaca, 30% Merino Wool",
                "Genuine tagua nut buttons",
                "Heavy-weight insulation",
                "Hand wash cold and lay flat",
                "Sourced and knit in Peru"
            ],
            "sizes": ["XS", "S", "M", "L"],
            "colors": ["Charcoal", "Oatmeal Milk"],
            "reviews": [
                {"author": "Sophie D.", "rating": 5, "comment": "Like wearing a warm cloud. Absolute favorite winter knit.", "date": "2026-07-04"}
            ]
        },
        {
            "name": "Minimalist Trench Coat",
            "slug": "minimalist-trench-coat",
            "category": "Fashion",
            "price": 340.0,
            "sale_price": None,
            "stock": 6,
            "rating": 4.6,
            "reviews_count": 18,
            "image_urls": [
                "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80"
            ],
            "description": "A modern rain-resistant trench coat constructed from tightly woven organic cotton gabardine. Uncluttered design featuring clean, hidden snaps.",
            "details": [
                "100% Water-repellent Cotton Gabardine",
                "Concealed snap front closure",
                "Storm flap back detailing",
                "Adjustable wrist cuffs",
                "Made in France"
            ],
            "sizes": ["S", "M", "L"],
            "colors": ["Tan Khaki", "Classic Navy"],
            "reviews": [
                {"author": "Marc A.", "rating": 4, "comment": "Very smart coat. Keeps rain out, looks extremely sleek.", "date": "2026-06-30"}
            ]
        },

        # =====================================================================
        # HOME DECOR (12 items)
        # =====================================================================
        {
            "name": "Travertine Incense Block",
            "slug": "travertine-incense-block",
            "category": "Home Decor",
            "price": 75.0,
            "sale_price": None,
            "stock": 4,
            "rating": 4.9,
            "reviews_count": 38,
            "image_urls": [
                "https://images.unsplash.com/photo-1602872030219-aa13470fac57?auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1602872030219-aa13470fac57?auto=format&fit=crop&w=800&h=800&q=70"
            ],
            "description": "Carved from solid Italian travertine stone, this block serves as both a sculptural object and an incense holder. Naturally textured and unique.",
            "details": [
                "Solid honed Italian Travertine",
                "Natural cavities and color variations",
                "Pre-drilled incense well",
                "Wipe clean with soft damp cloth",
                "Origin: Tuscany"
            ],
            "sizes": ["One Size"],
            "colors": ["Classic Cream", "Silver Travertine"],
            "reviews": [
                {"author": "Julian K.", "rating": 5, "comment": "Stunning weight and texture. Each piece is unique.", "date": "2026-06-30"},
                {"author": "Sophie A.", "rating": 5, "comment": "Looks like a small architectural relic on my shelf.", "date": "2026-06-15"}
            ]
        },
        {
            "name": "Raw Ceramic Serving Set",
            "slug": "raw-ceramic-serving-set",
            "category": "Home Decor",
            "price": 95.0,
            "sale_price": None,
            "stock": 8,
            "rating": 4.8,
            "reviews_count": 31,
            "image_urls": [
                "https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=800&h=800&q=70"
            ],
            "description": "Set of three nesting bowls thrown on the wheel. Features a raw unglazed exterior showing natural iron speckling, and a milky satin interior glaze.",
            "details": [
                "Speckled Stoneware Clay",
                "Satin white glazed interior",
                "Dishwasher and microwave safe",
                "Nesting design for easy storage",
                "Handmade in Japan"
            ],
            "sizes": ["Set of 3"],
            "colors": ["Unglazed Raw Speckle"],
            "reviews": [
                {"author": "Naomi T.", "rating": 5, "comment": "I love the organic shapes. You can see the finger ridges from the potter's wheel.", "date": "2026-06-25"}
            ]
        },
        {
            "name": "Stoneware Oil Diffuser",
            "slug": "stoneware-oil-diffuser",
            "category": "Home Decor",
            "price": 110.0,
            "sale_price": 90.0,  # Discount
            "stock": 6,
            "rating": 4.7,
            "reviews_count": 22,
            "image_urls": [
                "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=800&h=800&q=70"
            ],
            "description": "A sculptural mist diffuser crafted from porcelain stoneware. Quietly humidifies and scent-infuses your space with pure essential oils.",
            "details": [
                "High-frequency ultrasonic technology",
                "Matte ceramic cover",
                "Run time: 4-hour continuous, 8-hour intermittent",
                "Automatic safety shut-off",
                "BPA-free water reservoir"
            ],
            "sizes": ["One Size"],
            "colors": ["Stone White", "Terracotta"],
            "reviews": [
                {"author": "Elena P.", "rating": 5, "comment": "It looks like a piece of art on my nightstand, and the mist is so gentle.", "date": "2026-07-03"}
            ]
        },
        {
            "name": "Alabaster Table Lamp",
            "slug": "alabaster-table-lamp",
            "category": "Home Decor",
            "price": 310.0,
            "sale_price": None,
            "stock": 2,  # Low stock state
            "rating": 4.8,
            "reviews_count": 11,
            "image_urls": [
                "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&h=800&q=70"
            ],
            "description": "Carved from a single block of translucent Spanish alabaster, this cylinder table lamp casts a warm, soft, natural glow showcasing organic stone veins.",
            "details": [
                "Solid Spanish Alabaster",
                "Hand-turned brass hardware",
                "Dimmable cord switch",
                "Uses E12 LED bulb (included)",
                "Weight: 4.8 lbs"
            ],
            "sizes": ["Small", "Large"],
            "colors": ["Natural White"],
            "reviews": [
                {"author": "Chloe H.", "rating": 5, "comment": "The stone patterns are gorgeous when lit. It feels like a sculptural artifact.", "date": "2026-06-29"}
            ]
        },
        {
            "name": "Honed Marble Bookends",
            "slug": "honed-marble-bookends",
            "category": "Home Decor",
            "price": 125.0,
            "sale_price": None,
            "stock": 8,
            "rating": 4.6,
            "reviews_count": 9,
            "image_urls": [
                "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80"
            ],
            "description": "A pair of sculptural bookends crafted from honed Nero Marquina marble. Heavy right angles featuring highly contrasted natural white veins.",
            "details": [
                "100% Solid Nero Marquina Marble",
                "Nonslip rubber padding on bottom",
                "Set of two matching blocks",
                "Weight: 6.2 lbs per pair",
                "Origin: Northern Spain"
            ],
            "sizes": ["One Size"],
            "colors": ["Black Marquina"],
            "reviews": [
                {"author": "Daniel V.", "rating": 4, "comment": "Heavy enough to hold up thick art books. Beautiful patterns.", "date": "2026-06-18"}
            ]
        },
        {
            "name": "Speckled Stoneware Vase",
            "slug": "speckled-stoneware-vase",
            "category": "Home Decor",
            "price": 80.0,
            "sale_price": None,
            "stock": 14,
            "rating": 4.5,
            "reviews_count": 17,
            "image_urls": [
                "https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?auto=format&fit=crop&w=800&q=80"
            ],
            "description": "An organic-form stoneware vase with a heavily textured sand-speckled clay finish. Ideal for dry grass displays or wild botanicals.",
            "details": [
                "Locally sourced iron-rich clay",
                "Watertight glazed interior",
                "Unglazed matte raw exterior",
                "Handcrafted in Oregon",
                "Wipe clean with dry cloth"
            ],
            "sizes": ["Small", "Medium"],
            "colors": ["Oatmeal Speckle"],
            "reviews": [
                {"author": "Nora G.", "rating": 5, "comment": "Subdued and rustic. It looks amazing with some dried eucalyptus branches.", "date": "2026-07-02"}
            ]
        },
        {
            "name": "Organic Linen Throw Blanket",
            "slug": "organic-linen-throw-blanket",
            "category": "Home Decor",
            "price": 140.0,
            "sale_price": 115.0,  # Discount
            "stock": 10,
            "rating": 4.9,
            "reviews_count": 28,
            "image_urls": [
                "https://images.unsplash.com/photo-1543294001-f7cbfe92237e?auto=format&fit=crop&w=800&q=80"
            ],
            "description": "A heavy-weight linen throw blanket woven from premium French flax. Garment-dyed for a textured, relaxed, lived-in feel.",
            "details": [
                "100% Organic French Flax Linen",
                "Earthy natural dye finish",
                "Pre-washed for extra softness",
                "Machine wash gentle cycle",
                "Made in Belgium"
            ],
            "sizes": ["50\" x 70\""],
            "colors": ["Olive Silt", "Flax Beige", "Charcoal Gray"],
            "reviews": [
                {"author": "Sarah H.", "rating": 5, "comment": "Perfect year-round weight. Linen is so breathable.", "date": "2026-07-10"}
            ]
        },
        {
            "name": "Hand-Knotted Jute Rug",
            "slug": "hand-knotted-jute-rug",
            "category": "Home Decor",
            "price": 280.0,
            "sale_price": None,
            "stock": 3,  # Low stock state
            "rating": 4.4,
            "reviews_count": 14,
            "image_urls": [
                "https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=800&q=80"
            ],
            "description": "A rustic floor cover thick-knotted by hand from natural biodegradable jute fibers. Provides rich organic texture to any living space.",
            "details": [
                "100% Sustainably sourced Jute",
                "Hand-braided and stitched loops",
                "Thickness: approximately 0.5 inches",
                "Shaking or vacuuming recommended",
                "Hand-knotted in India"
            ],
            "sizes": ["3'x5'", "5'x8'"],
            "colors": ["Natural Tan", "Charcoal Weave"],
            "reviews": [
                {"author": "Mark S.", "rating": 4, "comment": "Thick and highly textured. Natural fibers do shed a bit initially.", "date": "2026-06-28"}
            ]
        },
        {
            "name": "Solid Oak Low Stool",
            "slug": "solid-oak-low-stool",
            "category": "Home Decor",
            "price": 185.0,
            "sale_price": None,
            "stock": 0,  # Out of stock state
            "rating": 4.7,
            "reviews_count": 6,
            "image_urls": [
                "https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=800&q=80"
            ],
            "description": "A multi-functional low stool machined from solid white oak and hand-finished with natural oils. Sturdy mortise and tenon joinery.",
            "details": [
                "Solid European White Oak",
                "No hardware, full wood joinery",
                "Finished with VOC-free oil",
                "Weight: 8.5 lbs",
                "Hand-built in Denmark"
            ],
            "sizes": ["12\" Height"],
            "colors": ["Natural Oak", "Fumed Dark Oak"],
            "reviews": [
                {"author": "Jesper B.", "rating": 5, "comment": "Craftsmanship is impeccable. Solid wood feel is premium.", "date": "2026-07-01"}
            ]
        },
        {
            "name": "Terracotta Herb Planter",
            "slug": "terracotta-herb-planter",
            "category": "Home Decor",
            "price": 45.0,
            "sale_price": None,
            "stock": 18,
            "rating": 4.6,
            "reviews_count": 21,
            "image_urls": [
                "https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=800&q=80"
            ],
            "description": "An unglazed clay terracotta pot thrown by hand. Features thick porous walls that regulate soil moisture naturally.",
            "details": [
                "100% Tuscan Terracotta Clay",
                "Drainage hole pre-drilled",
                "Includes matching catch saucer",
                "Made in Italy",
                "Develops beautiful patina over time"
            ],
            "sizes": ["6\" Diameter", "8\" Diameter"],
            "colors": ["Traditional Orange Silt"],
            "reviews": [
                {"author": "Leo H.", "rating": 4, "comment": "Plants thrive in terracotta. Very robust and heavy.", "date": "2026-07-13"}
            ]
        },
        {
            "name": "Brass Pillar Candle Holder",
            "slug": "brass-pillar-candle-holder",
            "category": "Home Decor",
            "price": 60.0,
            "sale_price": 48.0,  # Discount
            "stock": 15,
            "rating": 4.8,
            "reviews_count": 10,
            "image_urls": [
                "https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=800&q=80"
            ],
            "description": "A heavy solid brass candle holder. Designed to fit standard pillar candles and catch dripping wax in its deep dish base.",
            "details": [
                "100% Solid Cast Brass",
                "Raw unlacquered finish (will patina)",
                "Accommodates up to 3\" pillar candles",
                "Weight: 1.4 lbs",
                "Made in Japan"
            ],
            "sizes": ["Short", "Tall"],
            "colors": ["Brushed Brass"],
            "reviews": [
                {"author": "Yuki M.", "rating": 5, "comment": "Beautiful golden glow when lit. It feels very heavy and authentic.", "date": "2026-06-20"}
            ]
        },
        {
            "name": "Abstract Woven Tapestry",
            "slug": "abstract-woven-tapestry",
            "category": "Home Decor",
            "price": 220.0,
            "sale_price": None,
            "stock": 5,
            "rating": 4.7,
            "reviews_count": 13,
            "image_urls": [
                "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80"
            ],
            "description": "An abstract, heavily textured wall hanging woven from organic cotton thread and natural wool yarn. Complemented by a solid oak mounting dowel.",
            "details": [
                "70% Cotton thread, 30% Wool yarn",
                "Solid White Oak dowel included",
                "Mounting string pre-attached",
                "Dimensions: 24\" x 36\"",
                "Handcrafted in Sweden"
            ],
            "sizes": ["Standard"],
            "colors": ["Earthy Terracotta Multi"],
            "reviews": [
                {"author": "Astrid S.", "rating": 5, "comment": "Brings warmth and dampens acoustics in my dining room. Lovely piece.", "date": "2026-07-07"}
            ]
        },

        # =====================================================================
        # BEAUTY (12 items)
        # =====================================================================
        {
            "name": "Chamber Candle No. 4",
            "slug": "chamber-candle-no-4",
            "category": "Beauty",
            "price": 60.0,
            "sale_price": None,
            "stock": 15,
            "rating": 4.5,
            "reviews_count": 52,
            "image_urls": [
                "https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=800&h=800&q=70"
            ],
            "description": "A hand-poured soy wax candle inside a textured matte ceramic vessel. Scent notes of damp soil, cedar wood, smoke, and wild vetiver.",
            "details": [
                "Matte stoneware ceramic vessel",
                "100% Natural Soy & Coconut wax",
                "Lead-free cotton wick",
                "Burn time: approximately 60 hours",
                "Hand-poured in small batches"
            ],
            "sizes": ["8 oz"],
            "colors": ["Matte Clay", "Charcoal Gray"],
            "reviews": [
                {"author": "Emma S.", "rating": 4, "comment": "Very earthy scent profile. The ceramic jar is beautiful enough to reuse.", "date": "2026-07-10"}
            ]
        },
        {
            "name": "Restorative Botanical Oil",
            "slug": "restorative-botanical-oil",
            "category": "Beauty",
            "price": 85.0,
            "sale_price": None,
            "stock": 14,
            "rating": 4.7,
            "reviews_count": 67,
            "image_urls": [
                "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=800&h=800&q=70"
            ],
            "description": "A cold-pressed botanical face oil formulated to hydrate, calm redness, and restore skin elasticity. Packed with active antioxidants and rosehip seed extract.",
            "details": [
                "100% Organic cold-pressed oils",
                "Rich in Vitamin A, C, and E",
                "Non-comedogenic formula",
                "Vegan and cruelty-free",
                "Made in small batches in France"
            ],
            "sizes": ["30 ml"],
            "colors": ["Clear Amber"],
            "reviews": [
                {"author": "Grace T.", "rating": 5, "comment": "My dry skin has never looked better. It absorbs beautifully overnight.", "date": "2026-07-08"}
            ]
        },
        {
            "name": "Hydrating Rosewater Mist",
            "slug": "hydrating-rosewater-mist",
            "category": "Beauty",
            "price": 38.0,
            "sale_price": None,
            "stock": 25,
            "rating": 4.8,
            "reviews_count": 41,
            "image_urls": [
                "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=800&q=80"
            ],
            "description": "A pure hydro-distilled Damask rosewater face mist to balance skin pH, refresh makeup, and hydrate skin throughout the day.",
            "details": [
                "100% Pure Damask Rosewater extract",
                "No synthetic fragrances or alcohols",
                "Apothecary glass bottle spray",
                "Distilled in Morocco",
                "For all skin types"
            ],
            "sizes": ["100 ml"],
            "colors": ["Glass Bottle Clear"],
            "reviews": [
                {"author": "Aurelia G.", "rating": 5, "comment": "Extremely refreshing and smells like a real rose garden.", "date": "2026-07-12"}
            ]
        },
        {
            "name": "French Green Clay Mask",
            "slug": "french-green-clay-mask",
            "category": "Beauty",
            "price": 42.0,
            "sale_price": 34.0,  # Discount
            "stock": 9,
            "rating": 4.6,
            "reviews_count": 30,
            "image_urls": [
                "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=800&q=80"
            ],
            "description": "A powdered green clay mask sourced from volcanic ash deposits in France. Naturally draws out oil, grime, and debris to refine pores.",
            "details": [
                "100% Sun-dried French Illite Clay",
                "No artificial preservatives",
                "Mix with water or apple cider vinegar",
                "Sufficient for ~15 mask sessions",
                "Made in France"
            ],
            "sizes": ["4 oz jar"],
            "colors": ["Green Earth Powder"],
            "reviews": [
                {"author": "Fiona L.", "rating": 4, "comment": "Leaves my skin feeling very tight and clean. Very pure.", "date": "2026-06-25"}
            ]
        },
        {
            "name": "Nourishing Shea Butter Cream",
            "slug": "nourishing-shea-butter-cream",
            "category": "Beauty",
            "price": 50.0,
            "sale_price": None,
            "stock": 2,  # Low stock state
            "rating": 4.7,
            "reviews_count": 18,
            "image_urls": [
                "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=800&q=80"
            ],
            "description": "A thick, deeply hydrating body cream whipped from organic shea butter, cold-pressed avocado oil, and natural chamomile flower water.",
            "details": [
                "75% Organic unrefined Shea Butter",
                "Chamomile and lavender scent extract",
                "Soothes dry, cracked, or sensitive skin",
                "Glass amber apothecary pot",
                "Cruelty-free formulation"
            ],
            "sizes": ["150 ml"],
            "colors": ["Cream White"],
            "reviews": [
                {"author": "Liam K.", "rating": 5, "comment": "Excellent for dry elbows and hands in winter. Not greasy.", "date": "2026-07-06"}
            ]
        },
        {
            "name": "Clarifying Herbal Serum",
            "slug": "clarifying-herbal-serum",
            "category": "Beauty",
            "price": 68.0,
            "sale_price": None,
            "stock": 11,
            "rating": 4.5,
            "reviews_count": 29,
            "image_urls": [
                "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=800&q=80"
            ],
            "description": "An active herbal face serum formulated with witch hazel, tea tree oil, and centella asiatica to soothe blemishes and clear skin tone.",
            "details": [
                "Witch hazel and Tea Tree base",
                "Vegan salicylic acid (2% active)",
                "Lightweight water-gel base",
                "Glass dropper bottle",
                "Made in Canada"
            ],
            "sizes": ["30 ml"],
            "colors": ["Glass Clear Green"],
            "reviews": [
                {"author": "Nadia M.", "rating": 4, "comment": "Cleared up my chin acne in a week. Very gentle on dry skin.", "date": "2026-07-03"}
            ]
        },
        {
            "name": "Velvet Lip Conditioner",
            "slug": "velvet-lip-conditioner",
            "category": "Beauty",
            "price": 24.0,
            "sale_price": None,
            "stock": 40,
            "rating": 4.8,
            "reviews_count": 85,
            "image_urls": [
                "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=800&q=80"
            ],
            "description": "A smooth conditioning lip balm formulated with local beeswax, sweet almond oil, and high-purity peppermint essential oil.",
            "details": [
                "Locally sourced organic Beeswax",
                "Sweet Almond oil base",
                "Subtle tingling mint sensation",
                "Aluminum recycle-ready tube",
                "No mineral oils or petroleum"
            ],
            "sizes": ["15 ml"],
            "colors": ["Matte Aluminum Silver"],
            "reviews": [
                {"author": "Maya P.", "rating": 5, "comment": "Best lip balm ever. Smells fresh and leaves lips so soft.", "date": "2026-07-14"}
            ]
        },
        {
            "name": "Calming Lavender Bath Soak",
            "slug": "calming-lavender-bath-soak",
            "category": "Beauty",
            "price": 36.0,
            "sale_price": 30.0,  # Discount
            "stock": 0,  # Out of stock state
            "rating": 4.9,
            "reviews_count": 15,
            "image_urls": [
                "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=800&q=80"
            ],
            "description": "Relaxing bath salts blending mineral-rich French grey sea salt, pink Himalayan salt, and pure French lavender buds.",
            "details": [
                "French Grey Sea salt, Himalayan pink salt",
                "Infused with organic French Lavender oil",
                "Includes cotton filter bag for buds",
                "Paper recycle pouch",
                "Pack size: approx 5 baths"
            ],
            "sizes": ["16 oz pack"],
            "colors": ["Natural Salt Pink/Purple"],
            "reviews": [
                {"author": "Aria V.", "rating": 5, "comment": "Very relaxing soak. Smells heavenly and softens skin.", "date": "2026-07-09"}
            ]
        },
        {
            "name": "Botanical Body Wash",
            "slug": "botanical-body-wash",
            "category": "Beauty",
            "price": 32.0,
            "sale_price": None,
            "stock": 18,
            "rating": 4.5,
            "reviews_count": 22,
            "image_urls": [
                "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=800&q=80"
            ],
            "description": "A gentle, low-foaming herbal body wash scented with organic eucalyptus, Siberian fir needle, and fresh wild thyme extract.",
            "details": [
                "Coconut-derived cleaning agents",
                "Eucalyptus and fir needle oil blend",
                "Biodegradable formulation",
                "Recycled plastic amber bottle",
                "Made in USA"
            ],
            "sizes": ["250 ml"],
            "colors": ["Amber Forest Bottle"],
            "reviews": [
                {"author": "Ethan R.", "rating": 4, "comment": "Smells like a walk in a damp pine forest. Very refreshing.", "date": "2026-07-10"}
            ]
        },
        {
            "name": "Sea Minerals Exfoliating Scrub",
            "slug": "sea-minerals-exfoliating-scrub",
            "category": "Beauty",
            "price": 46.0,
            "sale_price": None,
            "stock": 13,
            "rating": 4.7,
            "reviews_count": 19,
            "image_urls": [
                "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=800&q=80"
            ],
            "description": "An exfoliating face and body scrub utilizing fine Atlantic sea salt and crushed kelp powder to scrub away dead skin layers.",
            "details": [
                "Fine Atlantic Sea Salt grain",
                "Atlantic Sea Kelp powder extract",
                "Sandalwood oil skin conditioning",
                "Matte glass pot",
                "Made in Maine"
            ],
            "sizes": ["200 ml jar"],
            "colors": ["Grey Kelp Pot"],
            "reviews": [
                {"author": "Isla G.", "rating": 5, "comment": "Polishes skin without drying it. The scent is very earthy.", "date": "2026-07-02"}
            ]
        },
        {
            "name": "Jasmine Infused Hair Oil",
            "slug": "jasmine-infused-hair-oil",
            "category": "Beauty",
            "price": 58.0,
            "sale_price": None,
            "stock": 6,
            "rating": 4.8,
            "reviews_count": 34,
            "image_urls": [
                "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=800&q=80"
            ],
            "description": "A light hair oil blending argan and jojoba oils infused with jasmine petals to add deep shine, tame frizz, and leave a sweet floral scent.",
            "details": [
                "Cold-pressed Argan and Jojoba oils",
                "Moroccan Jasmine absolute extract",
                "Lightweight non-greasy formula",
                "Glass dropper bottle",
                "Sourced and bottled in USA"
            ],
            "sizes": ["50 ml"],
            "colors": ["Glass Clear Yellow"],
            "reviews": [
                {"author": "Nessa B.", "rating": 5, "comment": "Smells divine and transforms dry split ends. I use it daily.", "date": "2026-07-11"}
            ]
        },
        {
            "name": "Bergamot Solid Perfume",
            "slug": "bergamot-solid-perfume",
            "category": "Beauty",
            "price": 54.0,
            "sale_price": 45.0,  # Discount
            "stock": 8,
            "rating": 4.6,
            "reviews_count": 27,
            "image_urls": [
                "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=800&q=80"
            ],
            "description": "A concentrated solid perfume balm inside a brass pocket slider. Features natural notes of Italian bergamot, vetiver, and clean musk.",
            "details": [
                "Organic jojoba and beeswax base",
                "Pure essential oil fragrance profile",
                "Heavy machined brass case slider",
                "Refillable packaging",
                "Made in Tuscany"
            ],
            "sizes": ["10 g"],
            "colors": ["Raw Brass Slide"],
            "reviews": [
                {"author": "Luca D.", "rating": 5, "comment": "Understated and very masculine scent profile. The brass tin is heavy and beautiful.", "date": "2026-07-07"}
            ]
        },

        # =====================================================================
        # ELECTRONICS (12 items)
        # =====================================================================
        {
            "name": "Minimalist Chrono Watch",
            "slug": "minimalist-chrono-watch",
            "category": "Electronics",
            "price": 450.0,
            "sale_price": None,
            "stock": 1,  # Low stock state
            "rating": 4.7,
            "reviews_count": 9,
            "image_urls": [
                "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&h=800&q=70"
            ],
            "description": "A timeless wrist piece stripped of all visual noise. Sandblasted titanium case housing a high-precision Swiss quartz movement, fitted with an Italian calfskin strap.",
            "details": [
                "38mm Sandblasted Titanium Case",
                "Swiss Ronda Quartz Movement",
                "Scratch-resistant Sapphire Crystal",
                "Italian Calfskin strap with buckle",
                "Water resistant to 5 ATM"
            ],
            "sizes": ["38mm", "42mm"],
            "colors": ["Silver/Chalk", "Black/Ink"],
            "reviews": [
                {"author": "Victor G.", "rating": 5, "comment": "Incredibly light due to the titanium. Understated elegance.", "date": "2026-07-02"}
            ]
        },
        {
            "name": "Walnut Wireless Charger",
            "slug": "walnut-wireless-charger",
            "category": "Electronics",
            "price": 120.0,
            "sale_price": None,
            "stock": 10,
            "rating": 4.9,
            "reviews_count": 29,
            "image_urls": [
                "https://images.unsplash.com/photo-1622445262465-2481c457487f?auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1622445262465-2481c457487f?auto=format&fit=crop&w=800&h=800&q=70"
            ],
            "description": "A premium Qi wireless charging pad machined from solid American walnut wood and finished with hand-burnished oil. Complemented by a sandblasted aluminum base.",
            "details": [
                "Solid American Walnut top",
                "Aircraft-grade aluminum housing",
                "Supports up to 15W fast charging",
                "Braided nylon USB-C cable included",
                "Compatible with MagSafe devices"
            ],
            "sizes": ["Standard"],
            "colors": ["Dark Walnut", "Natural Oak"],
            "reviews": [
                {"author": "Jordan B.", "rating": 5, "comment": "It blends perfectly with my wooden desk. Charges my phone quickly.", "date": "2026-07-14"}
            ]
        },
        {
            "name": "Anodized Mechanical Keyboard",
            "slug": "anodized-mechanical-keyboard",
            "category": "Electronics",
            "price": 290.0,
            "sale_price": None,
            "stock": 4,
            "rating": 4.9,
            "reviews_count": 18,
            "image_urls": [
                "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?auto=format&fit=crop&w=800&h=800&q=70"
            ],
            "description": "A compact 75% mechanical keyboard designed for typists. Features an anodized aluminum case, hot-swappable switches, and sound-dampening silicone gaskets.",
            "details": [
                "CNC Anodized Aluminum case",
                "Hot-swappable PCB (5-pin)",
                "Linear silent switches factory-lubed",
                "Double-shot PBT keycaps in chalk white",
                "USB-C wired and Bluetooth connectivity"
            ],
            "sizes": ["75% Layout"],
            "colors": ["Space Gray", "Chalk White"],
            "reviews": [
                {"author": "Alex V.", "rating": 5, "comment": "The typing feel is incredibly solid and quiet. No pinging sound at all.", "date": "2026-07-15"}
            ]
        },
        {
            "name": "Studio Over-Ear Headphones",
            "slug": "studio-over-ear-headphones",
            "category": "Electronics",
            "price": 320.0,
            "sale_price": 260.0,  # Discount
            "stock": 5,
            "rating": 4.8,
            "reviews_count": 31,
            "image_urls": [
                "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&h=800&q=70"
            ],
            "description": "High-fidelity over-ear headphones featuring custom dynamic drivers and active hybrid noise cancellation. Memory foam ear cushions wrapped in soft lambskin.",
            "details": [
                "40mm custom dynamic drivers",
                "Hybrid Active Noise Cancellation (ANC)",
                "Bluetooth 5.2 with aptX HD support",
                "Up to 30 hours battery life (ANC on)",
                "Includes hard travel carrying case"
            ],
            "sizes": ["One Size"],
            "colors": ["Ink Black", "Chalk Silver"],
            "reviews": [
                {"author": "Nico W.", "rating": 5, "comment": "Superb soundstage and separation. The lambskin feels very premium.", "date": "2026-07-05"}
            ]
        },
        {
            "name": "Machined Brass Desk Light",
            "slug": "machined-brass-desk-light",
            "category": "Electronics",
            "price": 210.0,
            "sale_price": None,
            "stock": 3,  # Low stock state
            "rating": 4.7,
            "reviews_count": 12,
            "image_urls": [
                "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80"
            ],
            "description": "A heavy desk lamp machined from solid unlacquered brass. Features a rotating directional shade and a dimmer switch.",
            "details": [
                "100% Solid Machined Brass",
                "360-degree rotating directional shade",
                "Rotary dimmer switch on solid base",
                "Braided cloth electrical cable",
                "Compatible with G9 LED bulbs"
            ],
            "sizes": ["15\" Height"],
            "colors": ["Raw Gold Brass"],
            "reviews": [
                {"author": "Aidan P.", "rating": 5, "comment": "Beautiful warm color and weight. Fits perfectly on my desk setup.", "date": "2026-07-06"}
            ]
        },
        {
            "name": "Solid Oak Laptop Stand",
            "slug": "solid-oak-laptop-stand",
            "category": "Electronics",
            "price": 90.0,
            "sale_price": None,
            "stock": 15,
            "rating": 4.6,
            "reviews_count": 22,
            "image_urls": [
                "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80"
            ],
            "description": "An ergonomic laptop riser crafted from a single block of laminated white oak. Elevates the screen to eye-level and frees desk space.",
            "details": [
                "Solid European White Oak",
                "Hand-finished with protective organic oils",
                "Integrated wool felt rest pads",
                "Improves laptop airflow and cooling",
                "Origin: Poland"
            ],
            "sizes": ["Universal fits 13\"-16\""],
            "colors": ["Natural Oak Wood"],
            "reviews": [
                {"author": "Jan K.", "rating": 4, "comment": "Clears up a lot of room below. The wood matches my desktop.", "date": "2026-07-10"}
            ]
        },
        {
            "name": "USB-C Braided Cable Kit",
            "slug": "usb-c-braided-cable-kit",
            "category": "Electronics",
            "price": 55.0,
            "sale_price": 45.0,  # Discount
            "stock": 50,
            "rating": 4.8,
            "reviews_count": 41,
            "image_urls": [
                "https://images.unsplash.com/photo-1622445262465-2481c457487f?auto=format&fit=crop&w=800&q=80"
            ],
            "description": "Set of three heavy-duty USB-C cables braided in durable ballistic nylon sleeve. Solid anodized aluminum connectors with leather organizers.",
            "details": [
                "Braided ballistic nylon sleeve",
                "Anodized aluminum connector shells",
                "Supports USB-PD fast charging up to 100W",
                "Includes genuine leather cable snaps",
                "Kit length: 3ft, 6ft, and 10ft"
            ],
            "sizes": ["Set of 3"],
            "colors": ["Charcoal/Ink", "Oatmeal/Bronze"],
            "reviews": [
                {"author": "Ray F.", "rating": 5, "comment": "Thick and stiff, doesn't tangle. The leather snaps are handy.", "date": "2026-07-13"}
            ]
        },
        {
            "name": "Premium Leather Case",
            "slug": "premium-leather-case",
            "category": "Electronics",
            "price": 65.0,
            "sale_price": None,
            "stock": 0,  # Out of stock state
            "rating": 4.5,
            "reviews_count": 18,
            "image_urls": [
                "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80"
            ],
            "description": "A protective smartphone cover wrapped in full-grain Horween leather. Inner lining of micro-fiber flannel to prevent scratch marks.",
            "details": [
                "Wrapped in genuine Horween Leather",
                "Inner soft microfiber lining",
                "Machined metal side buttons",
                "Built-in MagSafe magnet array",
                "Made in USA"
            ],
            "sizes": ["Fits iPhone 15 Pro", "Fits iPhone 15 Pro Max"],
            "colors": ["Rustic Brown", "Classic Black"],
            "reviews": [
                {"author": "Cole W.", "rating": 4, "comment": "Scratches easily, but that adds to the leather patina. Very snug fit.", "date": "2026-07-08"}
            ]
        },
        {
            "name": "Aluminum Desktop Riser",
            "slug": "aluminum-desktop-riser",
            "category": "Electronics",
            "price": 140.0,
            "sale_price": None,
            "stock": 10,
            "rating": 4.7,
            "reviews_count": 15,
            "image_urls": [
                "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80"
            ],
            "description": "A heavy monitor stand CNC-machined from raw aircraft-grade aluminum. Elevates high-end monitors to improve desk posture.",
            "details": [
                "CNC milled Aircraft-grade Aluminum",
                "Sandblasted matte silver finish",
                "Accommodates screens up to 35 lbs",
                "Silicone pads protect desk top",
                "Under-shelf keyboard storage"
            ],
            "sizes": ["Standard"],
            "colors": ["Anodized Silver", "Space Gray"],
            "reviews": [
                {"author": "Markus N.", "rating": 5, "comment": "Matches my monitor base perfectly. Solid block of metal.", "date": "2026-07-02"}
            ]
        },
        {
            "name": "Noise-Isolating Earbuds",
            "slug": "noise-isolating-earbuds",
            "category": "Electronics",
            "price": 180.0,
            "sale_price": None,
            "stock": 12,
            "rating": 4.6,
            "reviews_count": 28,
            "image_urls": [
                "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80"
            ],
            "description": "Compact in-ear wireless buds featuring active environmental cancellation and custom-tuned armature drivers for pristine high frequency response.",
            "details": [
                "Dual balanced armature drivers",
                "IPX4 sweat and splash resistant",
                "Compact sandblasted charging case",
                "Includes three sizes of memory foam tips",
                "Battery: 6 hours buds, 18 hours case"
            ],
            "sizes": ["Standard"],
            "colors": ["Chalk White", "Ink Black"],
            "reviews": [
                {"author": "Daniel C.", "rating": 4, "comment": "The foam tips fit snug. Environmental block out is very good.", "date": "2026-07-14"}
            ]
        },
        {
            "name": "Walnut Bluetooth Speaker",
            "slug": "walnut-bluetooth-speaker",
            "category": "Electronics",
            "price": 230.0,
            "sale_price": 195.0,  # Discount
            "stock": 6,
            "rating": 4.9,
            "reviews_count": 35,
            "image_urls": [
                "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=800&h=800&q=70"
            ],
            "description": "A desktop wireless speaker housed inside a resonant solid American walnut cabinet. Delivers warm, organic room-filling audio.",
            "details": [
                "Solid American Walnut casing",
                "Dual 15W class-D amplifiers",
                "Bluetooth 5.0 and 3.5mm Aux input",
                "Built-in rechargeable Li-ion battery",
                "Up to 12 hours playtime per charge"
            ],
            "sizes": ["Standard"],
            "colors": ["Oiled Walnut Wood"],
            "reviews": [
                {"author": "Lucas V.", "rating": 5, "comment": "Astonishing sound depth for its size. The wood is gorgeous.", "date": "2026-07-11"}
            ]
        },
        {
            "name": "Mechanical Desk Clock",
            "slug": "mechanical-desk-clock",
            "category": "Electronics",
            "price": 160.0,
            "sale_price": None,
            "stock": 5,
            "rating": 4.8,
            "reviews_count": 14,
            "image_urls": [
                "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80"
            ],
            "description": "A wind-up mechanical clock set in a solid block of milled aluminum. Features exposed brass gears visible through a back glass plate.",
            "details": [
                "Exposed brass 8-day mechanical movement",
                "CNC-milled raw aluminum case shell",
                "Synthetic sapphire glass front face",
                "Manual key-wind on rear plate",
                "Weight: 2.1 lbs"
            ],
            "sizes": ["Standard"],
            "colors": ["Clear Milled Aluminum"],
            "reviews": [
                {"author": "Oliver G.", "rating": 5, "comment": "An absolute beauty. Watching the gears tick is mesmerizing.", "date": "2026-07-06"}
            ]
        }
    ]

    print("Seeding database with products...")
    seeded_count = 0
    for p_in in products_data:
        existing = db.query(Product).filter(Product.slug == p_in["slug"]).first()
        if not existing:
            new_p = Product(
                name=p_in["name"],
                slug=p_in["slug"],
                category=p_in["category"],
                price=p_in["price"],
                sale_price=p_in["sale_price"],
                stock=p_in["stock"],
                rating=p_in["rating"],
                reviews_count=p_in["reviews_count"],
                image_urls=p_in["image_urls"],
                description=p_in["description"],
                details=p_in["details"],
                sizes=p_in["sizes"],
                colors=p_in["colors"],
                reviews=p_in["reviews"]
            )
            db.add(new_p)
            seeded_count += 1
        else:
            # Update fields to ensure they match if the seed is run again (idempotency + refresh data)
            existing.name = p_in["name"]
            existing.category = p_in["category"]
            existing.price = p_in["price"]
            existing.sale_price = p_in["sale_price"]
            existing.stock = p_in["stock"]
            existing.rating = p_in["rating"]
            existing.reviews_count = p_in["reviews_count"]
            existing.image_urls = p_in["image_urls"]
            existing.description = p_in["description"]
            existing.details = p_in["details"]
            existing.sizes = p_in["sizes"]
            existing.colors = p_in["colors"]
            existing.reviews = p_in["reviews"]
    
    db.commit()
    print(f"Seeding completed. Inserted {seeded_count} new products. Total products in catalog: {db.query(Product).count()}")
    db.close()


if __name__ == "__main__":
    seed_db()

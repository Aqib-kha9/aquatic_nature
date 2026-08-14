export interface ProductItem {
  id: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  packSizes?: string[];
  features: string[];
  brand: "nariva" | "mahima" | "aquaxtract" | "bio-inputs" | "aquacare";
}

export const NARIVA_PRODUCTS: ProductItem[] = [
  {
    id: "ratlami-sev",
    name: "Ratlami Sev",
    category: "Namkeen",
    tagline: "Crispy & Traditional Taste",
    description: "Famous Ratlami sev crafted with pure spices, gram flour, and authentic recipe.",
    features: ["100% Natural Ingredients", "No Preservatives", "Hygienically Packed"],
    brand: "nariva"
  },
  {
    id: "long-sev",
    name: "Long Sev",
    category: "Namkeen",
    tagline: "Long, Crunchy & Delicious",
    description: "Long-cut flavorful sev infused with clove and black pepper notes.",
    features: ["Authentic Clove Flavor", "No Artificial Colors", "Desi Swad"],
    brand: "nariva"
  },
  {
    id: "makka-namkeen",
    name: "Makka Namkeen",
    category: "Namkeen",
    tagline: "Crunchy Corn Puffs Delight",
    description: "Golden corn flakes mixed with roasted spices for a light, crispy snack.",
    features: ["Light & Easy to Digest", "Low Oil Content", "Rural Women Made"],
    brand: "nariva"
  },
  {
    id: "mixture-namkeen",
    name: "Mixture Namkeen",
    category: "Namkeen",
    tagline: "Perfect Mix of Taste & Tradition",
    description: "Classic Indian savory blend of peanuts, sev, fried lentils, and aromatic spices.",
    features: ["Rich Variety Blend", "Crispy & Tangy", "Everyday Tea Snack"],
    brand: "nariva"
  },
  {
    id: "palak-namkeen",
    name: "Palak Namkeen",
    category: "Healthy Namkeen",
    tagline: "Healthy Spinach Crunch",
    description: "Nutritious spinach-infused crispies packed with natural iron and greens.",
    features: ["Real Spinach Extract", "Healthy Alternative", "Preservative Free"],
    brand: "nariva"
  },
  {
    id: "falari-namkeen",
    name: "Falari Namkeen",
    category: "Fasting Special",
    tagline: "Perfect for Fasting",
    description: "Prepared using rock salt (Sendha Namak), water chestnut flour, and potato crisps.",
    features: ["Suitable for Vrat / Fasting", "Made with Sendha Namak", "Pure Ingredients"],
    brand: "nariva"
  },
  {
    id: "madhrashi-namkeen",
    name: "Madhrashi Namkeen",
    category: "Spicy Namkeen",
    tagline: "Spicy & Chatpata Flavour",
    description: "South-inspired spicy mixture packed with curry leaves and mustard crunch.",
    features: ["Chatpata Spice Blend", "Crispy Rice Flakes", "Aromatic Spices"],
    brand: "nariva"
  },
  {
    id: "bhopali-special",
    name: "Bhopali Special",
    category: "Specialty",
    tagline: "Bhopal ka Apna Swad",
    description: "Special local recipe capturing the unique flavor profile of Bhopal's favorite tea snack.",
    features: ["Authentic Bhopal Recipe", "Rich Spices", "Local Heritage Taste"],
    brand: "nariva"
  },
  {
    id: "masala-sev",
    name: "Masala Sev",
    category: "Namkeen",
    tagline: "Masaledar & Tasty",
    description: "Medium-spiced crunchy sev coated with hand-ground Indian masalas.",
    features: ["Balanced Heat", "Crispy Texture", "100% Natural"],
    brand: "nariva"
  },
  {
    id: "lahsuni-sev",
    name: "Lahsuni Sev",
    category: "Garlic Special",
    tagline: "Garlic Flavour Ki Khushboo",
    description: "Aromatic garlic-infused sev delivering an irresistible burst of flavor.",
    features: ["Fresh Garlic Aroma", "Zesty Taste", "Hygienically Processed"],
    brand: "nariva"
  },
  {
    id: "methi-sev",
    name: "Methi Sev",
    category: "Herbal Namkeen",
    tagline: "Methi Ki Khaas Khushboo",
    description: "Healthy fenugreek-flavored sev combining digestives and traditional spices.",
    features: ["Real Fenugreek", "Aids Digestion", "Crispy & Savory"],
    brand: "nariva"
  },
  {
    id: "tikha-sev",
    name: "Tikha Sev",
    category: "Spicy Namkeen",
    tagline: "Teekha, Tasty & Irresistible",
    description: "Extra spicy red chili sev for lovers of bold, hot Indian snacks.",
    features: ["Fiery Red Chili", "Bold Flavor", "No Artificial Colors"],
    brand: "nariva"
  }
];

export const MAHIMA_PRODUCTS: ProductItem[] = [
  {
    id: "multigrain-atta",
    name: "Multigrain Atta",
    category: "Staples",
    tagline: "Nutritious & Healthy Whole Grains",
    description: "Blend of 7 whole grains including wheat, ragi, oats, chana, soybean, bajra, and jowar.",
    features: ["100% Whole Grains", "High Fiber & Protein", "Zero Chemicals"],
    brand: "mahima"
  },
  {
    id: "multigrain-daliya",
    name: "Multigrain Daliya",
    category: "Health Foods",
    tagline: "Healthy & Tasty Breakfast Porridge",
    description: "Broken multigrain mix packed with dietary fiber for energy and heart health.",
    features: ["Rich in Fiber", "Easy to Cook", "Natural Energy Boost"],
    brand: "mahima"
  },
  {
    id: "sugar-sild-atta",
    name: "Sugar Sild Atta",
    category: "Specialty Flour",
    tagline: "Rich in Nutrition & Low GI",
    description: "Special low-glycemic index flour blend formulated for diabetic care and weight management.",
    features: ["Low Glycemic Index", "Rich in Soluble Fiber", "Doctor Recommended Blend"],
    brand: "mahima"
  },
  {
    id: "bafla-atta",
    name: "Bafla Atta",
    category: "Traditional Flour",
    tagline: "Authentic MP Bafla Recipe",
    description: "Coarsely ground whole wheat flour ideal for traditional Bafla and Bati preparation.",
    features: ["Coarse Grain Texture", "Rich Aroma", "Traditional Recipe"],
    brand: "mahima"
  },
  {
    id: "methi-laddu",
    name: "Methi Laddu",
    category: "Wellness Sweets",
    tagline: "Health-Focused Traditional Laddu",
    description: "Handcrafted ayurvedic laddu made with fenugreek, jaggery, pure ghee, and dry fruits.",
    features: ["Joint Health Care", "Pure Desi Ghee", "Postpartum & Winter Care"],
    brand: "mahima"
  },
  {
    id: "sattu",
    name: "Sattu",
    category: "Protein Power",
    tagline: "Rich in Protein and Energy",
    description: "Traditional roasted Bengal gram flour for refreshing protein drinks and stuffing.",
    features: ["100% Natural Protein", "Cooling Summer Drink", "Zero Added Sugar"],
    brand: "mahima"
  },
  {
    id: "tea-masala",
    name: "Tea Masala",
    category: "Spices",
    tagline: "Rich Aroma & Perfect Taste",
    description: "Hand-blended cardamom, ginger, cinnamon, black pepper, and clove mix for chai.",
    features: ["100% Organic Spices", "Rich Immunity Boost", "Aromatic Aroma"],
    brand: "mahima"
  },
  {
    id: "khadde-mashle",
    name: "Khadde Mashle",
    category: "Whole Spices",
    tagline: "Whole Aromatic Spices",
    description: "Sun-dried whole spices sourced directly from local partner farmers.",
    features: ["Unadulterated Whole Spices", "High Essential Oils", "Farmers Direct Sourced"],
    brand: "mahima"
  },
  {
    id: "special-masala",
    name: "Special Masala",
    category: "Blended Spices",
    tagline: "Perfect Blend / Rich in Taste",
    description: "Versatile curry masala blend for traditional Indian vegetable and dal dishes.",
    features: ["No Preservatives", "Authentic Stone Ground", "Rich Flavor Profile"],
    brand: "mahima"
  }
];

export const AQUAXTRACT_PRODUCTS: ProductItem[] = [
  {
    id: "organic-liquid-fertilizer",
    name: "Organic Liquid Fertilizer",
    category: "Bio-Fertilizer",
    tagline: "Soil Health & Yield Enhancer",
    description: "Rich in macro and micro nutrients, restores beneficial soil microbes, and boosts root vitality.",
    packSizes: ["1 Ltr.", "5 Ltr.", "20 Ltr."],
    features: ["100% Bio-based", "Fast Nutrient Absorption", "Ecological Soil Repair"],
    brand: "aquaxtract"
  },
  {
    id: "fish-hydrolysate",
    name: "Fish Hydrolysate",
    category: "Plant Food",
    tagline: "Natural Amino Acids & Peptides",
    description: "Cold-processed enzymatic fish hydrolysate providing organic nitrogen and bioactive trace elements.",
    packSizes: ["250 ml", "1 Ltr.", "5 Ltr."],
    features: ["Rich in Bioactive Peptides", "Foliar Spray & Drip Friendly", "Improves Crop Resiliency"],
    brand: "aquaxtract"
  },
  {
    id: "fish-meal",
    name: "Fish Meal",
    category: "Animal & Aqua Feed",
    tagline: "High-Quality Protein Meal",
    description: "Processed protein meal ideal for aqua feed, poultry growth, and livestock nutrition.",
    packSizes: ["25 Kg", "50 Kg"],
    features: ["Minimum 60% Crude Protein", "Rich in Omega Fatty Acids", "Digestible Formula"],
    brand: "aquaxtract"
  },
  {
    id: "feather-meal",
    name: "Feather Meal",
    category: "Animal Feed",
    tagline: "High Protein Poultry Meal",
    description: "Hydrolyzed feather meal offering high protein density for animal and poultry feed formulation.",
    packSizes: ["25 Kg", "50 Kg"],
    features: ["Hydrolyzed Protein", "Slow Release Nitrogen", "Cost-Effective Feed Component"],
    brand: "aquaxtract"
  },
  {
    id: "bone-meal",
    name: "Bone Meal",
    category: "Organic Soil Fertilizer",
    tagline: "Natural Calcium & Phosphorus",
    description: "Organic steamed bone meal essential for root development, flowering, and fruit set.",
    packSizes: ["25 Kg", "50 Kg"],
    features: ["High Bio-available Calcium", "Slow Release Phosphorus", "Promotes Strong Roots"],
    brand: "aquaxtract"
  },
  {
    id: "eggshell-calcium-powder",
    name: "Eggshell Calcium Powder",
    category: "Mineral Enrichment",
    tagline: "Pure Natural Calcium Source",
    description: "Finely ground eggshell calcium for soil enrichment, poultry calcium supplement, and crop protection.",
    packSizes: ["25 Kg", "50 Kg"],
    features: ["Carbonate Calcium Boost", "Prevents Blossom End Rot", "100% Recycled Poultry Resource"],
    brand: "aquaxtract"
  },
  {
    id: "fish-oil",
    name: "Fish Oil",
    category: "Feed & Industrial",
    tagline: "Rich in Omega-3 Fatty Acids",
    description: "Pure crude fish oil extracted during waste processing, ideal for feed palatability and aquaculture.",
    packSizes: ["500 ml", "1 Ltr.", "5 Ltr."],
    features: ["High Omega-3 DHA/EPA", "Improves Feed Attractancy", "Pure Natural Oil"],
    brand: "aquaxtract"
  },
  {
    id: "bio-stimulant",
    name: "Bio-Stimulant",
    category: "Crop Growth Booster",
    tagline: "Stress Tolerance & Yield Booster",
    description: "Concentrated biological stimulant derived from marine extracts to protect crops against drought and temperature stress.",
    packSizes: ["250 g", "1 Kg", "5 Kg"],
    features: ["Drought Resistance", "Stimulates Chlorophyll", "Increases Fruit & Seed Mass"],
    brand: "aquaxtract"
  }
];

export const BIO_INPUTS_PRODUCTS: ProductItem[] = [
  {
    id: "organic-fertilizer-bio",
    name: "Organic Fertilizer",
    category: "Soil Health",
    tagline: "Rich in Organic Matter",
    description: "Enriches soil structure, promotes beneficial soil bacteria, and improves moisture retention.",
    features: ["100% Organic", "Enriches Soil Microflora", "Sustained Crop Growth"],
    brand: "bio-inputs"
  },
  {
    id: "sea-power",
    name: "Sea Power",
    category: "Plant Growth Promoter",
    tagline: "Seaweed Extract Growth Tonic",
    description: "Natural seaweed formulation promoting active root branching and shoot extension.",
    features: ["Pure Kelp/Seaweed Extract", "Boosts Flowering", "Reduces Flower Drop"],
    brand: "bio-inputs"
  },
  {
    id: "amino-grow",
    name: "Amino Grow",
    category: "Plant Growth Promoter",
    tagline: "Amino Acid Bio-Formulation",
    description: "Essential L-amino acids complex for rapid protein synthesis in growing crops.",
    features: ["Chelated Trace Minerals", "Stress Recovery", "Faster Growth Cycle"],
    brand: "bio-inputs"
  },
  {
    id: "grow-max",
    name: "Grow Max",
    category: "Plant Growth Promoter",
    tagline: "Yield & Quality Enhancer",
    description: "Comprehensive bio-tonic boosting vegetative development, foliage shine, and fruit sizing.",
    features: ["Enhanced Foliage Growth", "Superior Crop Quality", "Safe for All Crops"],
    brand: "bio-inputs"
  },
  {
    id: "organic-manure",
    name: "Organic Manure",
    category: "Soil Conditioner",
    tagline: "Composted Natural Manure",
    description: "Fully decomposed organic manure supplying humic substances and primary plant nutrients.",
    features: ["Restores Soil Carbon", "Improves Water Retention", "Weed Free"],
    brand: "bio-inputs"
  },
  {
    id: "vermicompost",
    name: "Vermicompost",
    category: "Bio-Fertilizer",
    tagline: "100% Natural Earthworm Compost",
    description: "Premium vermicompost loaded with enzymes, worm castings, and plant growth hormones.",
    features: ["Enriched Worm Castings", "Odorless & Non-toxic", "Improves Soil Aeration"],
    brand: "bio-inputs"
  },
  {
    id: "bramastra",
    name: "Bramastra",
    category: "Bio Protection",
    tagline: "Multi-Nutrient Bio-Formulation",
    description: "Herbal and biological pest repellent & plant immunity booster.",
    features: ["Natural Pest Repellent", "Zero Chemical Residue", "Enhances Immunity"],
    brand: "bio-inputs"
  },
  {
    id: "agnyashyra",
    name: "Agnyashyra",
    category: "Herbal Bio-Tonic",
    tagline: "Powerful Herbal Crop Defense",
    description: "Potent biological extract strengthening plant cell walls against fungal pathogens and sucking pests.",
    features: ["Herbal Plant Defense", "Better Flowering & Fruiting", "Safe for Beneficial Insects"],
    brand: "bio-inputs"
  },
  {
    id: "rng-growth",
    name: "RNG (Root & Nutrient Growth)",
    category: "Root Development",
    tagline: "Promotes Root & Soil Microbiology",
    description: "Mycorrhizal and rhizobacterial inoculant inducing deep root exploration and nutrient uptake.",
    features: ["Mycorrhizal Inoculant", "Fixes Soil Phosphorus", "Deep Root System"],
    brand: "bio-inputs"
  },
  {
    id: "plants-saplings",
    name: "Horticulture Plants & Nursery Saplings",
    category: "Nursery",
    tagline: "Healthy Nursery Plants & Saplings",
    description: "High-grade saplings for fruit orchards, agroforestry, and home gardens with high survival rates.",
    features: ["Disease-Free Grafted Plants", "High Survival Rate", "All Season Planting"],
    brand: "bio-inputs"
  }
];

export const AQUACARE_PRODUCTS: ProductItem[] = [
  {
    id: "aquarium-tanks",
    name: "Custom Aquarium Tanks & Hoods",
    category: "Aquarium Hardware",
    tagline: "Aesthetic & Durable Tanks",
    description: "Custom glass aquariums, rimless tanks, LED hoods, and cabinet stands.",
    features: ["High-Clarity Glass", "Leak-Proof Sealing", "Custom Sizes"],
    brand: "aquacare"
  },
  {
    id: "aquarium-filters-pumps",
    name: "Filters, Pumps & Aeration Systems",
    category: "Aquarium Hardware",
    tagline: "Crystal Clear Water Systems",
    description: "Canister filters, power filters, internal sponge filters, and silent air pumps.",
    features: ["Energy Efficient", "Quiet Operation", "Biological Filtration"],
    brand: "aquacare"
  },
  {
    id: "aquarium-medicines",
    name: "Fish Healthcare & Medicines",
    category: "Fish Healthcare",
    tagline: "Anti-Bacterial, Anti-Fungal & Stress Healers",
    description: "Formulated remedies for Ich, velvet, fin rot, swim bladder, water disinfectants, and pH regulators.",
    features: ["Fast Acting Formulas", "Safe for Fish & Plants", "Water Conditioners"],
    brand: "aquacare"
  },
  {
    id: "aquarium-feed-range",
    name: "High Protein Fish Feed & Specialty Pellets",
    category: "Fish Feed",
    tagline: "Nutritious Staple & Color Enhancers",
    description: "High-protein floating pellets, flakes, color enhancers, Cichlid food, Goldfish food, Betta & Turtle food.",
    features: ["High Protein Digestibility", "Color Enhancing Spirulina", "Non-Water Clouding"],
    brand: "aquacare"
  }
];

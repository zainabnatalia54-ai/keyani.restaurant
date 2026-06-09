export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  halfPrice?: number;
  image?: string;
  note?: string;
}

export interface MenuCategory {
  id: string;
  emoji: string;
  name: string;
  items: MenuItem[];
}

export const menuData: MenuCategory[] = [
  {
    id: "breakfast",
    emoji: "🥘",
    name: "Breakfast",
    items: [
      { id: "beef-nihari", name: "Beef Nihari", description: "Slow-braised beef shank in a deeply spiced gravy, best enjoyed with fresh naan", price: 720, halfPrice: 410 },
      { id: "beef-paye", name: "Beef Paye", description: "Slow-cooked trotters in a rich, aromatic bone broth — a Keyani morning tradition", price: 720, halfPrice: 410 },
      { id: "special-chany", name: "Special Chany", description: "Spiced chickpeas cooked in a tangy tomato masala — a Keyani specialty since 1985", price: 290, halfPrice: 170 },
      { id: "egg-omlet", name: "Egg Omlet", description: "Freshly made egg omelette, light and satisfying", price: 90 },
      { id: "egg-fry", name: "Egg Fry", description: "Simple, perfect fried egg — a classic morning staple", price: 70 },
      { id: "khalis-doodh-balai", name: "Khalis Doodh Balai", description: "Pure fresh cream from whole milk — rich, thick, and indulgent", price: 160 },
      { id: "special-tawa-paratha", name: "Special Tawa Paratha", description: "Flaky, buttered flatbread cooked fresh on the tawa — the perfect breakfast companion", price: 90 },
      { id: "roghni-nan", name: "Roghni Nan", description: "Soft, sesame-topped roghni bread baked fresh in the tandoor", price: 90 },
      { id: "kulcha-nan", name: "Kulcha Nan", description: "Soft and fluffy kulcha bread, freshly baked", price: 60 },
      { id: "puri-with-channay", name: "Puri with Channay", description: "Crispy golden puris served with spiced channay — weekends only", price: 70, note: "Weekends only" },
      { id: "halwa-plate", name: "Halwa 125g Plate", description: "Sweet semolina halwa, slow-cooked with ghee and cardamom — weekends only", price: 100, note: "Weekends only" },
    ],
  },
  {
    id: "ready-to-eat",
    emoji: "🍛",
    name: "Ready to Eat",
    items: [
      { id: "chicken-biryani", name: "Chicken Biryani", description: "Fragrant long-grain rice layered with spiced chicken and caramelised onions", price: 500 },
      { id: "kabli-pulao", name: "Kabli Pulao", description: "Afghan-style rice with slow-cooked mutton, sweet carrots, and raisins", price: 1100, halfPrice: 550 },
      { id: "chicken-pulao", name: "Chicken Pulao", description: "Delicate whole-spice rice cooked with tender chicken in a light aromatic broth", price: 450 },
      { id: "chicken-qorma", name: "Chicken Qorma", description: "Slow-cooked chicken in a rich yogurt and nut-based gravy with warming whole spices", price: 500 },
      { id: "allo-qeema", name: "Allo Qeema", description: "Minced beef cooked with tender potato cubes and freshly ground spices", price: 450 },
      { id: "dal-mash", name: "Dal Mash", description: "Creamy white lentils tempered with garlic, cumin and fresh coriander", price: 390 },
      { id: "dal-chana", name: "Dal Chana", description: "Split chickpea lentils simmered with turmeric and finished with a tarka of onion and chilli", price: 290 },
      { id: "kari-pakora", name: "Kari Pakora", description: "Golden pakoras floating in a tangy yogurt kari", price: 290, note: "Wednesdays only" },
      { id: "allo-matar-gajjar", name: "Allo Matar Gajjar", description: "Potato, peas and carrot cooked together in a light tomato-based masala", price: 290 },
      { id: "karela-dal-chana", name: "Karela Dal Chana", description: "Bitter gourd with split chickpeas — a bold, traditional dish with deep flavour", price: 290 },
      { id: "sabzi", name: "Sabzi", description: "Seasonal mixed vegetables cooked with fresh spices and herbs", price: 250 },
      { id: "daal-chawal", name: "Daal Chawal", description: "Classic lentils served over steamed white rice — comfort food done right", price: 310 },
      { id: "channa-chawal", name: "Channa Chawal", description: "Spiced whole chickpeas served with fluffy steamed rice", price: 310 },
    ],
  },
  {
    id: "karahis",
    emoji: "🍛",
    name: "Karahis",
    items: [
      { id: "keyani-special-chicken-makhni-karahi", name: "Keyani Special Chicken Makhni Karahi", description: "Our signature dish — chicken in a buttery, rich makhni masala, made to our original family recipe", price: 2390, halfPrice: 1240 },
      { id: "chicken-karahi", name: "Chicken Karahi", description: "Farm-fresh chicken cooked in our signature masala — served bubbling hot in the karahi", price: 1990, halfPrice: 1040 },
      { id: "chicken-white-karahi", name: "Chicken White Karahi", description: "A creamy, mild karahi cooked without tomatoes — yogurt-based with whole spices", price: 2290, halfPrice: 1190 },
      { id: "chicken-lahori-karahi", name: "Chicken Lahori Karahi", description: "Bold and spicy Lahori-style karahi with extra green chillies and fresh ginger", price: 2290, halfPrice: 1190 },
      { id: "chicken-malai-karahi", name: "Chicken Malai Karahi", description: "Tender chicken in a luxuriously creamy malai-based masala with a mild, rich flavour", price: 2290, halfPrice: 1190 },
      { id: "chicken-boneless-karahi", name: "Chicken Boneless Karahi", description: "All the flavour of our classic karahi — with boneless chicken pieces for easy eating", price: 2990, halfPrice: 1540 },
      { id: "chicken-boneless-white-karahi", name: "Chicken Boneless White Karahi", description: "Boneless chicken in a creamy white karahi — smooth, rich, and deeply satisfying", price: 3290, halfPrice: 1690 },
      { id: "keyani-special-mutton-turkish-karahi", name: "Keyani Special Mutton Turkish Karahi", description: "Our prized Turkish-style mutton karahi — slow-cooked with distinct spices and a rich, layered finish", price: 4090, halfPrice: 2090 },
      { id: "mutton-karahi", name: "Mutton Karahi", description: "Mutton slow-cooked in a charcoal-fired karahi with fresh tomatoes, green chillies, and ginger", price: 3690, halfPrice: 1890 },
      { id: "mutton-white-karahi", name: "Mutton White Karahi", description: "A creamy white karahi made with tender mutton — no tomatoes, just yogurt, cream, and whole spices", price: 3990, halfPrice: 2090 },
      { id: "mutton-makhni-karahi", name: "Mutton Makhni Karahi", description: "Tender mutton pieces in a buttery makhni masala — indulgent and deeply flavoured", price: 4090, halfPrice: 2140 },
      { id: "mutton-boneless-karahi", name: "Mutton Boneless Karahi", description: "Boneless mutton cooked in our classic karahi masala — all the richness, none of the bones", price: 4690, halfPrice: 2390 },
      { id: "mutton-boneless-white-karahi", name: "Mutton Boneless White Karahi", description: "Boneless mutton in a creamy white karahi — smooth, luxurious, and exceptionally tender", price: 4990, halfPrice: 2540 },
      { id: "beef-tikka-fry", name: "Beef Tikka Fry", description: "Marinated beef tikka pieces finished in a karahi with tomatoes and fresh spices", price: 2290, halfPrice: 1190 },
      { id: "beef-seekh-kabab-fry", name: "Beef Seekh Kabab Fry", description: "Juicy charcoal-grilled seekh kababs tossed in a karahi masala with onions and peppers", price: 2290, halfPrice: 1190 },
      { id: "chicken-boti-fry", name: "Chicken Boti Fry", description: "Tender chicken boti pieces cooked in a smoky, spiced karahi — bold and satisfying", price: 2990, halfPrice: 1540 },
      { id: "chicken-malai-boti-fry", name: "Chicken Malai Boti Fry", description: "Creamy malai-marinated chicken boti pieces finished in a rich, mild karahi", price: 3290, halfPrice: 1690 },
      { id: "chicken-reshmi-kebab-fry", name: "Chicken Reshmi Kebab Fry", description: "Silky reshmi kebabs pan-fried in a light spiced masala — soft, aromatic, and delicious", price: 2290, halfPrice: 1190 },
    ],
  },
  {
    id: "shinwari",
    emoji: "🍖",
    name: "Shinwari",
    items: [
      { id: "mutton-shinwari-karahi", name: "Mutton Shinwari Karahi", description: "Traditional Shinwari-style mutton karahi — cooked with minimal spices to let the meat speak for itself", price: 3690, halfPrice: 1890 },
      { id: "mutton-sulemani-karahi", name: "Mutton Sulemani Karahi", description: "Rich Sulemani-style mutton karahi with a distinctive flavour profile from the Frontier tradition", price: 3690, halfPrice: 1890 },
      { id: "dumba-karahi", name: "Dumba Karahi", description: "Fat-tail lamb cooked in its own fat with whole spices — an authentic Pakhtun delicacy", price: 3890, halfPrice: 1990 },
      { id: "chicken-shinwari-karahi", name: "Chicken Shinwari Karahi", description: "Frontier-style chicken karahi with clean, bold flavours and the signature Shinwari touch", price: 1990, halfPrice: 1040 },
      { id: "chicken-sulemani-karahi", name: "Chicken Sulemani Karahi", description: "Chicken cooked Sulemani-style — aromatic, rich, and deeply satisfying", price: 1990, halfPrice: 1040 },
      { id: "mutton-rosh", name: "Mutton Rosh (Plate)", description: "A classic Pakhtun dish — mutton slow-cooked in its own juices with salt and whole spices", price: 1090 },
      { id: "mutton-tikka", name: "Mutton Tikka (per kg)", description: "Marinated mutton pieces grilled over live charcoal — sold by the kilogram", price: 3690 },
    ],
  },
  {
    id: "bbq",
    emoji: "🔥",
    name: "B.B.Q",
    items: [
      { id: "bbq-chicken-chargha", name: "Chicken Chargha", description: "Whole chicken marinated overnight in spiced buttermilk and deep-fried to golden perfection", price: 1590, halfPrice: 840 },
      { id: "bbq-chicken-tikka-leg", name: "Chicken Tikka (Leg Piece)", description: "Juicy leg piece marinated in yogurt and spices, charcoal-grilled to perfection", price: 450 },
      { id: "bbq-chicken-tikka-chest", name: "Chicken Tikka (Chest Piece)", description: "Tender chest piece marinated in yogurt and spices, grilled over live charcoal", price: 460 },
      { id: "bbq-chicken-boti", name: "Chicken Boti", description: "Boneless chicken pieces marinated in bold spices and grilled over charcoal", price: 1040, halfPrice: 590 },
      { id: "bbq-chicken-reshmi-kebab", name: "Chicken Reshmi Kebab", description: "Silky, soft chicken kebabs with a creamy marinade — a crowd favourite at Keyani", price: 1040, halfPrice: 590 },
      { id: "bbq-beef-tikka", name: "Beef Tikka", description: "Tender beef pieces marinated in spiced yogurt and slow-grilled over live charcoal", price: 1040, halfPrice: 590 },
      { id: "bbq-beef-seekh-kebab", name: "Beef Seekh Kebab", description: "Classic beef seekh kebabs with fresh herbs and aromatic spices, grilled on skewers", price: 1040, halfPrice: 590 },
      {
        id: "bbq-platter-2",
        name: "BBQ Platter (2 Persons)",
        description: "4 Chicken Malai Boti (8 pcs) · 2 Chicken Kebab (4 pcs) · 4 Chicken Tikka Boti (8 pcs) · 6 Beef Tikka (12 pcs) · 2 Beef Kebab (4 pcs) · Mint Raita · Salad",
        price: 2190,
      },
      {
        id: "bbq-platter-4",
        name: "BBQ Platter (4 Persons)",
        description: "4 Chicken Malai Boti (8 pcs) · 2 Chicken Kebab (4 pcs) · 4 Chicken Tikka Boti (8 pcs) · 6 Beef Tikka (12 pcs) · 2 Beef Kebab (4 pcs) · Mint Raita · Salad",
        price: 4290,
      },
    ],
  },
  {
    id: "tawa-special",
    emoji: "🫕",
    name: "Tawa Special",
    items: [
      { id: "mutton-boneless-boti", name: "Mutton Boneless Boti", description: "Tender boneless mutton pieces slow-cooked on a flat tawa with fresh spices", price: 1790 },
      { id: "mutton-champ", name: "Mutton Champ", description: "Mutton chops cooked on the tawa — bold, juicy, and deeply flavoured", price: 1590 },
      { id: "mutton-qeema", name: "Mutton Qeema", description: "Minced mutton cooked with fresh spices, tomatoes, and green chillies on the tawa", price: 1490 },
      { id: "keyani-special-maghaz", name: "Keyani Special Maghaz", description: "A Keyani classic — slow-cooked brain masala with a rich, velvety texture and deep spice", price: 1190 },
      { id: "beef-qeema", name: "Beef Qeema", description: "Spiced minced beef cooked with onions, tomatoes, and whole spices — simple and satisfying", price: 1190 },
      { id: "keyani-special-mughlai", name: "Keyani Special Chicken Mughlai", description: "A rich Mughlai-style chicken dish with a creamy, aromatic gravy and layers of flavour", price: 1190 },
      { id: "chicken-hari-mirch-masala", name: "Chicken Hari Mirch Masala", description: "Chicken cooked with an abundance of fresh green chillies — bold, hot, and vibrant", price: 1190 },
      { id: "chicken-qeema-tawa", name: "Chicken Qeema", description: "Minced chicken cooked on the tawa with fresh tomatoes, ginger, and spices", price: 1190 },
      { id: "grill-chicken-piece", name: "Grill Chicken Piece", description: "A single grilled chicken piece — marinated and cooked over charcoal", price: 990 },
      { id: "grill-chicken-boti", name: "Grill Chicken Boti", description: "Boneless grilled chicken boti — juicy and charred to order", price: 990 },
      { id: "grill-chicken-seekh-kebab", name: "Grill Chicken Seekh Kebab", description: "Minced chicken kebabs grilled on skewers — soft, spiced, and aromatic", price: 1090 },
    ],
  },
  {
    id: "soup",
    emoji: "🍲",
    name: "Soup",
    items: [
      { id: "keyani-special-soup", name: "Keyani Special", description: "Our house soup — a rich, warming blend crafted to our own recipe", price: 740, halfPrice: 440 },
      { id: "hot-sour-soup", name: "Hot & Sour", description: "Classic Chinese-inspired hot and sour soup with bold, tangy flavours", price: 740, halfPrice: 390 },
      { id: "chicken-corn-soup", name: "Chicken Corn", description: "Comforting chicken and sweetcorn soup — a family favourite", price: 740, halfPrice: 390 },
      { id: "chicken-mushroom-soup", name: "Chicken Mushroom", description: "Creamy chicken and mushroom soup — hearty and warming", price: 740, halfPrice: 390 },
      { id: "vegetable-soup", name: "Vegetable", description: "Light, fresh vegetable soup made with seasonal produce", price: 640, halfPrice: 340 },
    ],
  },
  {
    id: "fish",
    emoji: "🐟",
    name: "Fish (Winter Special)",
    items: [
      { id: "dakna-fish", name: "Dakna Fish", description: "Whole fish marinated in a tangy spice blend and fried crispy — a winter favourite in Wah Cantt", price: 1590, halfPrice: 840 },
      { id: "fish-tikka", name: "Fish Tikka", description: "Fish pieces marinated in yogurt and spices, grilled over charcoal until perfectly smoky", price: 2190, halfPrice: 1140 },
      { id: "fish-chips", name: "Fish & Chips", description: "Crispy battered fish served with fresh-cut fries — a classic combination", price: 1590, halfPrice: 840 },
      { id: "grill-fish-rice", name: "Grill Fish With Rice", description: "Charcoal-grilled fish served over fragrant steamed rice — a complete winter meal", price: 3090 },
    ],
  },
  {
    id: "sides",
    emoji: "🥗",
    name: "Sides",
    items: [
      { id: "green-salad", name: "Green Salad", description: "Fresh garden salad — crisp and light", price: 190 },
      { id: "zeera-raita", name: "Zeera Raita", description: "Cool yogurt raita seasoned with roasted cumin", price: 100 },
      { id: "mint-raita", name: "Mint Raita", description: "Refreshing yogurt raita with fresh mint leaves", price: 100 },
      { id: "fries", name: "Fries", description: "Crispy golden fries — the perfect side", price: 220 },
    ],
  },
  {
    id: "desserts",
    emoji: "🍮",
    name: "Desserts",
    items: [
      { id: "gajar-halwa", name: "Special Gajar Halwa", description: "Slow-cooked carrot pudding with ghee, milk, and cardamom — available in winter", price: 180, note: "Winter only" },
      { id: "khoye-wali-kheer", name: "Khoye Wali Kheer", description: "Rich, creamy rice pudding made with reduced milk (khoya) and aromatic spices", price: 190 },
      { id: "russian-salad", name: "Russian Salad", description: "Classic creamy Russian salad — light, fresh, and satisfying", price: 390, halfPrice: 790 },
    ],
  },
  {
    id: "drinks",
    emoji: "☕",
    name: "Drinks",
    items: [
      { id: "special-doodh-patti", name: "Special Doodh Patti", description: "Strong milk tea brewed directly with whole spices — the way Keyani has always made it", price: 100 },
      { id: "green-tea", name: "Green Tea", description: "Fragrant, light green tea — clean and refreshing", price: 70 },
      { id: "lassi-sweet", name: "Lassi Sweet", description: "Chilled blended yogurt with sugar — thick, creamy, and refreshing", price: 100 },
      { id: "lassi-salted", name: "Lassi Salted", description: "A refreshing salted yogurt drink with cumin and mint — perfect with a karahi", price: 160 },
      { id: "cold-drink-1l", name: "Cold Drink (1L)", description: "Chilled soft drink, 1 litre bottle", price: 160 },
      { id: "water-small", name: "Water (Small)", description: "Small chilled water bottle", price: 0, note: "Ask server for price" },
      { id: "water-large", name: "Water (Large)", description: "Large chilled water bottle", price: 0, note: "Ask server for price" },
      { id: "ocean-bliss", name: "Ocean Bliss", description: "A cool oceanic blend that refreshes your soul with every sip", price: 0, note: "Ask server for price — Signature Drink" },
      { id: "citrus-twist", name: "Citrus Twist", description: "A zesty twist of citrus goodness to energize your day", price: 0, note: "Ask server for price — Signature Drink" },
      { id: "strawberry-mist", name: "Strawberry Mist", description: "A sweet & juicy strawberry mist that leaves you craving more", price: 0, note: "Ask server for price — Signature Drink" },
    ],
  },
];

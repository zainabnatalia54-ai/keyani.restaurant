export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  halfPrice?: number;
  image: string;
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
      { id: "beef-nihari", name: "Beef Nihari", description: "Slow-braised beef shank in a deeply spiced gravy, best enjoyed with fresh naan", price: 720, halfPrice: 410, image: "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?w=400&q=80" },
      { id: "beef-paye", name: "Beef Paye", description: "Slow-cooked trotters in a rich, aromatic bone broth — a Keyani morning tradition", price: 720, halfPrice: 410, image: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=400&q=80" },
      { id: "special-chany", name: "Special Chany", description: "Spiced chickpeas cooked in a tangy tomato masala — a Keyani specialty since 1981", price: 290, halfPrice: 170, image: "https://images.unsplash.com/photo-1592417817098-8fd3d9eb14a5?w=400&q=80" },
      { id: "egg-omlet", name: "Egg Omlet", description: "Freshly made egg omelette, light and satisfying", price: 90, image: "https://images.unsplash.com/photo-1510693206972-df098062cb71?w=400&q=80" },
      { id: "egg-fry", name: "Egg Fry", description: "Simple, perfect fried egg — a classic morning staple", price: 70, image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=400&q=80" },
      { id: "khalis-doodh-balai", name: "Khalis Doodh Balai", description: "Pure fresh cream from whole milk — rich, thick, and indulgent", price: 160, image: "https://images.unsplash.com/photo-1561336313-0bd5e0b27ec8?w=400&q=80" },
      { id: "special-tawa-paratha", name: "Special Tawa Paratha", description: "Flaky, buttered flatbread cooked fresh on the tawa — the perfect breakfast companion", price: 90, image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&q=80" },
      { id: "roghni-nan", name: "Roghni Nan", description: "Soft, sesame-topped roghni bread baked fresh in the tandoor", price: 90, image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=400&q=80" },
      { id: "kulcha-nan", name: "Kulcha Nan", description: "Soft and fluffy kulcha bread, freshly baked", price: 60, image: "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=400&q=80" },
      { id: "puri-with-channay", name: "Puri with Channay (Weekend)", description: "Crispy golden puris served with complimentary spiced channay — weekends only", price: 70, image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=400&q=80" },
      { id: "halwa-plate", name: "Halwa 125g Plate (Weekend)", description: "Sweet semolina halwa, slow-cooked with ghee and cardamom — weekends only", price: 100, image: "https://images.unsplash.com/photo-1535400255456-984e60b55a2c?w=400&q=80" },
    ]
  },
  {
    id: "ready-to-eat",
    emoji: "🍛",
    name: "Ready to Eat",
    items: [
      { id: "chicken-biryani", name: "Chicken Biryani", description: "Fragrant long-grain rice layered with spiced chicken and caramelised onions", price: 500, image: "https://images.unsplash.com/photo-1563379091339-03246963d21f?w=400&q=80" },
      { id: "chicken-pulao", name: "Chicken Pulao", description: "Delicate whole-spice rice cooked with tender chicken in a light aromatic broth", price: 450, image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=400&q=80" },
      { id: "chicken-qorma", name: "Chicken Qorma", description: "Slow-cooked chicken in a rich yogurt and nut-based gravy with warming whole spices", price: 500, image: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=400&q=80" },
      { id: "allo-qeema", name: "Allo Qeema", description: "Minced beef cooked with tender potato cubes and freshly ground spices", price: 450, image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&q=80" },
      { id: "dal-mash", name: "Dal Mash", description: "Creamy white lentils tempered with garlic, cumin and fresh coriander", price: 390, image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&q=80" },
      { id: "dal-chana", name: "Dal Chana", description: "Split chickpea lentils simmered with turmeric and finished with a tarka of onion and chilli", price: 290, image: "https://images.unsplash.com/photo-1592417817098-8fd3d9eb14a5?w=400&q=80" },
      { id: "kari-pakora", name: "Kari Pakora (Wednesday)", description: "Golden pakoras floating in a tangy yogurt kari — available every Wednesday", price: 290, image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=400&q=80" },
      { id: "allo-matar-gajjar", name: "Allo Matar Gajjar", description: "Potato, peas and carrot cooked together in a light tomato-based masala", price: 290, image: "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=400&q=80" },
      { id: "karela-dal-chana", name: "Karela Dal Chana", description: "Bitter gourd with split chickpeas — a bold, traditional dish with deep flavour", price: 290, image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&q=80" },
      { id: "sabzi", name: "Sabzi", description: "Seasonal mixed vegetables cooked with fresh spices and herbs", price: 250, image: "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=400&q=80" },
      { id: "daal-chawal", name: "Daal Chawal", description: "Classic lentils served over steamed white rice — comfort food done right", price: 310, image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=400&q=80" },
      { id: "channa-chawal", name: "Channa Chawal", description: "Spiced whole chickpeas served with fluffy steamed rice", price: 310, image: "https://images.unsplash.com/photo-1592417817098-8fd3d9eb14a5?w=400&q=80" },
    ]
  },
  {
    id: "karahis",
    emoji: "🍛",
    name: "Karahis",
    items: [
      { id: "keyani-special-chicken-makhni-karahi", name: "Keyani Special Chicken Makhni Karahi", description: "Our signature dish — chicken in a buttery, rich makhni masala, made to our original family recipe", price: 2390, halfPrice: 1240, image: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=400&q=80" },
      { id: "chicken-karahi", name: "Chicken Karahi", description: "Farm-fresh chicken cooked in our signature masala — served bubbling hot in the karahi", price: 1990, halfPrice: 1040, image: "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?w=400&q=80" },
      { id: "chicken-white-karahi", name: "Chicken White Karahi", description: "A creamy, mild karahi cooked without tomatoes — yogurt-based with whole spices", price: 2290, halfPrice: 1190, image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&q=80" },
      { id: "chicken-lahori-karahi", name: "Chicken Lahori Karahi", description: "Bold and spicy Lahori-style karahi with extra green chillies and fresh ginger", price: 2290, halfPrice: 1190, image: "https://images.unsplash.com/photo-1630851840628-9d25c42c27bb?w=400&q=80" },
      { id: "chicken-malai-karahi", name: "Chicken Malai Karahi", description: "Tender chicken in a luxuriously creamy malai-based masala with a mild, rich flavour", price: 2290, halfPrice: 1190, image: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=400&q=80" },
      { id: "chicken-boneless-karahi", name: "Chicken Boneless Karahi", description: "All the flavour of our classic karahi — with boneless chicken pieces for easy eating", price: 2990, halfPrice: 1540, image: "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?w=400&q=80" },
      { id: "chicken-boneless-white-karahi", name: "Chicken Boneless White Karahi", description: "Boneless chicken in a creamy white karahi — smooth, rich, and deeply satisfying", price: 3290, halfPrice: 1690, image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&q=80" },
      { id: "keyani-special-mutton-turkish-karahi", name: "Keyani Special Mutton Turkish Karahi", description: "Our prized Turkish-style mutton karahi — slow-cooked with distinct spices and a rich, layered finish", price: 4090, halfPrice: 2090, image: "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?w=400&q=80" },
      { id: "mutton-karahi", name: "Mutton Karahi", description: "Mutton slow-cooked in a charcoal-fired karahi with fresh tomatoes, green chillies, and ginger", price: 3690, halfPrice: 1890, image: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=400&q=80" },
      { id: "mutton-white-karahi", name: "Mutton White Karahi", description: "A creamy white karahi made with tender mutton — no tomatoes, just yogurt, cream, and whole spices", price: 3990, halfPrice: 2090, image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&q=80" },
      { id: "mutton-makhni-karahi", name: "Mutton Makhni Karahi", description: "Tender mutton pieces in a buttery makhni masala — indulgent and deeply flavoured", price: 4090, halfPrice: 2140, image: "https://images.unsplash.com/photo-1630851840628-9d25c42c27bb?w=400&q=80" },
      { id: "mutton-boneless-karahi", name: "Mutton Boneless Karahi", description: "Boneless mutton cooked in our classic karahi masala — all the richness, none of the bones", price: 4690, halfPrice: 2390, image: "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?w=400&q=80" },
      { id: "mutton-boneless-white-karahi", name: "Mutton Boneless White Karahi", description: "Boneless mutton in a creamy white karahi — smooth, luxurious, and exceptionally tender", price: 4990, halfPrice: 2540, image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&q=80" },
      { id: "beef-tikka-fry", name: "Beef Tikka Fry", description: "Marinated beef tikka pieces finished in a karahi with tomatoes and fresh spices", price: 2290, halfPrice: 1190, image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400&q=80" },
      { id: "beef-seekh-kabab-fry", name: "Beef Seekh Kabab Fry", description: "Juicy charcoal-grilled seekh kababs tossed in a karahi masala with onions and peppers", price: 2290, halfPrice: 1190, image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400&q=80" },
      { id: "chicken-boti-fry", name: "Chicken Boti Fry", description: "Tender chicken boti pieces cooked in a smoky, spiced karahi — bold and satisfying", price: 2990, halfPrice: 1540, image: "https://images.unsplash.com/photo-1630851840628-9d25c42c27bb?w=400&q=80" },
      { id: "chicken-malai-boti-fry", name: "Chicken Malai Boti Fry", description: "Creamy malai-marinated chicken boti pieces finished in a rich, mild karahi", price: 3290, halfPrice: 1690, image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&q=80" },
      { id: "chicken-reshmi-kebab-fry", name: "Chicken Reshmi Kebab Fry", description: "Silky reshmi kebabs pan-fried in a light spiced masala — soft, aromatic, and delicious", price: 2290, halfPrice: 1190, image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400&q=80" },
    ]
  },
  {
    id: "shinwari",
    emoji: "🍖",
    name: "Shinwari",
    items: [
      { id: "mutton-shinwari-karahi", name: "Mutton Shinwari Karahi", description: "Traditional Shinwari-style mutton karahi — cooked with minimal spices to let the meat speak for itself", price: 3690, halfPrice: 1890, image: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=400&q=80" },
      { id: "mutton-sulemani-karahi", name: "Mutton Sulemani Karahi", description: "Rich Sulemani-style mutton karahi with a distinctive flavour profile from the Frontier tradition", price: 3690, halfPrice: 1890, image: "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?w=400&q=80" },
      { id: "dumba-karahi", name: "Dumba Karahi", description: "Fat-tail lamb cooked in its own fat with whole spices — an authentic Pakhtun delicacy", price: 3890, halfPrice: 1990, image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&q=80" },
      { id: "chicken-shinwari-karahi", name: "Chicken Shinwari Karahi", description: "Frontier-style chicken karahi with clean, bold flavours and the signature Shinwari touch", price: 1990, halfPrice: 1040, image: "https://images.unsplash.com/photo-1630851840628-9d25c42c27bb?w=400&q=80" },
      { id: "chicken-sulemani-karahi", name: "Chicken Sulemani Karahi", description: "Chicken cooked Sulemani-style — aromatic, rich, and deeply satisfying", price: 1990, halfPrice: 1040, image: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=400&q=80" },
      { id: "mutton-rosh", name: "Mutton Rosh (Plate)", description: "A classic Pakhtun dish — mutton slow-cooked in its own juices with salt and whole spices, served by the plate", price: 1090, image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400&q=80" },
      { id: "mutton-tikka", name: "Mutton Tikka (per kg)", description: "Marinated mutton pieces grilled over live charcoal — sold by the kilogram", price: 3690, image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400&q=80" },
    ]
  },
  {
    id: "grills",
    emoji: "🔥",
    name: "Grills & BBQ",
    items: [
      { id: "chicken-tikka", name: "Chicken Tikka (per kg)", description: "Bone-in chicken marinated in a yogurt and spice blend, grilled over live charcoal until perfectly charred", price: 2690, image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400&q=80" },
      { id: "chicken-seekh-kabab", name: "Chicken Seekh Kabab (per kg)", description: "Minced chicken mixed with herbs and spices, shaped on skewers and grilled over charcoal", price: 2690, image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400&q=80" },
      { id: "chicken-malai-boti", name: "Chicken Malai Boti (per kg)", description: "Boneless chicken marinated in cream and mild spices — tender, melt-in-the-mouth boti", price: 2990, image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&q=80" },
      { id: "chicken-reshmi-kabab", name: "Chicken Reshmi Kabab (per kg)", description: "Silky, soft chicken kababs with a creamy marinade — a crowd favourite at Keyani", price: 2690, image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400&q=80" },
      { id: "chicken-chargha", name: "Chicken Chargha (whole)", description: "A whole chicken marinated overnight in spiced buttermilk and deep-fried to golden perfection", price: 2190, image: "https://images.unsplash.com/photo-1630851840628-9d25c42c27bb?w=400&q=80" },
      { id: "chicken-boti", name: "Chicken Boti (per kg)", description: "Juicy boneless chicken pieces marinated in bold spices and grilled over charcoal", price: 2690, image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400&q=80" },
      { id: "beef-tikka-grill", name: "Beef Tikka (per kg)", description: "Tender beef pieces marinated in spiced yogurt and slow-grilled over live charcoal", price: 3490, image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400&q=80" },
      { id: "beef-seekh-kabab", name: "Beef Seekh Kabab (per kg)", description: "Classic beef seekh kababs with fresh herbs and aromatic spices — grilled on skewers", price: 2990, image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400&q=80" },
    ]
  },
  {
    id: "drinks",
    emoji: "☕",
    name: "Drinks",
    items: [
      { id: "doodh-pati-chai", name: "Doodh Pati Chai", description: "Strong milk tea brewed directly with whole spices — the way Keyani has always made it", price: 80, image: "https://images.unsplash.com/photo-1561336313-0bd5e0b27ec8?w=400&q=80" },
      { id: "cardamom-chai", name: "Cardamom Chai", description: "Fragrant cardamom tea brewed with fresh milk — warming and aromatic", price: 90, image: "https://images.unsplash.com/photo-1561336313-0bd5e0b27ec8?w=400&q=80" },
      { id: "kashmiri-chai", name: "Kashmiri Chai", description: "Traditional pink tea brewed with Kashmiri leaves, topped with cream and crushed pistachios", price: 150, image: "https://images.unsplash.com/photo-1561336313-0bd5e0b27ec8?w=400&q=80" },
      { id: "lassi-sweet", name: "Sweet Lassi", description: "Chilled blended yogurt with sugar and rose water — thick, creamy, and refreshing", price: 160, image: "https://images.unsplash.com/photo-1610970881699-44a5587cabec?w=400&q=80" },
      { id: "lassi-salty", name: "Salty Lassi", description: "A refreshing salted yogurt drink with cumin and mint — perfect with a karahi", price: 130, image: "https://images.unsplash.com/photo-1610970881699-44a5587cabec?w=400&q=80" },
    ]
  },
];

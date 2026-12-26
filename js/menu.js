// =========================================================
// MENU — edit items and prices here. The page builds itself from this.
//   price: one number, or two numbers [regular, large] / [option 1, option 2]
//   temp:  'hot', 'iced' or 'both' (beverages only)
//   tags:  'spicy' or 'sweet'
//   vegan / syrup / addon: the customisation lines shown under a drink
// =========================================================
window.MENU = {
  beverages: [
    { name: 'Cappuccino', temp: 'hot', price: [179, 229],
      desc: 'Rich espresso topped with velvety, creamy foam.',
      vegan: 'Oat milk, almond milk, coconut milk', syrup: 'Vanilla, hazelnut, caramel, sugar', addon: 'Espresso' },
    { name: 'Americano', temp: 'both', price: [139, 179],
      desc: 'Bold espresso with a smooth, clean finish.',
      syrup: 'Vanilla, hazelnut, caramel, sugar', addon: 'Espresso' },
    { name: 'Espresso', temp: 'hot', price: 119,
      desc: 'Pure, bold coffee with intense flavour and aroma.' },
    { name: 'Latte', temp: 'both', price: [179, 229],
      desc: 'Silky milk blended with rich, aromatic espresso.',
      vegan: 'Oat milk, almond milk, coconut milk', syrup: 'Vanilla, hazelnut, caramel, sugar', addon: 'Espresso, whipped cream, protein (25 g)' },
    { name: 'Matcha Latte', temp: 'both', price: [179, 229],
      desc: 'Creamy matcha with a smooth, earthy finish.',
      vegan: 'Oat milk, almond milk, coconut milk', syrup: 'Vanilla, hazelnut, caramel, sugar, honey', addon: 'Whipped cream, strawberry, mango, protein (25 g)' },
    { name: 'Hot Chocolate', temp: 'hot', price: [179, 229],
      desc: 'Rich, creamy chocolate goodness: warm, comforting and perfectly indulgent.',
      vegan: 'Oat milk, almond milk, coconut milk', syrup: 'Vanilla, hazelnut, caramel' },
    { name: 'Classic Cold Coffee', temp: 'iced', price: 279,
      desc: 'Chilled, creamy coffee that’s smooth and refreshing.',
      vegan: 'Oat milk, almond milk, coconut milk', syrup: 'Vanilla, hazelnut, caramel, sugar, honey', addon: 'Espresso, whipped cream, protein (25 g)' },
    { name: 'Milkshake', options: 'Chocolate / Strawberry / Mango', temp: 'iced', price: 299,
      desc: 'Thick, creamy and indulgent milkshakes in your favourite flavours.',
      vegan: 'Oat milk, almond milk, coconut milk', syrup: 'Vanilla, hazelnut, caramel, sugar, honey' },
    { name: 'Core Protein (25 g)', temp: 'iced', price: 149,
      desc: 'Clean, refreshing protein fuel for every day.',
      syrup: 'Vanilla, hazelnut, caramel, sugar, honey' },
    { name: 'Protein Milkshake (25 g)', temp: 'iced', price: 299,
      desc: 'Creamy indulgence packed with protein power.',
      vegan: 'Oat milk, almond milk, coconut milk', syrup: 'Vanilla, hazelnut, caramel, sugar, honey' },
    { name: 'Teas', options: 'Lemongrass / Green / Chamomile', temp: 'hot', price: 119,
      desc: 'Refreshing and calming herbal drinks.' },
    { name: 'Juices', options: 'Watermelon / Lemon', temp: 'iced', price: 149,
      desc: 'Fresh, juicy and naturally refreshing, or zesty and thirst-quenching.' }
  ],

  // Price list for customising drinks
  extras: [
    { title: 'Vegan milk', items: [['Oat milk', 70], ['Almond milk', 60], ['Coconut milk', 70]] },
    { title: 'Syrups', items: [['Vanilla', 50], ['Hazelnut', 50], ['Caramel', 50], ['Sugar', 25], ['Honey', 25], ['Chocolate', 25]] },
    { title: 'Add-ons', items: [['Espresso shot', 45], ['Whipped cream', 45], ['Strawberry', 100], ['Mango', 100], ['Unflavoured protein', 100], ['Chocolate protein', 100]] }
  ],

  food: [
    { group: 'Bakes & desserts', items: [
      { name: 'Butter Croissant', price: 149, desc: 'A light, golden-brown French pastry. The perfect coffee companion.' },
      { name: 'Korean Bun', options: 'Cream', price: 119, tags: ['spicy'], desc: 'Soft, fluffy Korean-style bun with a rich, creamy filling. Smooth and comforting.' },
      { name: 'Tiramisu', price: 349, tags: ['sweet'], desc: 'The Italian classic: espresso-soaked sponge layered with mascarpone cream.' },
      { name: 'Pancake', price: 249, tags: ['sweet'], desc: 'Fluffy pancakes, served warm. Syrup: chocolate or honey. Add-ons: whipped cream, fruits.' }
    ]},
    { group: 'Breakfast & bowls', items: [
      { name: 'English Breakfast', options: 'Paneer / Egg / Chicken', price: 319, desc: 'Buttered toast, baked beans, grilled tomato, sautéed mushrooms and your choice of protein.' },
      { name: 'Greek Yoghurt Bowl', price: 249, desc: 'Creamy Greek yoghurt with fresh fruit, crunchy granola and a drizzle of honey.' },
      { name: 'Eggs', options: 'Omelette / Sunny side up · Scrambled', price: [149, 199], tags: ['spicy'], desc: 'Freshly cooked, just the way you like them.' },
      { name: 'Pasta', options: 'Penne / Spaghetti', price: 349, tags: ['spicy'], desc: 'Pasta in a rich, flavourful sauce with warm garlic bread. 25 g protein, no maida.' }
    ]},
    { group: 'Toasts & sandwiches', items: [
      { name: 'Avocado Toast', options: 'Veg / Egg', price: [249, 299], desc: 'Freshly mashed avocado on crisp toasted bread, lightly seasoned.' },
      { name: 'Egg White Toast', price: 249, tags: ['spicy'], desc: 'Fluffy egg whites on crisp toast. A light, protein-packed bite.' },
      { name: 'Spinach Cheese Crunch Toast', price: 249, desc: 'Creamy spinach and cheese with sweet pear and a crunch of nuts.' },
      { name: 'Toastizza', options: 'Margherita & Farmhouse · Paneer / Chicken', price: [119, 169], tags: ['spicy'], desc: 'Toasty, cheesy and crispy quick bites for your hangouts.' },
      { name: 'Club Sandwich', options: 'Paneer / Egg', price: 299, tags: ['spicy'], desc: 'Three layers of toasted bread with crisp vegetables, protein and creamy spreads.' },
      { name: 'Bombay Veg Sandwich', price: 249, tags: ['spicy'], desc: 'The classic three-layer Bombay sandwich with fresh vegetables and chutney.' }
    ]},
    { group: 'Snacks', items: [
      { name: 'Nachos', price: 249, desc: 'Crispy tortilla chips loaded with melted cheese and toppings.' },
      { name: 'Maggi', options: 'Plain · Egg / Veg', price: [149, 199], tags: ['spicy'], desc: 'A warm, comforting bowl of everyone’s favourite noodles.' },
      { name: 'French Fries', options: 'Salted / Peri peri · Cheese loaded', price: [149, 249], desc: 'Crispy golden fries, served hot.' },
      { name: 'Sweet Potato Chips', price: 149, tags: ['spicy', 'sweet'], desc: 'Golden, crispy and lightly seasoned. Great for sharing.' },
      { name: 'Chicken Nuggets', price: 199, tags: ['spicy'], desc: 'Crispy outside, juicy inside. 5 to 6 pieces.' }
    ]}
  ]
};

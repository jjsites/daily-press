// Scraped from https://dailypresscafe.com/order on 2026-12-18. See docs/SOURCES.md.
export type MenuItem = { id: string; name: string; price: number; desc?: string; cold?: boolean; soldOut?: boolean; image?: string };
export type MenuCategory = { id: string; name: string; sticker: string; items: MenuItem[] };

export const menu: MenuCategory[] = [
  {
    "id": "coffee",
    "name": "Coffee",
    "sticker": "images/brand/sticker-coffee.webp",
    "items": [
      {
        "id": "espresso",
        "name": "Espresso",
        "price": 3.75,
        "desc": "A bold, rich shot of perfectly extracted espresso."
      },
      {
        "id": "americano",
        "name": "Americano",
        "price": 4.25,
        "desc": "Smooth, robust espresso mellowed with water.",
        "image": "images/menu/americano.webp"
      },
      {
        "id": "cold-brew",
        "name": "Cold Brew",
        "price": 5.0,
        "desc": "Slow-steeped for a smooth, bold flavor.",
        "cold": true,
        "image": "images/menu/cold-brew.webp"
      },
      {
        "id": "cappuccino",
        "name": "Cappuccino",
        "price": 5.5,
        "desc": "Rich espresso crowned with velvety steamed milk foam."
      },
      {
        "id": "cortado",
        "name": "Cortado",
        "price": 4.75,
        "desc": "Bold espresso balanced with silky steamed milk."
      },
      {
        "id": "latte",
        "name": "Latte",
        "price": 6.0,
        "desc": "Rich espresso blended with your choice of smooth milk or steamed milk for a classic, comforting latte."
      }
    ]
  },
  {
    "id": "signature-lattes",
    "name": "Signature Lattes",
    "sticker": "images/brand/sticker-signature-lattes.webp",
    "items": [
      {
        "id": "spanish-latte",
        "name": "Spanish Latte",
        "price": 7.75,
        "desc": "Bold espresso and sweet, creamy milk in perfect harmony topped with our signature Daily Press cold foam."
      },
      {
        "id": "mocha-latte",
        "name": "Mocha Latte",
        "price": 7.75,
        "desc": "A decadent marriage of rich milk chocolate and bold espresso.",
        "image": "images/menu/mocha-latte.webp"
      },
      {
        "id": "tiramisu-latte",
        "name": "Tiramisu Latte",
        "price": 7.75,
        "desc": "An indulgent, dessert-inspired latte with creamy mascarpone cold foam.",
        "image": "images/menu/tiramisu-latte.webp"
      },
      {
        "id": "caramel-macchiato",
        "name": "Caramel Macchiato",
        "price": 7.75,
        "desc": "Velvety milk, rich espresso, and luscious caramel sweetness.",
        "image": "images/menu/caramel-macchiato.webp"
      },
      {
        "id": "white-mocha-latte",
        "name": "White Mocha Latte",
        "price": 7.75,
        "desc": "A decadent marriage of rich white chocolate and bold espresso.",
        "image": "images/menu/white-mocha-latte.webp"
      },
      {
        "id": "salted-date-latte",
        "name": "Salted Date Latte",
        "price": 7.75,
        "desc": "Naturally rich date sweetness meets espresso with a delicate touch of sea salt topped with our signature salted date cold foam.",
        "image": "images/menu/salted-date-latte.webp"
      },
      {
        "id": "banana-bread-latte",
        "name": "Banana Bread Latte",
        "price": 7.75,
        "desc": "Caramelized in-house signature banana syrup harmonized with cinnamon and rich espresso topped with a banana cream top and crushed nilla wafers.",
        "image": "images/menu/banana-bread-latte.webp"
      },
      {
        "id": "cookie-butter-latte",
        "name": "Cookie Butter Latte",
        "price": 7.75,
        "desc": "Warm spiced-cookie sweetness swirled into smooth, rich espresso topped with our cookie butter cold foam.",
        "image": "images/menu/cookie-butter-latte.webp"
      },
      {
        "id": "the-daily-press-latte",
        "name": "The Daily Press Latte",
        "price": 7.75,
        "desc": "Our signature house-crafted latte, made with our in-house infused madagascar vanilla bean syrup.",
        "image": "images/menu/the-daily-press-latte.webp"
      },
      {
        "id": "brown-sugar-latte",
        "name": "Brown Sugar Latte",
        "price": 7.75,
        "desc": "Rich espresso meets a cinnamon, vanilla, and brown sugar sweetness for a cozy finish.",
        "image": "images/menu/brown-sugar-latte.webp"
      },
      {
        "id": "ube-latte",
        "name": "Ube Latte",
        "price": 7.75,
        "desc": "Creamy, subtly nutty purple yam sweetness meets smooth espresso.",
        "image": "images/menu/ube-latte.webp"
      }
    ]
  },
  {
    "id": "signature-matchas",
    "name": "Signature Matchas",
    "sticker": "images/brand/sticker-signature-lattes.webp",
    "items": [
      {
        "id": "banana-bread-matcha",
        "name": "Banana Bread Matcha",
        "price": 7.75,
        "desc": "Premium samidori matcha, mixed with our caramelized in-house signature banana syrup, harmonized with cinnamon, and topped with a banana cold foam and crushed nilla wafers.",
        "image": "images/menu/banana-bread-matcha.webp"
      },
      {
        "id": "brown-sugar-matcha",
        "name": "Brown Sugar Matcha",
        "price": 7.75,
        "desc": "Premium samidori matcha meets a cinnamon, vanilla, and brown sugar sweetness for a cozy finish."
      },
      {
        "id": "cookie-butter-matcha",
        "name": "Cookie Butter Matcha",
        "price": 7.75,
        "desc": "Premium samidori matcha with warm spiced-cookie sweetness, topped with our cookie butter cold foam.",
        "image": "images/menu/cookie-butter-matcha.webp"
      },
      {
        "id": "salted-date-matcha",
        "name": "Salted Date Matcha",
        "price": 7.75,
        "desc": "Premium samidori matcha, infused with our in-house rich date sweetness, with a delicate touch of sea salt topped with our signature salted date cold foam.",
        "image": "images/menu/salted-date-matcha.webp"
      },
      {
        "id": "strawberry-matcha",
        "name": "Strawberry Matcha",
        "price": 8.0,
        "desc": "Premium samidori matcha layered with sweet, vibrant, in-house strawberry goodness topped with our delicious strawberry cold foam.",
        "image": "images/menu/strawberry-matcha.webp"
      },
      {
        "id": "ube-matcha",
        "name": "Ube Matcha",
        "price": 7.75,
        "desc": "An elegant blend of premium Samidori matcha layered with the creamy, subtly nutty sweetness of authentic purple yam",
        "image": "images/menu/ube-matcha.webp"
      },
      {
        "id": "the-daily-press-matcha",
        "name": "The Daily Press Matcha",
        "price": 7.75,
        "desc": "Premium samidori matcha blended with our signature flavors and house-made Madagascar vanilla bean syrup.",
        "image": "images/menu/the-daily-press-matcha.webp"
      },
      {
        "id": "white-mocha-matcha",
        "name": "White Mocha Matcha",
        "price": 7.75,
        "desc": "Premium samidori matcha with the sweet, buttery, and milky flavor of white chocolate."
      },
      {
        "id": "classic-matcha",
        "name": "Classic Matcha",
        "price": 8.0,
        "desc": "A classic matcha for matcha lovers, lightly sweetened to let its rich, earthy flavor shine.",
        "image": "images/menu/classic-matcha.webp"
      }
    ]
  },
  {
    "id": "refreshers",
    "name": "Refreshers",
    "sticker": "images/brand/sticker-refreshers.webp",
    "items": [
      {
        "id": "mango-dragonfruit",
        "name": "Mango Dragonfruit",
        "price": 6.75,
        "desc": "Juicy tropical mango and exotic dragonfruit in a refreshing fusion",
        "cold": true,
        "image": "images/menu/mango-dragonfruit.webp"
      },
      {
        "id": "peach-sunrise",
        "name": "Peach Sunrise",
        "price": 6.75,
        "desc": "Sweet, sun-ripened peach flavors in a refreshingly vibrant sip.",
        "cold": true,
        "image": "images/menu/peach-sunrise.webp"
      },
      {
        "id": "strawberry-acai",
        "name": "Strawberry Acai",
        "price": 6.75,
        "desc": "Sweet strawberries and vibrant açaí for a bright, fruity escape.",
        "cold": true,
        "image": "images/menu/strawberry-acai.webp"
      },
      {
        "id": "mint-lemonade",
        "name": "Mint Lemonade",
        "price": 6.75,
        "desc": "Zesty lemonade meets cool, refreshing mint blended with ice for the ultimate thirst-quencher.",
        "cold": true,
        "image": "images/menu/mint-lemonade.webp"
      }
    ]
  },
  {
    "id": "frappes",
    "name": "Frappes",
    "sticker": "images/brand/sticker-frappes.webp",
    "items": [
      {
        "id": "oreo-frappe",
        "name": "Oreo Frappe",
        "price": 8.0,
        "desc": "Crushed Oreos blended into a rich, creamy frozen treat.",
        "cold": true,
        "soldOut": true,
        "image": "images/menu/oreo-frappe.webp"
      },
      {
        "id": "caramel-frappe",
        "name": "Caramel Frappe",
        "price": 8.0,
        "desc": "Buttery caramel and bold espresso come together in a smooth, creamy frozen treat.",
        "cold": true,
        "soldOut": true,
        "image": "images/menu/caramel-frappe.webp"
      },
      {
        "id": "mocha-frappe",
        "name": "Mocha Frappe",
        "price": 8.0,
        "desc": "A frosty blend of rich milk chocolate and bold coffee flavors.",
        "cold": true,
        "soldOut": true,
        "image": "images/menu/mocha-frappe.webp"
      }
    ]
  },
  {
    "id": "egg-sandwiches",
    "name": "Egg Sandwiches",
    "sticker": "images/brand/sticker-egg-sandwiches.webp",
    "items": [
      {
        "id": "build-your-own-egg-sandwich",
        "name": "Build Your Own Egg Sandwich",
        "price": 9.75,
        "desc": "Your breakfast, your headline. Freshly prepared eggs, melty cheese, and your favorite toppings on a buttery croissant or toasted brioche.",
        "image": "images/menu/build-your-own-egg-sandwich.webp"
      }
    ]
  },
  {
    "id": "avocado-toast",
    "name": "Avocado Toast",
    "sticker": "images/brand/sticker-avocado-toast.webp",
    "items": [
      {
        "id": "classic-avo",
        "name": "Classic Avo",
        "price": 8.5,
        "desc": "Creamy smashed avocado layered over toasted sourdough with fresh microgreens, a squeeze of lemon, and a delicate drizzle of honey."
      },
      {
        "id": "spicy-avo",
        "name": "Spicy Avo",
        "price": 9.0,
        "desc": "Creamy avocado meets fiery chili crisp and a sweet honey-chili drizzle on toasted sourdough.",
        "image": "images/menu/spicy-avo.webp"
      },
      {
        "id": "cornacado",
        "name": "Cornacado",
        "price": 11.5,
        "desc": "Zesty guacamole, creamy corn salsa, and crumbled cotija finished with fresh cilantro, lime, and smoky honey-chipotle drizzle.",
        "image": "images/menu/cornacado.webp"
      },
      {
        "id": "the-daily-levant",
        "name": "The Daily Levant",
        "price": 11.5,
        "desc": "Creamy labneh and fragrant za'atar topped with crisp cucumbers, juicy tomatoes, pomegranate, and a tangy molasses drizzle.",
        "image": "images/menu/the-daily-levant.webp"
      }
    ]
  },
  {
    "id": "sandwiches",
    "name": "Sandwiches",
    "sticker": "images/brand/sticker-sandwiches.webp",
    "items": [
      {
        "id": "the-headliner",
        "name": "The Headliner",
        "price": 12.0,
        "desc": "Tender buffalo chicken, melted pepper jack, crisp vegetables, and our signature honey-chipotle sauce for the perfect sweet-and-spicy bite.",
        "image": "images/menu/the-headliner.webp"
      },
      {
        "id": "the-caprese-chronicle",
        "name": "The Caprese Chronicle",
        "price": 12.0,
        "desc": "Creamy burrata, juicy heirloom tomatoes, fresh basil, and vibrant pesto finished with a sweet balsamic glaze.",
        "image": "images/menu/the-caprese-chronicle.webp"
      },
      {
        "id": "the-daily-catch",
        "name": "The Daily Catch",
        "price": 12.0,
        "desc": "Our special signature tuna salad layered with creamy avocado, peppery arugula, fresh tomato, and tangy Dijonaise.",
        "image": "images/menu/the-daily-catch.webp"
      },
      {
        "id": "the-italian-edition",
        "name": "The Italian Edition",
        "price": 12.0,
        "desc": "Savory smoked turkey, creamy provolone, ripe tomatoes, and our house-made Italian pepperoncini slaw. An Italian-inspired favorite.",
        "image": "images/menu/the-italian-edition.webp"
      }
    ]
  },
  {
    "id": "french-toast",
    "name": "French Toast",
    "sticker": "images/brand/sticker-breakfast.webp",
    "items": [
      {
        "id": "brioche-french-toast-sticks",
        "name": "Brioche French Toast Sticks",
        "price": 8.0,
        "desc": "Golden, buttery brioche coated in cinnamon sugar, served with luscious house-made berry compote and sweet cream cheese frosting.",
        "image": "images/menu/brioche-french-toast-sticks.webp"
      }
    ]
  },
  {
    "id": "desserts",
    "name": "Desserts",
    "sticker": "images/brand/sticker-desserts.webp",
    "items": [
      {
        "id": "biscoff-milk-cake",
        "name": "Biscoff milk cake",
        "price": 8.99
      },
      {
        "id": "caramel-milk-cake",
        "name": "Caramel milk cake",
        "price": 8.99
      },
      {
        "id": "coconut-milk-cake",
        "name": "Coconut milk cake",
        "price": 8.99
      },
      {
        "id": "dubai-milk-cake",
        "name": "Dubai milk cake",
        "price": 8.99
      },
      {
        "id": "kinder-milk-cake",
        "name": "Kinder milk cake",
        "price": 8.99
      },
      {
        "id": "oreo-milk-cake",
        "name": "Oreo milk cake",
        "price": 8.99
      },
      {
        "id": "turkish-caramel-milk-cake",
        "name": "Turkish caramel milk cake",
        "price": 8.99
      },
      {
        "id": "mango-fruit-cake",
        "name": "Mango fruit cake",
        "price": 9.0
      },
      {
        "id": "chocolate-chip-cookie",
        "name": "Chocolate Chip Cookie",
        "price": 3.99
      },
      {
        "id": "red-velvet-cookie",
        "name": "Red Velvet Cookie",
        "price": 3.99
      },
      {
        "id": "smores-cookie",
        "name": "S'mores Cookie",
        "price": 3.99
      },
      {
        "id": "dubai-cheesecake",
        "name": "Dubai Cheesecake",
        "price": 7.99
      },
      {
        "id": "pistachio-cheesecake",
        "name": "Pistachio Cheesecake",
        "price": 7.99
      },
      {
        "id": "biscoff-cheesecake",
        "name": "Biscoff Cheesecake",
        "price": 7.99
      },
      {
        "id": "cake-pops",
        "name": "Cake Pops",
        "price": 3.99
      },
      {
        "id": "eclair-cake",
        "name": "Eclair Cake",
        "price": 6.99
      },
      {
        "id": "cappuccino-cake",
        "name": "Cappuccino Cake",
        "price": 6.99
      },
      {
        "id": "seasonal-cake-pops",
        "name": "Seasonal Cake Pops",
        "price": 4.99
      },
      {
        "id": "banana-pudding",
        "name": "Banana Pudding",
        "price": 6.99
      },
      {
        "id": "berry-parfait",
        "name": "Berry Parfait",
        "price": 6.99
      },
      {
        "id": "strawberry-shortcake-can",
        "name": "Strawberry Shortcake Can",
        "price": 6.99
      }
    ]
  },
  {
    "id": "winter-edition",
    "name": "Winter Edition",
    "sticker": "images/brand/sticker-coffee.webp",
    "items": [
      {
        "id": "smores-latte",
        "name": "S'mores Latte",
        "price": 8.5
      },
      {
        "id": "smores-matcha",
        "name": "S'mores Matcha",
        "price": 8.5
      },
      {
        "id": "peppermint-mocha-latte",
        "name": "Peppermint Mocha Latte",
        "price": 8.5
      },
      {
        "id": "peppermint-mocha-matcha",
        "name": "Peppermint Mocha Matcha",
        "price": 8.5
      },
      {
        "id": "creme-br-l-e-latte",
        "name": "Creme Brûlée Latte",
        "price": 8.5
      },
      {
        "id": "creme-br-l-e-matcha",
        "name": "Creme Brûlée Matcha",
        "price": 8.5
      },
      {
        "id": "gingerbread-latte",
        "name": "Gingerbread Latte",
        "price": 8.5
      },
      {
        "id": "gingerbread-matcha",
        "name": "Gingerbread Matcha",
        "price": 8.5
      }
    ]
  },
  {
    "id": "bakery-case-more",
    "name": "Bakery Case + More",
    "sticker": "images/brand/sticker-desserts.webp",
    "items": [
      {
        "id": "quiche-spinach-feta",
        "name": "Quiche Spinach Feta",
        "price": 8.99
      },
      {
        "id": "quiche-mushroom-shallot",
        "name": "Quiche Mushroom Shallot",
        "price": 8.99
      },
      {
        "id": "pecan-roll",
        "name": "Pecan Roll",
        "price": 5.49
      },
      {
        "id": "muffin-vegan-raspberry",
        "name": "Muffin Vegan Raspberry",
        "price": 5.49
      },
      {
        "id": "muffin-vegan-banana",
        "name": "Muffin Vegan Banana",
        "price": 5.49
      },
      {
        "id": "muffin-blueberry",
        "name": "Muffin Blueberry",
        "price": 4.99
      },
      {
        "id": "raspberry-danish",
        "name": "Raspberry Danish",
        "price": 5.49
      },
      {
        "id": "danish-cream-cheese",
        "name": "Danish Cream Cheese",
        "price": 5.49
      },
      {
        "id": "danish-cherry-almond",
        "name": "Danish Cherry Almond",
        "price": 5.49
      },
      {
        "id": "chocolate-croissant",
        "name": "Chocolate Croissant",
        "price": 5.49
      },
      {
        "id": "croissant",
        "name": "Croissant",
        "price": 3.99
      },
      {
        "id": "carrot-cake",
        "name": "Carrot cake",
        "price": 8.99
      },
      {
        "id": "tiramisu-cake",
        "name": "Tiramisu Cake",
        "price": 6.99
      },
      {
        "id": "pure-life-water",
        "name": "Pure life water",
        "price": 1.49
      },
      {
        "id": "fiji-water",
        "name": "Fiji Water",
        "price": 2.99
      },
      {
        "id": "biscoff-cookie",
        "name": "Biscoff Cookie",
        "price": 3.99
      },
      {
        "id": "m-m-cookie",
        "name": "M&M Cookie",
        "price": 3.99
      },
      {
        "id": "salted-caramel-latte",
        "name": "Salted Caramel Latte",
        "price": 7.75
      }
    ]
  }
];

export const allItems = menu.flatMap((c) => c.items);
export const findItem = (id: string) => allItems.find((i) => i.id === id)!;

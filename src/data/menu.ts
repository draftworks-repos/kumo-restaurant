import type { AssetKey } from './assets';

export type MenuCategory =
  | 'Nigiri'
  | 'Signature Rolls'
  | "Chef's Picks"
  | 'Hot Kitchen'
  | 'Cocktails'
  | 'Sake'
  | 'Starters';

export type DietaryType = 'veg' | 'seafood' | 'chicken';
export type SpiceLevel = 'mild' | 'medium' | 'hot';

export interface MenuItem {
  id: string;
  name: string;
  japaneseName: string;
  category: MenuCategory;
  description: string;
  price: number;
  assetKey: AssetKey;
  dietary: DietaryType;
  spice: SpiceLevel;
  pieces?: string;
  rating: number;
  isSampleRating: boolean;
  featuredOnHome?: boolean;
  chefSignature?: boolean;
}

export interface DiningExperience {
  id: 'classic' | 'imperial';
  name: string;
  subtitle: string;
  price: number;
  serving: string;
  description: string;
  included: string[];
  images: { assetKey: AssetKey; label: string }[];
}

export interface DiningEvent {
  id: string;
  title: string;
  subtitle: string;
  capacity: string;
  priceNote: string;
  description: string;
  highlights: string[];
  assetKey: AssetKey;
}

export const MENU_CATEGORIES: MenuCategory[] = [
  'Nigiri',
  'Signature Rolls',
  "Chef's Picks",
  'Hot Kitchen',
  'Cocktails',
  'Sake',
  'Starters',
];

export const MENU_ITEMS: MenuItem[] = [
  // Nigiri
  {
    id: 'nigiri-salmon',
    name: 'Aburi Salmon Nigiri',
    japaneseName: '炙りサーモン',
    category: 'Nigiri',
    description: 'Flame-kissed Atlantic salmon belly over warm red-vinegar shari, finished with brushed nikiri and a whisper of grated yuzu zest.',
    price: 780,
    assetKey: 'nigiri_salmon',
    dietary: 'seafood',
    spice: 'mild',
    pieces: '2 pcs',
    rating: 4.9,
    isSampleRating: true,
    featuredOnHome: true,
  },
  {
    id: 'nigiri-tuna',
    name: 'Akami Bluefin Nigiri',
    japaneseName: '赤身握り',
    category: 'Nigiri',
    description: 'Lean cured tuna loin rested overnight in aged soy, served with freshly grated wasabi root for a clean mineral finish.',
    price: 960,
    assetKey: 'nigiri_tuna',
    dietary: 'seafood',
    spice: 'mild',
    pieces: '2 pcs',
    rating: 4.9,
    isSampleRating: true,
    featuredOnHome: true,
  },
  {
    id: 'nigiri-prawn',
    name: 'Amaebi Sweet Prawn Nigiri',
    japaneseName: '甘エビ握り',
    category: 'Nigiri',
    description: 'Delicate poached tiger prawn tucked with shiso leaf and crowned with citrus sea salt and toasted sesame oil.',
    price: 740,
    assetKey: 'nigiri_prawn',
    dietary: 'seafood',
    spice: 'mild',
    pieces: '2 pcs',
    rating: 4.8,
    isSampleRating: true,
    featuredOnHome: true,
  },

  // Signature Rolls
  {
    id: 'roll-golden',
    name: 'Golden Ebi Cream Roll',
    japaneseName: '黄金海老ロール',
    category: 'Signature Rolls',
    description: 'Crisp prawn tempura and cooling cucumber wrapped in seasoned rice, draped with lightly seared golden cream glaze.',
    price: 1180,
    assetKey: 'roll_golden',
    dietary: 'seafood',
    spice: 'medium',
    pieces: '8 pcs',
    rating: 4.9,
    isSampleRating: true,
    featuredOnHome: true,
  },
  {
    id: 'roll-volcano',
    name: 'Volcano Baked Roll',
    japaneseName: '火山ロール',
    category: 'Signature Rolls',
    description: 'Warm baked crab and prawn salad cascaded over crisp maki, glazed with roasted chilli kewpie and scallion threads.',
    price: 1240,
    assetKey: 'roll_volcano',
    dietary: 'seafood',
    spice: 'hot',
    pieces: '8 pcs',
    rating: 4.8,
    isSampleRating: true,
    featuredOnHome: true,
    chefSignature: true,
  },
  {
    id: 'roll-dragon',
    name: 'Indigo Dragon Roll',
    japaneseName: '龍ロール',
    category: 'Signature Rolls',
    description: 'Tempura prawn heart cloaked in velvety avocado ribbons, glossy tare reduction, and crisp pearl rice puffs.',
    price: 1120,
    assetKey: 'roll_dragon',
    dietary: 'seafood',
    spice: 'mild',
    pieces: '8 pcs',
    rating: 4.9,
    isSampleRating: true,
    featuredOnHome: true,
  },
  {
    id: 'roll-salmon',
    name: 'Kumo Salmon Blossom Roll',
    japaneseName: 'サーモン花ロール',
    category: 'Signature Rolls',
    description: 'Chilled Norwegian salmon folded around avocado and crisp asparagus, dotted with black tobiko and micro herbs.',
    price: 1090,
    assetKey: 'roll_salmon',
    dietary: 'seafood',
    spice: 'mild',
    pieces: '8 pcs',
    rating: 4.8,
    isSampleRating: true,
    featuredOnHome: true,
  },
  {
    id: 'roll-tempura',
    name: 'Crispy Shrimp Tempura Roll',
    japaneseName: '海老天ロール',
    category: 'Signature Rolls',
    description: 'Lightly battered tiger shrimp, golden panko crunch, and ginger-chilli aioli balanced with crisp pickled daikon.',
    price: 980,
    assetKey: 'roll_tempura',
    dietary: 'seafood',
    spice: 'medium',
    pieces: '8 pcs',
    rating: 4.9,
    isSampleRating: true,
    chefSignature: true,
  },
  {
    id: 'roll-avocado',
    name: 'Garden Avocado Cream Roll',
    japaneseName: 'アボカドロール',
    category: 'Signature Rolls',
    description: 'Ripe Hass avocado, cucumber heart, and toasted white sesame rolled with delicate pickled kanpyo and yuzu mayo.',
    price: 820,
    assetKey: 'roll_avocado',
    dietary: 'veg',
    spice: 'mild',
    pieces: '8 pcs',
    rating: 4.7,
    isSampleRating: true,
    chefSignature: true,
  },

  // Chef's Picks
  {
    id: 'pick-sashimi',
    name: 'Seasonal Sashimi Moriawase',
    japaneseName: '刺身盛り合わせ',
    category: "Chef's Picks",
    description: 'Twelve hand-sliced cuts of the morning market catch arranged over chilled porcelain with daikon ribbons and fresh wasabi.',
    price: 2250,
    assetKey: 'sashimi_platter',
    dietary: 'seafood',
    spice: 'mild',
    pieces: '12 pcs',
    rating: 5.0,
    isSampleRating: true,
    featuredOnHome: true,
  },
  {
    id: 'pick-golden',
    name: 'Seared Golden Ebi Selection',
    japaneseName: '特選海老',
    category: "Chef's Picks",
    description: 'Our head chef’s signature warm-to-cool pairing: crisp tempura, creamy seared topping, and delicate citrus soy.',
    price: 1290,
    assetKey: 'roll_golden',
    dietary: 'seafood',
    spice: 'medium',
    pieces: '8 pcs',
    rating: 4.9,
    isSampleRating: true,
    featuredOnHome: true,
  },
  {
    id: 'pick-salmon-blossom',
    name: 'Smoked Sakura Salmon Maki',
    japaneseName: '桜サーモン',
    category: "Chef's Picks",
    description: 'Fresh salmon hand-rolled over seasoned Koshihikari rice, brightened with roe pearls and a silky ponzu dip.',
    price: 1150,
    assetKey: 'roll_salmon',
    dietary: 'seafood',
    spice: 'mild',
    pieces: '8 pcs',
    rating: 4.8,
    isSampleRating: true,
    featuredOnHome: true,
  },
  {
    id: 'pick-dragon',
    name: 'Dragon & Tuna Duet',
    japaneseName: '龍と鮪',
    category: "Chef's Picks",
    description: 'Four pieces of our Indigo Dragon alongside two pieces of aged bluefin nigiri for a complete counter tasting.',
    price: 1580,
    assetKey: 'roll_dragon',
    dietary: 'seafood',
    spice: 'medium',
    pieces: '6 pcs',
    rating: 4.9,
    isSampleRating: true,
    featuredOnHome: true,
  },

  // Hot Kitchen
  {
    id: 'hot-ramen',
    name: 'Tonkotsu Shoyu Ramen',
    japaneseName: '醤油ラーメン',
    category: 'Hot Kitchen',
    description: 'Twelve-hour aromatic broth poured over springy house noodles, soft marinated egg, charred corn, and fragrant scallion oil.',
    price: 890,
    assetKey: 'hot_ramen',
    dietary: 'chicken',
    spice: 'medium',
    rating: 4.8,
    isSampleRating: true,
    featuredOnHome: true,
  },
  {
    id: 'hot-gyoza',
    name: 'Pan-Seared Chicken Gyoza',
    japaneseName: '焼き餃子',
    category: 'Hot Kitchen',
    description: 'Lace-skirted dumplings stuffed with minced chicken, cabbage, and ginger, served with black-vinegar chilli dipping sauce.',
    price: 620,
    assetKey: 'hot_gyoza',
    dietary: 'chicken',
    spice: 'medium',
    pieces: '6 pcs',
    rating: 4.7,
    isSampleRating: true,
    featuredOnHome: true,
  },
  {
    id: 'hot-yakitori',
    name: 'Binchotan Chicken Yakitori',
    japaneseName: '焼き鳥',
    category: 'Hot Kitchen',
    description: 'Charcoal-grilled chicken thigh and leek skewers glazed in house sweet-soy tare, finished with toasted shichimi pepper.',
    price: 690,
    assetKey: 'hot_yakitori',
    dietary: 'chicken',
    spice: 'hot',
    pieces: '4 skewers',
    rating: 4.9,
    isSampleRating: true,
    featuredOnHome: true,
  },

  // Cocktails
  {
    id: 'drink-yuzu',
    name: 'Yuzu Blossom Spritz',
    japaneseName: '柚子スプリッツ',
    category: 'Cocktails',
    description: 'Bright Japanese yuzu juice shaken with botanical gin, white peach cordial, and crisp sparkling soda over hand-cut ice.',
    price: 760,
    assetKey: 'drink_yuzu',
    dietary: 'veg',
    spice: 'mild',
    rating: 4.8,
    isSampleRating: true,
    featuredOnHome: true,
  },
  {
    id: 'drink-sakura',
    name: 'Sakura Mist Highball',
    japaneseName: '桜ハイボール',
    category: 'Cocktails',
    description: 'Silky pickled cherry-blossom infusion lifted with crisp whisky, elderflower tonic, and a delicate rose-petal rim.',
    price: 820,
    assetKey: 'drink_sakura',
    dietary: 'veg',
    spice: 'mild',
    rating: 4.9,
    isSampleRating: true,
    featuredOnHome: true,
  },

  // Sake
  {
    id: 'drink-sake',
    name: 'Junmai Daiginjo Carafe',
    japaneseName: '純米大吟醸',
    category: 'Sake',
    description: 'Chilled small-batch sake brewed with polished Yamada Nishiki rice, offering notes of white melon, pear, and soft minerality.',
    price: 1650,
    assetKey: 'drink_sake',
    dietary: 'veg',
    spice: 'mild',
    rating: 4.9,
    isSampleRating: true,
    featuredOnHome: true,
  },
  {
    id: 'drink-sake-flight',
    name: 'Curated Sake Tasting Flight',
    japaneseName: '利き酒セット',
    category: 'Sake',
    description: 'Three 60ml pours spanning crisp dry Honjozo, floral Junmai Ginjo, and velvety unfiltered Nigori with tasting notes.',
    price: 1950,
    assetKey: 'drink_sake_flight',
    dietary: 'veg',
    spice: 'mild',
    rating: 4.9,
    isSampleRating: true,
    featuredOnHome: true,
  },

  // Starters
  {
    id: 'start-edamame',
    name: 'Sea Salt & Togarashi Edamame',
    japaneseName: '枝豆',
    category: 'Starters',
    description: 'Steamed young soybean pods tossed warm in flaky sea salt, sesame oil, and a bright hint of toasted chilli citrus.',
    price: 420,
    assetKey: 'start_edamame',
    dietary: 'veg',
    spice: 'medium',
    rating: 4.7,
    isSampleRating: true,
    featuredOnHome: true,
  },
  {
    id: 'start-miso',
    name: 'White Miso & Wakame Soup',
    japaneseName: '味噌汁',
    category: 'Starters',
    description: 'Comforting kombu dashi whisked with aged Kyoto white miso, silken tofu cubes, sea wakame, and fine scallions.',
    price: 380,
    assetKey: 'start_miso',
    dietary: 'veg',
    spice: 'mild',
    rating: 4.8,
    isSampleRating: true,
    featuredOnHome: true,
  },
  {
    id: 'start-salad',
    name: 'Sesame Goma Garden Salad',
    japaneseName: 'ごまサラダ',
    category: 'Starters',
    description: 'Crisp baby greens, cucumber ribbons, and cherry tomatoes dressed in freshly ground roasted sesame-ginger emulsion.',
    price: 540,
    assetKey: 'start_salad',
    dietary: 'veg',
    spice: 'mild',
    rating: 4.6,
    isSampleRating: true,
    featuredOnHome: true,
  },
];

export const INTERIOR_GALLERY: {
  id: string;
  assetKey: AssetKey;
  title: string;
  caption: string;
  heightClass: string;
}[] = [
  {
    id: 'room-dining',
    assetKey: 'room_dining',
    title: 'Main Porcelain Room',
    caption: 'Quiet sunlit seating with linen acoustics and warm cedar tables.',
    heightClass: 'h-64 md:h-80',
  },
  {
    id: 'room-counter',
    assetKey: 'room_counter',
    title: 'The Hinoki Counter',
    caption: 'Twelve intimate seats directly across from our sushi artisans.',
    heightClass: 'h-72 md:h-96',
  },
  {
    id: 'room-private',
    assetKey: 'room_private',
    title: 'Sakura Private Room',
    caption: 'Enclosed timber suite for celebratory dinners and tastings.',
    heightClass: 'h-56 md:h-72',
  },
  {
    id: 'story-table',
    assetKey: 'story_table',
    title: 'Evening Place Setting',
    caption: 'Hand-thrown stoneware plates curated for every seasonal course.',
    heightClass: 'h-64 md:h-88',
  },
  {
    id: 'story-room',
    assetKey: 'story_room',
    title: 'Lantern Courtyard',
    caption: 'Warm paper glow reflecting off indigo plaster after dusk.',
    heightClass: 'h-72 md:h-80',
  },
];

export const DINING_EXPERIENCES: DiningExperience[] = [
  {
    id: 'classic',
    name: 'Classic Experience',
    subtitle: 'An unhurried evening tasting curated for two guests.',
    price: 4500,
    serving: 'Per couple',
    description:
      'Step away from the rush of the city with a balanced six-course journey pairing delicate cold starters, market nigiri, and our warm kitchen favourites.',
    included: [
      'Two glasses of chilled sparkling wine or Sakura Mist mocktail',
      'White miso soup and warm sea-salt edamame welcome',
      'Chef’s platter of 14 signature rolls and seasonal nigiri',
      'Choice of pan-seared chicken gyoza or binchotan yakitori',
      'Matcha & black sesame dessert pairing for two',
    ],
    images: [
      { assetKey: 'exp_classic', label: 'Platter service' },
      { assetKey: 'exp_classic_2', label: 'Sparkling pour' },
      { assetKey: 'exp_classic_3', label: 'Nigiri course' },
    ],
  },
  {
    id: 'imperial',
    name: 'Imperial Experience',
    subtitle: 'Our flagship counter omakase led personally by the head chef.',
    price: 14000,
    serving: 'Per couple',
    description:
      'Reserved exclusively at the hinoki counter or private Sakura suite, each course is sliced, glazed, and handed directly to you at the peak of temperature.',
    included: [
      'Welcome vintage sparkling toast or curated Junmai Daiginjo carafe',
      'Twelve-piece seasonal sashimi & aged bluefin nigiri progression',
      'Chef-led warm course featuring truffle ramen broth & yakitori',
      'Signature Volcano, Dragon & Golden Ebi tasting trio',
      'Artisanal yuzu sorbet, matcha ceremony & keepsake menu card',
    ],
    images: [
      { assetKey: 'exp_imperial', label: 'Imperial table' },
      { assetKey: 'exp_imperial_2', label: 'Counter view' },
      { assetKey: 'exp_imperial_3', label: 'Final courses' },
    ],
  },
];

export const DINING_EVENTS: DiningEvent[] = [
  {
    id: 'private-dining',
    title: 'Private Suite Gatherings',
    subtitle: 'Intimate celebrations for 6 to 14 guests',
    capacity: '6 – 14 guests',
    priceNote: 'Custom menus from ₹3,200 / guest',
    description:
      'Host milestone dinners beneath soft washi lanterns in our enclosed Sakura room, with dedicated table service and custom printed keepsake menus.',
    highlights: [
      'Exclusive sound-buffered timber room',
      'Custom vegetarian, seafood, or chicken tasting menus',
      'Optional curated sake flight pairing',
    ],
    assetKey: 'room_private',
  },
  {
    id: 'omakase-counter',
    title: 'Chef’s Counter Evenings',
    subtitle: 'Monthly seasonal buyout for connoisseurs',
    capacity: 'Up to 12 guests',
    priceNote: 'From ₹6,500 / guest',
    description:
      'Reserve the entire hinoki counter for an interactive course-by-course presentation where our chefs narrate provenance, knife work, and ageing notes.',
    highlights: [
      'Live nigiri shaping and aburi finishing',
      'Direct pairing guidance with our beverage lead',
      'Seasonal market ingredients sourced to order',
    ],
    assetKey: 'room_counter',
  },
  {
    id: 'corporate-hosting',
    title: 'Executive Lunches & Hosting',
    subtitle: 'Quiet hospitality for teams and partners',
    capacity: '8 – 28 guests',
    priceNote: 'Lunch sets from ₹1,850 / guest',
    description:
      'Thoughtfully paced bento and shared platter service designed for focused conversation, effortless dietary accommodation, and prompt timing.',
    highlights: [
      'Pre-arranged dietary preferences with clear labelling',
      'Staggered course timing on your schedule',
      'Complimentary roasted green tea service',
    ],
    assetKey: 'room_dining',
  },
  {
    id: 'celebrations',
    title: 'Anniversaries & Birthdays',
    subtitle: 'Thoughtful table styling and dessert moments',
    capacity: '2 – 10 guests',
    priceNote: 'Classic & Imperial upgrades available',
    description:
      'Mark special dates with handwritten calligraphy cards, seasonal floral runners, and a celebratory dessert plate crafted fresh by our pastry kitchen.',
    highlights: [
      'Window or counter-edge preferred seating',
      'Hand-inked celebration message plate',
      'Flexible sparkling or non-alcoholic pairing',
    ],
    assetKey: 'exp_imperial',
  },
];

export const STORY_MILESTONES = [
  {
    year: '2018',
    title: 'First Broth & Rice Trials',
    detail: 'Months of testing Koshihikari hydration, aged red vinegar ratios, and twelve-hour kombu dashi in a quiet test kitchen.',
  },
  {
    year: '2020',
    title: 'Opening the Twelve-Seat Counter',
    detail: 'Kumo opened its doors with a single hinoki slab, ceramic plates fired by local potters, and a calm porcelain interior.',
  },
  {
    year: '2023',
    title: 'The Sakura Private Suite',
    detail: 'Expanded next door to welcome private tastings, sake discovery evenings, and unhurried family celebrations.',
  },
  {
    year: '2026',
    title: 'Seasonal Market Menu',
    detail: 'Today every roll, nigiri, and hot bowl evolves quarterly around coastal catches, citrus harvests, and fresh herbs.',
  },
];

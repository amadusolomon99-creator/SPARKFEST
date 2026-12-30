export const IMAGES = {
  heroEvent: '/src/assets/images/hero_grand_event_1798539122329.jpg',
  heroEventGallery: '/assets/aistudio/Make_it_high_quality_7aab2975_1__e1b280b5.jpg',
  cateringSpread: '/assets/aistudio/Edit_colors_and_add_objects_ae3cff66_1__9d61db37.jpg',
  cateringSpreadGallery: '/assets/aistudio/Edit_colors_and_add_objects_c22da080_1__c27186b2.jpg',
  smallChops: '/src/assets/images/small_chops_platter_1798539121990.jpg',
  cakesBakery: '/src/assets/images/wedding_birthday_cake_1798539122364.jpg',
  dessertsSweets: '/src/assets/images/dessert_sweet_table_1798539123238.jpg',
  dessertsSweetsSection: '/src/assets/images/dessert_table_african_bg_1798544675754.jpg',
  entertainment: '/assets/aistudio/1000025741.jpg_9f3f446b_1__eafab7bd.jpg',
  entertainmentGallery: '/assets/aistudio/1000025570.jpg_40f3d049_1__7f9af08a.jpg',
  decorVenue: '/src/assets/images/decor_venue_hd_1798545380881.jpg',
} as const;

export const HERO_VIDEO = '/assets/aistudio/Untitled_Scene_12-29_23_03_50_20261229085607_27394bf9.mp4';

export interface MenuHighlight {
  id: string;
  category: 'Main Dishes' | 'Finger Foods' | 'Refreshments' | 'Pastries';
  title: string;
  description: string;
  occasions: string;
}

export const CATERING_MENU: MenuHighlight[] = [
  {
    id: 'cat-1',
    category: 'Main Dishes',
    title: 'Signature Smoky Jollof & Fried Rice Bar',
    description: 'Slow-cooked celebration rice paired with herb-grilled chicken, peppered beef, caramelized plantain, and crisp garden slaw.',
    occasions: 'Weddings · Galas · Anniversaries',
  },
  {
    id: 'cat-2',
    category: 'Main Dishes',
    title: 'Continental Carving & Banquet Station',
    description: 'Garlic-rosemary roasted meats, saffron pilaf, buttered seasonal vegetables, and warm artisan dinner rolls.',
    occasions: 'Corporate Dinners · Black-Tie Events',
  },
  {
    id: 'cat-3',
    category: 'Main Dishes',
    title: 'Heritage Soups & Traditional Feasts',
    description: 'Rich egusi, efo riro, and seafood okra prepared to order with assorted proteins and freshly pounded sides.',
    occasions: 'Traditional Weddings · Milestones',
  },
  {
    id: 'cat-4',
    category: 'Finger Foods',
    title: 'Artisan Canapés & Grazing Platters',
    description: 'Bite-sized smoked chicken skewers, mini bruschetta, savory tartlets, stuffed sliders, and peppered seafood bites.',
    occasions: 'Cocktail Hours · Launches',
  },
  {
    id: 'cat-5',
    category: 'Finger Foods',
    title: 'Executive Breakfast & Brunch Boards',
    description: 'Warm croissants, savory breakfast wraps, seasonal fruit skewers, honey yogurt parfaits, and freshly baked scones.',
    occasions: 'Conferences · Bridal Showers',
  },
  {
    id: 'cat-6',
    category: 'Refreshments',
    title: 'Botanical Mocktails & Fresh Juice Bar',
    description: 'House-brewed hibiscus zobo with pineapple-ginger, citrus mint coolers, sparkling berry spritzers, and chilled infused waters.',
    occasions: 'All Celebrations · Day Events',
  },
  {
    id: 'cat-7',
    category: 'Pastries',
    title: 'Warm Banquet Pastry Assortment',
    description: 'Buttery sausage rolls, flaky chicken pies, spiced meat pies, and mini quiches baked fresh on the morning of your event.',
    occasions: 'Birthdays · Office Retreats',
  },
  {
    id: 'cat-8',
    category: 'Refreshments',
    title: 'Coffee, Tea & Dessert Pairing Service',
    description: 'Small-batch brewed coffee, herbal infusions, iced lattes, and spiced chai poured alongside bite-sized sweet pastries.',
    occasions: 'Corporate Summits · Receptions',
  },
];

export interface SmallChopItem {
  name: string;
  description: string;
  style: string;
}

export const SMALL_CHOPS_ITEMS: SmallChopItem[] = [
  {
    name: 'Crispy Samosas',
    description: 'Golden hand-folded pastry triangles filled with warmly spiced minced beef or savory garden vegetables.',
    style: 'Beef · Chicken · Vegetable',
  },
  {
    name: 'Crunchy Spring Rolls',
    description: 'Light, crisp golden wrappers packed with shredded cabbage, carrots, sweet peppers, and herbs.',
    style: 'Classic Veg · Sweet Chili Dip',
  },
  {
    name: 'Fluffy Puff-Puff',
    description: 'Warm, pillowy Nigerian sweet dough balls lightly dusted with cinnamon sugar or classic glaze.',
    style: 'Classic · Cinnamon · Coconut',
  },
  {
    name: 'Flaky Meat Pies',
    description: 'Rich buttery shortcrust filled with seasoned diced beef, tender potatoes, and sweet carrots.',
    style: 'Baked Fresh Daily',
  },
  {
    name: 'Golden Sausage Rolls',
    description: 'Melt-in-your-mouth laminated pastry wrapped around savory herb-seasoned sausage filling.',
    style: 'Party Mini · Full Size',
  },
  {
    name: 'Glazed Chicken Wings',
    description: 'Juicy grilled or crispy wings tossed in smoky honey-pepper, barbecue, or sweet chili glaze.',
    style: 'Mild · Smoky · Extra Spicy',
  },
  {
    name: 'Gizzard Dodo Skewers',
    description: 'Caramelized sweet fried plantain and tender spiced gizzard tossed with bell peppers and onions.',
    style: 'Signature Crowd Favorite',
  },
  {
    name: 'Sweet Plantain Mosa',
    description: 'Soft ripened plantain fritters with a delicate hint of ginger, nutmeg, and warm golden crust.',
    style: 'Vegetarian Friendly',
  },
];

export interface SmallChopPackage {
  id: string;
  name: string;
  serves: string;
  contents: string[];
  featured?: boolean;
}

export const SMALL_CHOPS_PACKAGES: SmallChopPackage[] = [
  {
    id: 'sc-essential',
    name: 'Essential Tray',
    serves: 'Serves 15 – 20 guests',
    contents: [
      '25 Samosas & 25 Spring Rolls',
      '50 Fluffy Puff-Puff',
      '20 Mini Meat Pies',
      '20 Glazed Chicken Wings',
      '2 House Dipping Sauces',
    ],
  },
  {
    id: 'sc-party',
    name: 'Celebration Party Pack',
    serves: 'Serves 40 – 50 guests',
    featured: true,
    contents: [
      '60 Samosas & 60 Spring Rolls',
      '120 Cinnamon Puff-Puff',
      '40 Mini Meat Pies & 40 Sausage Rolls',
      '50 Glazed Spicy Chicken Wings',
      '25 Gizzard Dodo Skewers',
    ],
  },
  {
    id: 'sc-corporate',
    name: 'Corporate Box Set',
    serves: '25 Individual Boxes',
    contents: [
      '2 Samosas & 2 Spring Rolls per box',
      '4 Puff-Puff & 1 Mini Meat Pie',
      '2 Glazed Wings & Dip Cup',
      'Custom Branded Ribbon & Label',
      'Ready for Boardrooms & Launches',
    ],
  },
  {
    id: 'sc-grand',
    name: 'Grand Banquet Spread',
    serves: 'Serves 100 – 120 guests',
    contents: [
      '130 Samosas & 130 Spring Rolls',
      '250 Classic & Spiced Puff-Puff',
      '100 Meat Pies & 100 Sausage Rolls',
      '120 Chicken Wings & 60 Mosa',
      'On-Site Platter Styling Included',
    ],
  },
];

export interface CakeCategory {
  title: string;
  detail: string;
  leadTime: string;
}

export const CAKE_CATEGORIES: CakeCategory[] = [
  {
    title: 'Tiered Wedding Cakes',
    detail: 'Architectural 2-to-5-tier creations finished in smooth Swiss meringue buttercream, textured fondant, pressed florals, or gold leaf.',
    leadTime: '4–8 weeks notice',
  },
  {
    title: 'Birthday & Milestone Cakes',
    detail: 'Vibrant, joyful cakes tailored for kids, milestone adults, and surprise celebrations with custom themes and handcrafted toppers.',
    leadTime: '5–7 days notice',
  },
  {
    title: 'Custom Sculpted & Branded Cakes',
    detail: 'Bespoke corporate launch cakes, monogrammed anniversary centerpieces, and sculptural designs crafted to match your palette.',
    leadTime: '1–2 weeks notice',
  },
  {
    title: 'Cupcakes & Artisanal Pastries',
    detail: 'Velvet cupcakes, fruit danishes, laminated croissants, mini bundts, and tea cakes baked fresh for dessert tables and gifting.',
    leadTime: '3 days notice',
  },
];

export const CAKE_FLAVORS = [
  'Vanilla Bean & Berry Compote',
  'Rich Belgian Chocolate Fudge',
  'Red Velvet & Cream Cheese',
  'Salted Caramel & Hazelnut',
  'Coconut Lime & White Chocolate',
  'Lemon Elderflower',
  'Classic Spiced Fruitcake',
  'Marble Swirl',
];

export interface SweetTreat {
  title: string;
  description: string;
  idealFor: string;
}

export const SWEET_TREATS: SweetTreat[] = [
  {
    title: 'Luxury Dessert Gift Boxes',
    description: 'Ribbon-tied keepsake boxes packed with macarons, dark chocolate brownies, truffles, and custom iced cookies.',
    idealFor: 'Birthdays · Client Gifting',
  },
  {
    title: 'Decorated Sugar Cookies',
    description: 'Crisp buttery cookies hand-piped in royal icing with floral motifs, names, monograms, or event logos.',
    idealFor: 'Weddings · Brand Events',
  },
  {
    title: 'Gourmet Glazed Doughnuts',
    description: 'Brioche ring doughnuts dipped in raspberry glaze, dark chocolate ganache, crushed pistachios, and dried rose petals.',
    idealFor: 'Dessert Tables · Brunches',
  },
  {
    title: 'Fudgy Espresso Brownies',
    description: 'Dense single-origin cocoa squares finished with flaky sea salt, gold leaf, or toasted pecan praline.',
    idealFor: 'Dinner Parties · Office Treats',
  },
  {
    title: 'Candy & Sweet Arrangements',
    description: 'Color-coordinated apothecary jars, tiered sweet displays, dipped pretzels, cake pops, and marshmallow towers.',
    idealFor: 'Kids Parties · Showers',
  },
  {
    title: 'Corporate Treat Hampers',
    description: 'Curated sweet and savory snack boxes customized with your brand palette, thank-you cards, and bulk delivery.',
    idealFor: 'Staff Appreciation · Holidays',
  },
];

export interface DecorCapability {
  index: string;
  title: string;
  description: string;
}

export const DECOR_CAPABILITIES: DecorCapability[] = [
  {
    index: '01.',
    title: 'Organic Balloon Installations',
    description: 'Sculptural arches, entry garlands, and ceiling clusters color-matched to your event palette with subtle matte and pearl textures.',
  },
  {
    index: '02.',
    title: 'Banners, Backdrops & Photo Walls',
    description: 'Custom event banners, fabricated floral walls, arched monolith panels, personalized signage, and draped stage surrounds built for lasting photographs.',
  },
  {
    index: '03.',
    title: 'Fresh Floral Arrangements',
    description: 'Lush dining centerpieces, bridal bouquets, aisle runners, and hanging botanical installations combining seasonal blooms and greenery.',
  },
  {
    index: '04.',
    title: 'Luxury Table Settings',
    description: 'Layered table linens, charger plates, crystal glassware, gold or matte flatware, tapered candles, and printed place menus.',
  },
  {
    index: '05.',
    title: 'Themed Styling & Concepts',
    description: 'Cohesive creative direction for garden soirées, black-tie galas, cultural ceremonies, children’s wonderlands, and milestone dinners.',
  },
  {
    index: '06.',
    title: 'Full Venue Beautification',
    description: 'Complete spatial transformation including ceiling drapery, aisle carpeting, lounge seating vignettes, and ambient room lighting.',
  },
];

export interface EntertainmentOption {
  index: string;
  title: string;
  description: string;
  includes: string;
}

export const ENTERTAINMENT_OPTIONS: EntertainmentOption[] = [
  {
    index: '01.',
    title: 'Event DJs & Curated Sound',
    description: 'Experienced open-format DJs who read the room seamlessly across Afrobeats, R&B, soul, highlife, pop, classics, and dancefloor anthems.',
    includes: 'DJ Console · Playlists · Floor Transition',
  },
  {
    index: '02.',
    title: 'Live Vocalists & Bands',
    description: 'Soulful acoustic duos for cocktail hours, saxophonists, string ensembles, and energetic full party bands for unforgettable receptions.',
    includes: 'Solo · Quartet · Full Band',
  },
  {
    index: '03.',
    title: 'Engaging MCs & Hosts',
    description: 'Articulate, warm, and well-paced masters of ceremony who guide every toast, entrance, game, and tribute right on schedule.',
    includes: 'Program Flow · Crowd Energy',
  },
  {
    index: '04.',
    title: 'Dancers & Cultural Performances',
    description: 'Choreographed contemporary dance troops, traditional troupe entrances, and surprise reception flash performances.',
    includes: 'Custom Choreography · Costumes',
  },
  {
    index: '05.',
    title: 'Concert Audio & Wireless Mics',
    description: 'Crystal-clear line-array speakers, subwoofers, wireless lapel and handheld microphones, and dedicated sound engineering.',
    includes: 'Full Soundcheck · On-Site Tech',
  },
  {
    index: '06.',
    title: 'Stage Lighting & Atmosphere',
    description: 'Warm uplighting, pin-spotting for cakes and florals, intelligent dancefloor washes, and soft indoor cold-spark accents.',
    includes: 'DMX Control · Venue Mood Design',
  },
];

export interface ServiceCardData {
  id: string;
  index: string;
  title: string;
  description: string;
  highlights: string;
}

export const CORE_SERVICES: ServiceCardData[] = [
  {
    id: 'Event Catering',
    index: '01.',
    title: 'Event Catering',
    description: 'Full-service buffet, plated, and live-station menus combining rich heritage classics and modern continental dishes.',
    highlights: 'Weddings · Corporate · Private Dining',
  },
  {
    id: 'Small Chops',
    index: '02.',
    title: 'Small Chops',
    description: 'Crispy samosas, spring rolls, fluffy puff-puff, meat pies, sausage rolls, glazed wings, and crowd-favorite platters.',
    highlights: 'Party Trays · Individual Boxes',
  },
  {
    id: 'Custom Cakes & Baking',
    index: '03.',
    title: 'Custom Cakes & Baking',
    description: 'Tiered wedding cakes, custom birthday centerpieces, cupcakes, and morning-fresh pastries tailored to your theme.',
    highlights: 'Bespoke Designs · Freshly Baked',
  },
  {
    id: 'Snack Decoration',
    index: '04.',
    title: 'Snack Decoration',
    description: 'Elevated visual styling for party snacks, grazing boards, ribbon-wrapped favors, and branded presentation boxes.',
    highlights: 'Themed Styling · Gift Ready',
  },
  {
    id: 'Desserts & Sweets',
    index: '05.',
    title: 'Desserts & Sweets',
    description: 'Glazed doughnuts, fudgy brownies, royal-iced cookies, macarons, candy displays, and curated sweet tables.',
    highlights: 'Events · Hampers · Gifting',
  },
  {
    id: 'Event Decoration',
    index: '06.',
    title: 'Event Decoration',
    description: 'Organic balloon styling, floral installations, custom backdrops, signage, and cohesive celebration themes.',
    highlights: 'Indoor · Outdoor · Marquee',
  },
  {
    id: 'Venue Beautification',
    index: '07.',
    title: 'Venue Beautification',
    description: 'End-to-end transformation with ceiling draping, table settings, lounge corners, candlelit accents, and floral aisles.',
    highlights: 'Concept to Breakdown',
  },
  {
    id: 'Entertainment & Sound',
    index: '08.',
    title: 'Entertainment & Sound',
    description: 'DJs, live singers, saxophonists, dancers, charismatic MCs, concert sound engineering, and ambient lighting.',
    highlights: 'Stage · Audio · Live Acts',
  },
  {
    id: 'Complete Event Package',
    index: '09.',
    title: 'Complete Event Packages',
    description: 'One dedicated production team uniting food, cake, sweets, decor, and entertainment under one seamless timeline.',
    highlights: 'Single Point of Contact',
  },
  {
    id: 'Banners Decorations',
    index: '10.',
    title: 'Banners Decorations',
    description: 'Custom-printed welcome banners, milestone flex backdrops, step-and-repeat media walls, and styled banner framing for every celebration.',
    highlights: 'Indoor · Outdoor · Branded',
  },
];

export type GalleryCategory =
  | 'All'
  | 'Food & Catering'
  | 'Small Chops'
  | 'Cakes & Desserts'
  | 'Decor & Venues'
  | 'Entertainment';

export interface GalleryItem {
  id: string;
  category: Exclude<GalleryCategory, 'All'>;
  title: string;
  subtitle: string;
  eventType: string;
  image: string;
  imagePosition?: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    category: 'Decor & Venues',
    title: 'White & Gold Wedding Reception Hall',
    subtitle: 'Draped floral stage backdrop, sweetheart table, gold hoop cake arch, tall white rose centerpieces, and gold-sashed banquet seating.',
    eventType: 'Wedding Reception',
    image: IMAGES.heroEventGallery,
    imagePosition: 'object-center',
  },
  {
    id: 'gal-2',
    category: 'Food & Catering',
    title: 'Draped Celebration Banquet & Dessert Table',
    subtitle: 'Styled catering spread with sliders, croissants, rice bowls, pink frosted cake, fresh florals, crystal chandelier, and blush balloons.',
    eventType: 'Anniversary Gala',
    image: IMAGES.cateringSpreadGallery,
    imagePosition: 'object-center',
  },
  {
    id: 'gal-3',
    category: 'Small Chops',
    title: 'Signature Party Platter Spread',
    subtitle: 'Hand-folded samosas, crisp spring rolls, puff-puff, meat pies, sausage rolls, and honey-pepper wings.',
    eventType: 'Milestone Birthday',
    image: IMAGES.smallChops,
    imagePosition: 'object-center',
  },
  {
    id: 'gal-4',
    category: 'Cakes & Desserts',
    title: 'Pressed Floral Three-Tier Cake',
    subtitle: 'Vanilla bean buttercream finished with edible flowers, figs, gold leaf, and matching bakery cupcakes.',
    eventType: 'Garden Wedding',
    image: IMAGES.cakesBakery,
    imagePosition: 'object-center',
  },
  {
    id: 'gal-5',
    category: 'Cakes & Desserts',
    title: 'Boutique Sweet Table & Gift Boxes',
    subtitle: 'Glazed berry doughnuts, dark chocolate brownies, floral sugar cookies, macarons, and ribbon boxes.',
    eventType: 'Bridal Shower',
    image: IMAGES.dessertsSweets,
    imagePosition: 'object-center',
  },
  {
    id: 'gal-6',
    category: 'Entertainment',
    title: 'Live Vocal Ensemble & Concert Stage',
    subtitle: 'Four-piece live vocal performance in vibrant attire under warm brick stage lighting, amber spotlights, and full concert sound.',
    eventType: 'Gala & Live Show',
    image: IMAGES.entertainmentGallery,
    imagePosition: 'object-center',
  },
];

export interface EventPackage {
  id: string;
  name: string;
  category: string;
  guestScale: string;
  description: string;
  inclusions: string[];
  servicesToSelect: string[];
  featured?: boolean;
}

export const EVENT_PACKAGES: EventPackage[] = [
  {
    id: 'pkg-birthday',
    name: 'Signature Birthday',
    category: 'Birthdays & Milestones',
    guestScale: 'Up to 40 guests',
    description: 'Everything you need for an effortless, vibrant birthday celebration with zero kitchen stress.',
    inclusions: [
      'Catering menu (2 mains, sides & drinks)',
      'Celebration small chops platter spread',
      'Custom 2-tier themed birthday cake',
      'Organic balloon arch, banner & backdrop styling',
      '3-hour event DJ & sound setup',
    ],
    servicesToSelect: ['Event Catering', 'Small Chops', 'Custom Cakes & Baking', 'Event Decoration', 'Banners Decorations', 'Entertainment & Sound'],
  },
  {
    id: 'pkg-wedding',
    name: 'Royal Wedding Collection',
    category: 'Weddings & Receptions',
    guestScale: 'Up to 150 guests',
    description: 'Our signature end-to-end wedding production combining culinary artistry, grand styling, and live music.',
    inclusions: [
      'Full banquet catering & cocktail canapés',
      'Small chops trays & dessert table display',
      'Custom 3–4 tier wedding centerpiece cake',
      'Complete venue beautification & florals',
      'MC, DJ, live vocalist & concert lighting',
    ],
    servicesToSelect: ['Complete Event Package', 'Event Catering', 'Custom Cakes & Baking', 'Venue Beautification', 'Entertainment & Sound'],
    featured: true,
  },
  {
    id: 'pkg-corporate',
    name: 'Executive Corporate',
    category: 'Corporate Events & Launches',
    guestScale: 'Up to 80 guests',
    description: 'Polished hospitality, branded refreshments, and crisp audiovisual execution for conferences and galas.',
    inclusions: [
      'Executive buffet or plated lunch service',
      'Individual branded small chops & pastry boxes',
      'Refreshment station (coffee, tea & coolers)',
      'Branded banners, stage backdrop & floral accents',
      'Sound engineering, wireless mics & ambient DJ',
    ],
    servicesToSelect: ['Event Catering', 'Small Chops', 'Event Decoration', 'Banners Decorations', 'Entertainment & Sound'],
  },
  {
    id: 'pkg-party',
    name: 'Private Soirée & Party',
    category: 'House & Garden Parties',
    guestScale: 'Up to 60 guests',
    description: 'Ideal for anniversaries, housewarmings, graduations, and lively evening gatherings.',
    inclusions: [
      'Crowd-pleasing buffet & grilled station',
      'Generous small chops & gizzard dodo trays',
      'Cupcake tower & glazed doughnut platter',
      'Warm lighting & styled dining tables',
      '5-hour DJ set with wireless microphone',
    ],
    servicesToSelect: ['Event Catering', 'Small Chops', 'Desserts & Sweets', 'Entertainment & Sound'],
  },
  {
    id: 'pkg-dessert',
    name: 'Patisserie & Sweet Table',
    category: 'Dessert Tables & Gifting',
    guestScale: 'Up to 50 guests',
    description: 'A show-stopping curated table filled with handcrafted decorated snacks, cakes, and take-home treats.',
    inclusions: [
      'Custom celebration cake centerpiece',
      '24 decorated floral or themed cookies',
      '24 gourmet glazed doughnuts & brownies',
      '20 mini cupcakes & macaron tower',
      'Full riser styling, florals & signage',
    ],
    servicesToSelect: ['Custom Cakes & Baking', 'Snack Decoration', 'Desserts & Sweets'],
  },
  {
    id: 'pkg-decor-music',
    name: 'Atmosphere & Sound',
    category: 'Decor & Entertainment',
    guestScale: 'Flexible Venue Size',
    description: 'Transform any hall, marquee, or garden into an unforgettable experience with styling and live energy.',
    inclusions: [
      'Custom banner, backdrop & organic balloon design',
      'Fresh floral centerpieces for up to 12 tables',
      'Architectural uplighting & stage wash',
      'Experienced DJ & professional MC',
      'Live saxophone cocktail hour set',
    ],
    servicesToSelect: ['Event Decoration', 'Banners Decorations', 'Venue Beautification', 'Entertainment & Sound'],
  },
];

export const CONTACT_INFO = {
  phone: '08083663052',
  phoneHref: 'tel:08083663052',
  whatsappNumber: '2348083663052',
  whatsappDisplay: '08083663052',
  email: 'amadusolomon99@gmail.com',
  location: 'Lagos, Nigeria',
  hours: 'Mon – Sat: 8:00 AM – 7:00 PM · Events 7 Days',
};

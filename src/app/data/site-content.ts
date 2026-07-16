export interface ProductItem {
  id: number;
  name: string;
  category: string;
  description: string;
  image: string;
  featured?: boolean;
}

export interface GalleryItem {
  id: number;
  title: string;
  image: string;
  alt: string;
}

export interface TestimonialItem {
  name: string;
  role: string;
  quote: string;
}

export interface HighlightItem {
  title: string;
  description: string;
}

export interface CategoryItem {
  title: string;
  description: string;
  icon: string;
}

export const featuredProducts: ProductItem[] = [
  {
    id: 1,
    name: 'Golden Butter Cookies',
    category: 'Cookies',
    description: 'Buttery, crisp, and delicately glazed for gifting and everyday indulgence.',
    image: 'images/product-cookies.svg',
    featured: true
  },
  {
    id: 2,
    name: 'Honey Almond Dry Cake',
    category: 'Dry Cakes',
    description: 'A rich dry cake with toasted almond notes and a comforting crumb.',
    image: 'images/product-dry-cake.svg',
    featured: true
  },
  {
    id: 3,
    name: 'Classic Masala Rusks',
    category: 'Rusks',
    description: 'Crunchy, aromatic, and designed to pair beautifully with tea or coffee.',
    image: 'images/product-rusks.svg',
    featured: true
  }
];

export const allProducts: ProductItem[] = [
  ...featuredProducts,
  {
    id: 4,
    name: 'Crispy Cheese Wafers',
    category: 'Wafers',
    description: 'Light and savory crisps crafted for irresistible snacking moments.',
    image: 'images/product-wafers.svg'
  },
  {
    id: 5,
    name: 'Spiced Snack Mix',
    category: 'Snacks',
    description: 'A vibrant blend of crunchy bites with bold, balanced flavors.',
    image: 'images/product-snacks.svg'
  },
  {
    id: 6,
    name: 'Signature Gift Pack',
    category: 'Gift Packs',
    description: 'A premium collection of favorites wrapped for celebrations and executive gifting.',
    image: 'images/product-gift-pack.svg'
  }
];

export const categoryCards: CategoryItem[] = [
  {
    title: 'Cookies',
    description: 'Buttery classics and festive favorites made for every table.',
    icon: 'bi-cookie'
  },
  {
    title: 'Dry Cakes',
    description: 'Rich, sliceable treats with comforting texture and elegant flavor.',
    icon: 'bi-basket3-fill'
  },
  {
    title: 'Rusks',
    description: 'Crunchy, aromatic staples with timeless tea-time appeal.',
    icon: 'bi-cup-hot-fill'
  },
  {
    title: 'Gifting',
    description: 'Curated assortments for celebrations, hospitality, and premium touchpoints.',
    icon: 'bi-gift-fill'
  }
];

export const whyChooseUs: HighlightItem[] = [
  {
    title: 'Crafted with care',
    description: 'Every batch is prepared with premium ingredients and a watchful eye for consistency.'
  },
  {
    title: 'Freshly baked quality',
    description: 'We combine traditional methods with modern production standards for exceptional freshness.'
  },
  {
    title: 'Trusted by families',
    description: 'Our products bring warmth to homes, offices, and celebrations across the region.'
  }
];

export const testimonials: TestimonialItem[] = [
  {
    name: 'Meera S.',
    role: 'Corporate gifting client',
    quote: 'The packaging feels luxurious, and the flavors are consistently remarkable. Our clients love them.'
  },
  {
    name: 'Rohit K.',
    role: 'Retail partner',
    quote: 'Nidhi Delights has become our most requested premium snack range for festive stocking.'
  },
  {
    name: 'Anita P.',
    role: 'Home baker',
    quote: 'They taste like comfort, tradition, and celebration all at once. Truly special.'
  }
];

export const galleryItems: GalleryItem[] = [
  { id: 1, title: 'Artisan cookie trays', image: 'images/gallery-1.svg', alt: 'Artisan cookie trays arranged in warm light' },
  { id: 2, title: 'Premium snack display', image: 'images/gallery-2.svg', alt: 'Premium snack assortment on a styled table' },
  { id: 3, title: 'Festival gift packs', image: 'images/gallery-3.svg', alt: 'Gift packs for festive occasions' },
  { id: 4, title: 'Baking craft', image: 'images/gallery-4.svg', alt: 'Bakery craft and finishing touches' },
  { id: 5, title: 'Tea-time assortment', image: 'images/gallery-5.svg', alt: 'Tea-time snacks and biscuits on a wooden board' },
  { id: 6, title: 'Signature packaging', image: 'images/gallery-6.svg', alt: 'Elegant product packaging preview' }
];

export const aboutHighlights = [
  {
    title: 'Our Story',
    description: 'Nidhi Delights began with a simple promise: to create indulgent treats that honor tradition while elevating the everyday.'
  },
  {
    title: 'Mission',
    description: 'To deliver premium snacks and cookies that offer delight, quality, and memorable moments in every bite.'
  },
  {
    title: 'Vision',
    description: 'To become a globally admired household brand known for craftsmanship, trust, and exceptional taste.'
  }
];

export const values = [
  'Quality commitment at every stage',
  'Manufacturing excellence with modern controls',
  'Ethical sourcing and customer-first service',
  'Warm hospitality shaped into every product'
];

export const contactDetails = {
  address: '12, Heritage Avenue, Industrial Estate, Mumbai, India',
  phone: '+91 98765 43210',
  email: 'hello@nidhidelights.com',
  whatsapp: 'https://wa.me/919876543210',
  socials: [
    { label: 'Instagram', url: 'https://instagram.com', icon: 'bi-instagram' },
    { label: 'Facebook', url: 'https://facebook.com', icon: 'bi-facebook' },
    { label: 'LinkedIn', url: 'https://linkedin.com', icon: 'bi-linkedin' }
  ]
};

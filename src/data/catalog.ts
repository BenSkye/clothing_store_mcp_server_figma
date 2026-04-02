export type CatalogProduct = {
  slug: string;
  name: string;
  price: number;
  originalPrice?: number;
  discount?: string;
  rating: number;
  imageTone: 'warm' | 'cool' | 'neutral' | 'ink' | 'rose' | 'olive' | 'denim';
  category: 'casual' | 'formal' | 'party' | 'gym';
};

export const catalogProducts: CatalogProduct[] = [
  {
    slug: 'gradient-graphic-t-shirt',
    name: 'Gradient Graphic T-shirt',
    price: 145,
    rating: 3.5,
    imageTone: 'cool',
    category: 'casual'
  },
  {
    slug: 'polo-with-tipping-details',
    name: 'Polo with Tipping Details',
    price: 180,
    rating: 4.5,
    imageTone: 'rose',
    category: 'casual'
  },
  {
    slug: 'black-striped-t-shirt',
    name: 'Black Striped T-shirt',
    price: 120,
    originalPrice: 150,
    discount: '-30%',
    rating: 5,
    imageTone: 'neutral',
    category: 'casual'
  },
  {
    slug: 'skinny-fit-jeans',
    name: 'Skinny Fit Jeans',
    price: 240,
    originalPrice: 260,
    discount: '-20%',
    rating: 3.5,
    imageTone: 'denim',
    category: 'casual'
  },
  {
    slug: 'checkered-shirt',
    name: 'Checkered Shirt',
    price: 180,
    rating: 4.5,
    imageTone: 'ink',
    category: 'casual'
  },
  {
    slug: 'sleeve-striped-t-shirt',
    name: 'Sleeve Striped T-shirt',
    price: 130,
    originalPrice: 160,
    discount: '-30%',
    rating: 4.5,
    imageTone: 'warm',
    category: 'casual'
  },
  {
    slug: 'vertical-striped-shirt',
    name: 'Vertical Striped Shirt',
    price: 212,
    originalPrice: 232,
    discount: '-20%',
    rating: 5,
    imageTone: 'olive',
    category: 'casual'
  },
  {
    slug: 'courage-graphic-t-shirt',
    name: 'Courage Graphic T-shirt',
    price: 145,
    rating: 4,
    imageTone: 'warm',
    category: 'casual'
  },
  {
    slug: 'loose-fit-bermuda-shorts',
    name: 'Loose Fit Bermuda Shorts',
    price: 80,
    rating: 3,
    imageTone: 'denim',
    category: 'casual'
  },
  {
    slug: 'one-life-graphic-t-shirt',
    name: 'One Life Graphic T-shirt',
    price: 260,
    originalPrice: 300,
    discount: '-40%',
    rating: 4.5,
    imageTone: 'olive',
    category: 'casual'
  }
];

export const reviewItems = [
  {
    name: 'Samantha D.',
    rating: 5,
    text: 'I absolutely love this t-shirt. The design is unique and the fabric feels so comfortable. As a fellow designer, I appreciate the attention to detail.',
    date: 'Posted on August 14, 2023'
  },
  {
    name: 'Alex M.',
    rating: 5,
    text: 'The t-shirt exceeded my expectations. The colors are vibrant and the print quality is top-notch. Being a UI/UX designer myself, I am quite picky about aesthetics.',
    date: 'Posted on August 15, 2023'
  },
  {
    name: 'Ethan R.',
    rating: 5,
    text: 'This t-shirt is a must-have for anyone who appreciates good design. The fit is perfect and I can see the designer touch in every aspect.',
    date: 'Posted on August 16, 2023'
  },
  {
    name: 'Olivia P.',
    rating: 5,
    text: 'As a UI/UX enthusiast, I value simplicity and functionality. This t-shirt not only represents those principles but also feels great to wear.',
    date: 'Posted on August 17, 2023'
  },
  {
    name: 'Liam K.',
    rating: 5,
    text: 'A fusion of comfort and creativity. The fabric is soft, and the design speaks volumes about the designer skill.',
    date: 'Posted on August 18, 2023'
  },
  {
    name: 'Ava H.',
    rating: 5,
    text: 'I am not just wearing a t-shirt; I am wearing a piece of design philosophy. The details make this shirt a conversation starter.',
    date: 'Posted on August 19, 2023'
  }
] as const;

export const alsoLikeSlugs = [
  'polo-with-contrast-trims',
  'gradient-graphic-t-shirt',
  'polo-with-tipping-details',
  'black-striped-t-shirt'
];

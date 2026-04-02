export const navigationItems = ['Shop', 'On Sale', 'New Arrivals', 'Brands'] as const;

export const statistics = [
  { value: '200+', label: 'International Brands' },
  { value: '2,000+', label: 'High-Quality Products' },
  { value: '30,000+', label: 'Happy Customers' }
] as const;

export const partners = ['VERSACE', 'ZARA', 'GUCCI', 'PRADA', 'CALVIN KLEIN'] as const;

export const newArrivals = [
  {
    name: 'T-Shirt with Tape Details',
    price: '$120',
    originalPrice: '',
    discount: ''
  },
  {
    name: 'Skinny Fit Jeans',
    price: '$240',
    originalPrice: '$260',
    discount: '-20%'
  },
  {
    name: 'Checkered Shirt',
    price: '$180',
    originalPrice: '',
    discount: ''
  },
  {
    name: 'Sleeve Striped T-Shirt',
    price: '$130',
    originalPrice: '$160',
    discount: '-30%'
  }
] as const;

export const topSelling = [
  {
    name: 'Vertical Striped Shirt',
    price: '$212',
    originalPrice: '$232',
    discount: '-20%'
  },
  {
    name: 'Courage Graphic T-Shirt',
    price: '$145',
    originalPrice: '',
    discount: ''
  },
  {
    name: 'Loose Fit Bermuda Shorts',
    price: '$80',
    originalPrice: '',
    discount: ''
  },
  {
    name: 'Faded Skinny Jeans',
    price: '$210',
    originalPrice: '',
    discount: ''
  }
] as const;

export const styleCategories = [
  { title: 'Casual', span: 'col-span-1 md:col-span-1' },
  { title: 'Formal', span: 'col-span-1 md:col-span-2' },
  { title: 'Party', span: 'col-span-1 md:col-span-2' },
  { title: 'Gym', span: 'col-span-1 md:col-span-1' }
] as const;

export const testimonials = [
  {
    name: 'Sarah M.',
    role: 'Verified buyer',
    rating: 5,
    quote:
      'I\'m blown away by the quality and style of the clothes I received from Shop.co. From casual wear to elegant dresses, every piece I\'ve bought has exceeded my expectations.'
  },
  {
    name: 'Alex K.',
    role: 'Verified buyer',
    rating: 5,
    quote:
      'Finding clothes that align with my personal style used to be a challenge until I discovered Shop.co. The range of options they offer is truly remarkable.'
  },
  {
    name: 'James L.',
    role: 'Verified buyer',
    rating: 5,
    quote:
      'As someone who\'s always on the lookout for unique fashion pieces, I\'m thrilled to have stumbled upon Shop.co. The selection is diverse and on-point with the latest trends.'
  },
  {
    name: 'Mooen',
    role: 'Verified buyer',
    rating: 5,
    quote:
      'A polished shopping experience with a clean interface, strong visuals, and product curation that feels premium and easy to browse.'
  }
] as const;
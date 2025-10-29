export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  imageSrc: string;
  images: string[];
  category: string;
  sizes: string[];
  colors: string[];
  description: string;
  material: string;
  fit: string;
  care: string;
  inStock: boolean;
  rating: number;
  reviewCount: number;
  tags: string[];
}

export interface FilterOptions {
  category: string[];
  size: string[];
  color: string[];
  priceRange: [number, number];
}

export interface SortOption {
  value: string;
  label: string;
}

export const SORT_OPTIONS: SortOption[] = [
  { value: 'price-low-high', label: 'Price: Low to High' },
  { value: 'price-high-low', label: 'Price: High to Low' },
  { value: 'name-a-z', label: 'Name: A to Z' },
  { value: 'name-z-a', label: 'Name: Z to A' },
  { value: 'newest', label: 'Newest First' },
  { value: 'rating', label: 'Highest Rated' },
];

export const CATEGORIES = [
  'All',
  'T-shirts',
  'Jackets',
  'Pants',
  'Hoodies',
  'Shorts',
  
];

export const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

export const COLORS = [
  'Black',
  'White',
  'Navy',
  'Gray',
  'Brown',
  'Green',
  'Red',
  'Blue'
];

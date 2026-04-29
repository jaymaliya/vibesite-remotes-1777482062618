export type Product = {
  slug: string;
  name: string;
  price: number;
  description: string;
  longDescription: string;
  image: string;
  features: string[];
};

const PRODUCT_IMAGE = '/product.svg';

export const products: Product[] = [
  {
    slug: 'ac-remote',
    name: 'AC Remote',
    price: 499,
    description: 'Universal AC remote, compatible with all major brands.',
    longDescription:
      'A clean, reliable universal AC remote engineered to work seamlessly with all major air conditioner brands. No setup hassle — point, press, and cool.',
    image: PRODUCT_IMAGE,
    features: [
      'Compatible with all major AC brands',
      'No code setup required',
      'Long battery life',
      'Ergonomic, minimal design',
      '1 year warranty',
    ],
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

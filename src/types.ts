export interface ProductSummary {
  slug: string;
  name: string;
  category: string;
  price: number;
  imageUrl: string;
  imageAlt: string;
  shortDescription: string;
}

export interface ProductDetail extends ProductSummary {
  description: string;
  details: Array<{
    label: string;
    value: string;
  }>;
}

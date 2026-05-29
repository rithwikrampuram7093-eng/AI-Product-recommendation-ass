export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
}

export interface UpsellRecommendation {
  name: string;
  price: number;
  benefit: string;
}

export interface CategoryRecommendation {
  categoryName: string;
  needDescription: string;
  products: Product[];
  upsellRecommendation: UpsellRecommendation;
}

export interface CartItem {
  product: Product | { id: string; name: string; price: number; category: string };
  quantity: number;
  isUpsell?: boolean;
}

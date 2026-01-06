export interface Product {
  title: string;
  images: string[];
  image_url?: string;
  price: {
    current_price: number;
    before_price: number;
  };
  reviews: {
    rating: number;
  };
}

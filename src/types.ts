export interface Product {
  id: string;
  name: string;
  category: 'Bike' | 'Helmet' | 'Anime' | 'Text';
  price: number;
  image: string;
  badge?: 'NEW' | 'HOT' | 'SALE';
  description: string;
}

export interface CartItem extends Product {
  quantity: number;
}

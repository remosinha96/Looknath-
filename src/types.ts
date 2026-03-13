export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'Biriyani' | 'Fried Rice' | 'Kosha (Curry)' | 'Paratha' | 'Roti-Torka' | 'Burger' | 'Snacks' | 'Momo';
  image: string;
}

export interface CartItem extends MenuItem {
  quantity: number;
}

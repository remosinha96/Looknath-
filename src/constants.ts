import { MenuItem } from './types';

export const MENU_DATA: MenuItem[] = [
  // Biriyani
  {
    id: 'b1',
    name: 'Chicken Biriyani',
    description: 'Fragrant basmati rice layered with tender chicken and aromatic spices.',
    price: 100,
    category: 'Biriyani',
    image: 'http://lokenathrestaurant.rf.gd/wp-content/uploads/2026/03/IMG-20260313-WA0000.jpg'
  },
  {
    id: 'b2',
    name: 'Mutton Biriyani',
    description: 'Slow-cooked succulent mutton with long-grain rice and saffron.',
    price: 150,
    category: 'Biriyani',
    image: 'http://lokenathrestaurant.rf.gd/wp-content/uploads/2026/03/IMG-20260313-WA0001.jpg'
  },
  {
    id: 'b3',
    name: 'Paneer Biriyani',
    description: 'Fragrant rice cooked with marinated paneer cubes and spices.',
    price: 120,
    category: 'Biriyani',
    image: 'http://lokenathrestaurant.rf.gd/wp-content/uploads/2026/03/IMG-20260313-WA0003.jpg'
  },
  {
    id: 'b4',
    name: 'Egg Biriyani',
    description: 'Spiced basmati rice served with perfectly boiled eggs.',
    price: 110,
    category: 'Biriyani',
    image: 'http://lokenathrestaurant.rf.gd/wp-content/uploads/2026/03/IMG-20260313-WA0002.jpg'
  },
  {
    id: 'b5',
    name: 'Fresh Salad',
    description: 'Crispy seasonal vegetables served as a perfect side for Biriyani.',
    price: 50,
    category: 'Biriyani',
    image: 'http://lokenathrestaurant.rf.gd/wp-content/uploads/2026/03/IMG-20260313-WA0004.jpg'
  },

  // Fried Rice
  { id: 'fr1', name: 'Chicken Fried Rice (Full)', description: 'Classic fried rice with chicken and veggies.', price: 150, category: 'Fried Rice', image: 'http://lokenathrestaurant.rf.gd/wp-content/uploads/2026/03/IMG-20260313-WA0005.jpg' },
  { id: 'fr2', name: 'Chicken Fried Rice (Half)', description: 'Classic fried rice with chicken and veggies.', price: 80, category: 'Fried Rice', image: 'http://lokenathrestaurant.rf.gd/wp-content/uploads/2026/03/IMG-20260313-WA0005.jpg' },
  { id: 'fr3', name: 'Paneer Fried Rice (Full)', description: 'Fried rice with soft paneer cubes.', price: 150, category: 'Fried Rice', image: 'http://lokenathrestaurant.rf.gd/wp-content/uploads/2026/03/IMG-20260313-WA0006.jpg' },
  { id: 'fr4', name: 'Paneer Fried Rice (Half)', description: 'Fried rice with soft paneer cubes.', price: 80, category: 'Fried Rice', image: 'http://lokenathrestaurant.rf.gd/wp-content/uploads/2026/03/IMG-20260313-WA0006.jpg' },
  { id: 'fr5', name: 'Egg Fried Rice (Full)', description: 'Fried rice with scrambled eggs.', price: 120, category: 'Fried Rice', image: 'http://lokenathrestaurant.rf.gd/wp-content/uploads/2026/03/IMG-20260313-WA0007.jpg' },
  { id: 'fr6', name: 'Egg Fried Rice (Half)', description: 'Fried rice with scrambled eggs.', price: 70, category: 'Fried Rice', image: 'http://lokenathrestaurant.rf.gd/wp-content/uploads/2026/03/IMG-20260313-WA0007.jpg' },
  { id: 'fr7', name: 'Mixed Fried Rice', description: 'Fried rice with chicken, egg, and veggies.', price: 180, category: 'Fried Rice', image: 'http://lokenathrestaurant.rf.gd/wp-content/uploads/2026/03/IMG-20260313-WA0008.jpg' },
  { id: 'fr8', name: 'Veg Fried Rice', description: 'Healthy fried rice with seasonal vegetables.', price: 100, category: 'Fried Rice', image: 'http://lokenathrestaurant.rf.gd/wp-content/uploads/2026/03/IMG-20260313-WA0010.jpg' },
  { id: 'fr9', name: 'Jira Rice', description: 'Basmati rice flavored with cumin seeds.', price: 120, category: 'Fried Rice', image: 'http://lokenathrestaurant.rf.gd/wp-content/uploads/2026/03/IMG-20260313-WA0011.jpg' },
  { id: 'fr10', name: 'Plain Schezwan Rice', description: 'Spicy Schezwan flavored rice.', price: 120, category: 'Fried Rice', image: 'http://lokenathrestaurant.rf.gd/wp-content/uploads/2026/03/IMG-20260313-WA0012.jpg' },
  { id: 'fr11', name: 'Chicken Schezwan Rice', description: 'Spicy Schezwan rice with chicken.', price: 150, category: 'Fried Rice', image: 'http://lokenathrestaurant.rf.gd/wp-content/uploads/2026/03/IMG-20260313-WA0012.jpg' },

  // Kosha (Curry)
  { id: 'k1', name: 'Chicken Kosha', description: 'Traditional Bengali style spicy chicken curry.', price: 140, category: 'Kosha (Curry)', image: 'http://lokenathrestaurant.rf.gd/wp-content/uploads/2026/03/IMG-20260313-WA0013-1.jpg' },
  { id: 'k2', name: 'Chicken Fry', description: 'Crispy and spicy fried chicken pieces.', price: 140, category: 'Kosha (Curry)', image: 'http://lokenathrestaurant.rf.gd/wp-content/uploads/2026/03/IMG-20260313-WA0014-1.jpg' },
  { id: 'k3', name: 'Chilli Chicken', description: 'Indo-Chinese style spicy chicken gravy.', price: 140, category: 'Kosha (Curry)', image: 'http://lokenathrestaurant.rf.gd/wp-content/uploads/2026/03/IMG-20260313-WA0015-1.jpg' },
  { id: 'k4', name: 'Karai Chicken', description: 'Chicken cooked in a traditional wok with spices.', price: 150, category: 'Kosha (Curry)', image: 'http://lokenathrestaurant.rf.gd/wp-content/uploads/2026/03/IMG-20260313-WA0016-1.jpg' },
  { id: 'k5', name: 'Chicken Butter Masala', description: 'Creamy tomato-based chicken curry.', price: 150, category: 'Kosha (Curry)', image: 'http://lokenathrestaurant.rf.gd/wp-content/uploads/2026/03/IMG-20260313-WA0017-2.jpg' },
  { id: 'k6', name: 'Paneer Butter Masala', description: 'Creamy tomato-based paneer curry.', price: 140, category: 'Kosha (Curry)', image: 'http://lokenathrestaurant.rf.gd/wp-content/uploads/2026/03/IMG-20260313-WA0018.jpg' },
  { id: 'k7', name: 'Chilli Paneer', description: 'Indo-Chinese style spicy paneer gravy.', price: 150, category: 'Kosha (Curry)', image: 'http://lokenathrestaurant.rf.gd/wp-content/uploads/2026/03/IMG-20260313-WA0019.jpg' },
  { id: 'k8', name: 'Karai Paneer', description: 'Paneer cooked in a traditional wok with spices.', price: 150, category: 'Kosha (Curry)', image: 'http://lokenathrestaurant.rf.gd/wp-content/uploads/2026/03/IMG-20260313-WA0020.jpg' },

  // Paratha
  { id: 'p1', name: 'Plain Paratha', description: 'Simple whole wheat flatbread.', price: 30, category: 'Paratha', image: 'http://lokenathrestaurant.rf.gd/wp-content/uploads/2026/03/IMG-20260313-WA0021.jpg' },
  { id: 'p2', name: 'Laccha Paratha', description: 'Multi-layered flaky flatbread.', price: 40, category: 'Paratha', image: 'http://lokenathrestaurant.rf.gd/wp-content/uploads/2026/03/IMG-20260313-WA0022.jpg' },
  { id: 'p3', name: 'Egg Paratha', description: 'Flatbread with an egg coating.', price: 40, category: 'Paratha', image: 'http://lokenathrestaurant.rf.gd/wp-content/uploads/2026/03/IMG-20260313-WA0023.jpg' },
  { id: 'p4', name: 'Alu Paratha', description: 'Flatbread stuffed with spiced potatoes.', price: 40, category: 'Paratha', image: 'http://lokenathrestaurant.rf.gd/wp-content/uploads/2026/03/IMG-20260313-WA0024.jpg' },
  { id: 'p5', name: 'Special Paratha', description: 'Our chef\'s special stuffed paratha.', price: 70, category: 'Paratha', image: 'http://lokenathrestaurant.rf.gd/wp-content/uploads/2026/03/IMG-20260313-WA0025.jpg' },
  { id: 'p6', name: 'Chicken Paratha', description: 'Flatbread stuffed with minced chicken.', price: 70, category: 'Paratha', image: 'http://lokenathrestaurant.rf.gd/wp-content/uploads/2026/03/IMG-20260313-WA0026.jpg' },
  { id: 'p7', name: 'Chicken Muglai Paratha', description: 'Deep-fried paratha stuffed with chicken and egg.', price: 90, category: 'Paratha', image: 'http://lokenathrestaurant.rf.gd/wp-content/uploads/2026/03/IMG-20260313-WA0027.jpg' },
  { id: 'p8', name: 'Egg Muglai Paratha', description: 'Deep-fried paratha stuffed with egg.', price: 80, category: 'Paratha', image: 'http://lokenathrestaurant.rf.gd/wp-content/uploads/2026/03/IMG-20260313-WA0028.jpg' },

  // Roti-Torka
  { id: 'rt1', name: 'Plain Roti', description: 'Soft whole wheat roti.', price: 10, category: 'Roti-Torka', image: 'http://lokenathrestaurant.rf.gd/wp-content/uploads/2026/03/IMG-20260313-WA0029.jpg' },
  { id: 'rt2', name: 'Butter Roti', description: 'Soft roti with a dollop of butter.', price: 15, category: 'Roti-Torka', image: 'http://lokenathrestaurant.rf.gd/wp-content/uploads/2026/03/IMG-20260313-WA0030.jpg' },
  { id: 'rt3', name: 'Dal Torka', description: 'Spiced lentil curry, perfect with roti.', price: 60, category: 'Roti-Torka', image: 'http://lokenathrestaurant.rf.gd/wp-content/uploads/2026/03/IMG-20260313-WA0031.jpg' },

  // Burger
  { id: 'br1', name: 'Chicken Burger', description: 'Juicy chicken patty with fresh veggies.', price: 100, category: 'Burger', image: 'https://picsum.photos/seed/br1/600/400' },
  { id: 'br2', name: 'Veg Burger', description: 'Crispy veg patty with fresh veggies.', price: 80, category: 'Burger', image: 'https://picsum.photos/seed/br2/600/400' },

  // Snacks
  { id: 's1', name: 'Chicken Pokora (Full)', description: 'Crispy chicken fritters.', price: 120, category: 'Snacks', image: 'https://picsum.photos/seed/s1/600/400' },
  { id: 's2', name: 'Chicken Pokora (Half)', description: 'Crispy chicken fritters.', price: 60, category: 'Snacks', image: 'https://picsum.photos/seed/s2/600/400' },
  { id: 's3', name: 'Chicken Lolipop', description: 'Spicy chicken wings shaped like lollipops.', price: 150, category: 'Snacks', image: 'https://picsum.photos/seed/s3/600/400' },
  { id: 's4', name: 'Chilli Chicken Dry', description: 'Indo-Chinese style dry chilli chicken.', price: 150, category: 'Snacks', image: 'https://picsum.photos/seed/s4/600/400' },
  { id: 's5', name: 'Paneer Pokora', description: 'Crispy paneer fritters.', price: 100, category: 'Snacks', image: 'https://picsum.photos/seed/s5/600/400' },
  { id: 's6', name: 'Egg Pokora', description: 'Crispy egg fritters.', price: 80, category: 'Snacks', image: 'https://picsum.photos/seed/s6/600/400' },
  { id: 's7', name: 'Egg Paw Bhaji', description: 'Spiced egg mash served with buttered buns.', price: 50, category: 'Snacks', image: 'https://picsum.photos/seed/s7/600/400' },
  { id: 's8', name: 'Chicken Leg piece', description: 'Single piece of juicy chicken leg fry.', price: 70, category: 'Snacks', image: 'https://picsum.photos/seed/s8/600/400' },
  { id: 's9', name: 'Liver Fry', description: 'Spiced and sautéed chicken liver.', price: 120, category: 'Snacks', image: 'https://picsum.photos/seed/s9/600/400' },
  { id: 's10', name: 'French Fries', description: 'Classic crispy potato fries.', price: 50, category: 'Snacks', image: 'https://picsum.photos/seed/s10/600/400' },

  // Momo
  { id: 'm1', name: 'Chicken Steam Momo (Full)', description: 'Steamed dumplings with chicken filling.', price: 60, category: 'Momo', image: 'https://picsum.photos/seed/m1/600/400' },
  { id: 'm2', name: 'Chicken Steam Momo (Half)', description: 'Steamed dumplings with chicken filling.', price: 30, category: 'Momo', image: 'https://picsum.photos/seed/m2/600/400' },
  { id: 'm3', name: 'Chicken Fry Momo (Full)', description: 'Deep-fried chicken dumplings.', price: 80, category: 'Momo', image: 'https://picsum.photos/seed/m3/600/400' },
  { id: 'm4', name: 'Chicken Fry Momo (Half)', description: 'Deep-fried chicken dumplings.', price: 50, category: 'Momo', image: 'https://picsum.photos/seed/m4/600/400' },
  { id: 'm5', name: 'Chicken Pan Fried Momo', description: 'Pan-fried chicken dumplings in sauce.', price: 100, category: 'Momo', image: 'https://picsum.photos/seed/m5/600/400' },
  { id: 'm6', name: 'Veg Momo', description: 'Steamed dumplings with veg filling.', price: 40, category: 'Momo', image: 'https://picsum.photos/seed/m6/600/400' },
  { id: 'm7', name: 'Veg Fry Momo (Full)', description: 'Deep-fried veg dumplings.', price: 60, category: 'Momo', image: 'https://picsum.photos/seed/m7/600/400' },
  { id: 'm8', name: 'Veg Fry Momo (Half)', description: 'Deep-fried veg dumplings.', price: 30, category: 'Momo', image: 'https://picsum.photos/seed/m8/600/400' },
  { id: 'm9', name: 'Veg Pan Fried Momo', description: 'Pan-fried veg dumplings in sauce.', price: 80, category: 'Momo', image: 'https://picsum.photos/seed/m9/600/400' },
  { id: 'm10', name: 'Chicken Butter Toasted Momo', description: 'Chicken momos toasted with butter.', price: 100, category: 'Momo', image: 'https://picsum.photos/seed/m10/600/400' },
  { id: 'm11', name: 'Veg Butter Toasted Momo', description: 'Veg momos toasted with butter.', price: 80, category: 'Momo', image: 'https://picsum.photos/seed/m11/600/400' },
];

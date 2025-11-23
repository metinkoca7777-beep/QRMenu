export type Restaurant = {
  id: string;
  name: string;
  logo?: string;
  cover?: string;
  address?: string;
  phone?: string;
  timezone?: string;
  languages: string[];
};

export type Category = {
  id: string;
  restaurantId: string;
  name: string;
  order: number;
};

export type Product = {
  id: string;
  categoryId: string;
  name: string;
  desc?: string;
  price: number;
  images: string[];
  tags: string[];
  allergens: string[];
  ingredients: string[];
};

export type Review = {
  id: string;
  productId: string;
  rating: number;
  comment?: string;
  photos: string[];
  createdAt: string;
};

export type LoyaltyUser = {
  id: string;
  email?: string;
  phone?: string;
  xp: number;
  tier: string;
  rewards: string[];
};

export type SpinReward = {
  id: string;
  userId?: string;
  type: 'discount10' | 'freeDrink' | 'freeDessert' | 'chefSpecial50' | 'xpBonus' | 'mysteryBox';
  value?: string;
  code?: string;
  createdAt: string;
};

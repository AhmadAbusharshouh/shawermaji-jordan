export type Language = 'ar' | 'en';

export interface MenuItem {
  id: string;
  name_ar: string;
  name_en: string;
  price: number;
  description_ar: string;
  description_en: string;
  badge_ar?: string;
  badge_en?: string;
  popular?: boolean;
  image: string;
  options?: string[];
  meat_type?: string;
}

export interface MenuCategory {
  id: string;
  name_ar: string;
  name_en: string;
  icon: string;
  description_ar: string;
  description_en: string;
  items: MenuItem[];
}

export interface Addon {
  id: string;
  name_ar: string;
  name_en: string;
  price: number;
  category: string;
}

export interface CartItem {
  cartItemId: string;
  item: MenuItem;
  quantity: number;
  selectedOption?: string;
  selectedAddons: Addon[];
  specialInstructions?: string;
  totalPrice: number;
}

export interface Branch {
  id: string;
  name_ar: string;
  name_en: string;
  city: string;
  address_ar: string;
  address_en: string;
  landmark: string;
  phones: string[];
  whatsapp: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  hours_ar: string;
  hours_en: string;
  google_maps_url: string;
}

export interface CustomerReview {
  id: string;
  author_ar: string;
  author_en: string;
  rating: number;
  date: string;
  comment_ar: string;
  comment_en: string;
  source: string;
  branch_ar: string;
}

export interface FaqItem {
  q_ar: string;
  q_en: string;
  a_ar: string;
  a_en: string;
}

export interface VideoReel {
  id: string;
  title_ar: string;
  title_en: string;
  views: string;
  likes: string;
  thumbnail: string;
  tag_ar: string;
  tag_en: string;
}

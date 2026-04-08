// User Types
export type UserType = 'seller' | 'buyer';

export interface User {
  id: string;
  email: string;
  phone: string;
  userType: UserType;
  createdAt: string;
  updatedAt: string;
}

// Shop Types
export interface Shop {
  id: string;
  userId: string;
  name: string;
  location: string;
  address: string;
  contactNumber: string;
  photo?: string;
  latitude?: number;
  longitude?: number;
  rating?: number;
  reviewCount?: number;
  createdAt: string;
  updatedAt: string;
}

// Phone Listing Types
export type PhoneCondition = 'excellent' | 'good' | 'fair' | 'needs-repairs';

export interface PhoneListing {
  id: string;
  shopId: string;
  brand: string;
  model: string;
  price: number;
  storage: string; // e.g., "128GB", "256GB"
  ram: string; // e.g., "4GB", "8GB"
  condition: PhoneCondition;
  description?: string;
  images: string[];
  isNewArrival: boolean;
  isSold: boolean;
  views: number;
  contacts: number;
  createdAt: string;
  updatedAt: string;
}

// Contact Request Types
export interface ContactRequest {
  id: string;
  listingId: string;
  listingTitle: string;
  buyerId: string;
  shopId: string;
  buyerName: string;
  buyerPhone: string;
  contactMethod: 'call' | 'whatsapp';
  message?: string;
  status: 'pending' | 'contacted' | 'completed';
  createdAt: string;
}

// Analytics Types
export interface ShopAnalytics {
  shopId: string;
  totalViews: number;
  totalContacts: number;
  totalListings: number;
  activeListing: number;
  totalSold: number;
  period: 'week' | 'month' | 'all';
}

// Search & Filter Types
export interface SearchFilters {
  brand?: string;
  model?: string;
  priceMin?: number;
  priceMax?: number;
  ram?: string;
  storage?: string;
  condition?: PhoneCondition;
  isNewArrival?: boolean;
  location?: string;
  shopId?: string;
}

// Wishlist Types
export interface WishlistItem {
  id: string;
  userId: string;
  listingId: string;
  listing: PhoneListing;
  shop: Shop;
  addedAt: string;
}

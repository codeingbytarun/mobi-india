import { ContactRequest, PhoneListing, SearchFilters, Shop, WishlistItem } from '@/types';
import React, { createContext, useCallback, useContext, useState } from 'react';

interface DataContextType {
  // Listings
  listings: PhoneListing[];
  selectedListing: PhoneListing | null;
  getListingsByShop: (shopId: string) => PhoneListing[];
  getListingById: (id: string) => PhoneListing | undefined;
  addListing: (listing: PhoneListing) => Promise<void>;
  updateListing: (id: string, updates: Partial<PhoneListing>) => Promise<void>;
  deleteListing: (id: string) => Promise<void>;
  searchListings: (filters: SearchFilters) => PhoneListing[];
  setSelectedListing: (listing: PhoneListing | null) => void;
  
  // Shops
  shops: Shop[];
  getShopById: (id: string) => Shop | undefined;
  getShopsByCity: (city: string) => Shop[];
  
  // Wishlist
  wishlistItems: WishlistItem[];
  addToWishlist: (item: WishlistItem) => Promise<void>;
  removeFromWishlist: (itemId: string) => Promise<void>;
  isInWishlist: (listingId: string) => boolean;
  
  // Contact Requests
  contactRequests: ContactRequest[];
  addContactRequest: (request: ContactRequest) => Promise<void>;
  updateContactRequest: (id: string, status: ContactRequest['status']) => Promise<void>;
  
  // Loading states
  isLoading: boolean;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

// Mock data for initial testing
const MOCK_SHOPS: Shop[] = [
  {
    id: 'shop1',
    userId: 'user1',
    name: 'Tech Hub',
    location: 'Bangalore',
    address: '123 MG Road, Bangalore',
    contactNumber: '9876543210',
    latitude: 12.9716,
    longitude: 77.5946,
    rating: 4.5,
    reviewCount: 45,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'shop2',
    userId: 'user2',
    name: 'Mobile Paradise',
    location: 'Bangalore',
    address: '456 Koramangala, Bangalore',
    contactNumber: '9876543211',
    latitude: 12.9352,
    longitude: 77.6245,
    rating: 4.2,
    reviewCount: 32,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

const MOCK_LISTINGS: PhoneListing[] = [
  {
    id: 'listing1',
    shopId: 'shop1',
    brand: 'Apple',
    model: 'iPhone 13',
    price: 45000,
    storage: '128GB',
    ram: '4GB',
    condition: 'excellent',
    description: 'Barely used, with original charger',
    images: [
      'https://darlingretail.com/cdn/shop/files/iPhone_15_Pink_Pure_Back_iPhone_15_Pink_Pure_Front_2up_Screen__WWEN_cfd96ace-df87-4ab3-a96a-e8e9b13bb7b9_600x.jpg?v=1695104022',
      'https://miro.medium.com/1*53xRFGSOhc1RS1xlDN_Ixw.jpeg',
      'https://via.placeholder.com/400x500?text=Apple+iPhone+13+Back',
      'https://via.placeholder.com/400x500?text=Apple+iPhone+13+Side',
    ],
    isNewArrival: true,
    isSold: false,
    views: 156,
    contacts: 12,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'listing2',
    shopId: 'shop1',
    brand: 'Samsung',
    model: 'Galaxy S21',
    price: 35000,
    storage: '128GB',
    ram: '8GB',
    condition: 'good',
    description: 'Minor screen scratch, works perfectly',
    images: [
      'https://via.placeholder.com/400x500?text=Samsung+Galaxy+S21+View+1',
      'https://miro.medium.com/1*53xRFGSOhc1RS1xlDN_Ixw.jpeg'
    ],
    isNewArrival: false,
    isSold: false,
    views: 234,
    contacts: 18,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
   {
    id: 'listing4',
    shopId: 'shop1',
    brand: 'Samsung',
    model: 'Galaxy S21',
    price: 35000,
    storage: '128GB',
    ram: '8GB',
    condition: 'good',
    description: 'Minor screen scratch, works perfectly',
    images: [
      'https://via.placeholder.com/400x500?text=Samsung+Galaxy+S21+View+1',
      'https://miro.medium.com/1*53xRFGSOhc1RS1xlDN_Ixw.jpeg'
    ],
    isNewArrival: false,
    isSold: false,
    views: 234,
    contacts: 18,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'listing3',
    shopId: 'shop2',
    brand: 'OnePlus',
    model: 'OnePlus 9',
    price: 28000,
    storage: '256GB',
    ram: '12GB',
    condition: 'excellent',
    description: 'Brand new condition, sealed box',
    images: [
      'https://via.placeholder.com/400x500?text=OnePlus+OnePlus+9+View+1',
      'https://via.placeholder.com/400x500?text=OnePlus+OnePlus+9+Front',
      'https://via.placeholder.com/400x500?text=OnePlus+OnePlus+9+Back',
      'https://via.placeholder.com/400x500?text=OnePlus+OnePlus+9+Side',
    ],
    isNewArrival: true,
    isSold: false,
    views: 89,
    contacts: 5,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [listings, setListings] = useState<PhoneListing[]>(MOCK_LISTINGS);
  const [shops] = useState<Shop[]>(MOCK_SHOPS);
  const [wishlistItems, setWishlistItems] = useState<WishlistItem[]>([]);
  const [contactRequests, setContactRequests] = useState<ContactRequest[]>([]);
  const [selectedListing, setSelectedListing] = useState<PhoneListing | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const getListingsByShop = useCallback((shopId: string) => {
    return listings.filter((listing) => listing.shopId === shopId && !listing.isSold);
  }, [listings]);

  const getListingById = useCallback((id: string) => {
    return listings.find((listing) => listing.id === id);
  }, [listings]);

  const addListing = useCallback(async (listing: PhoneListing) => {
    setIsLoading(true);
    try {
      // TODO: Implement actual backend call
      setListings((prev) => [...prev, listing]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const updateListing = useCallback(async (id: string, updates: Partial<PhoneListing>) => {
    setIsLoading(true);
    try {
      // TODO: Implement actual backend call
      setListings((prev) =>
        prev.map((listing) =>
          listing.id === id ? { ...listing, ...updates } : listing
        )
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  const deleteListing = useCallback(async (id: string) => {
    setIsLoading(true);
    try {
      // TODO: Implement actual backend call
      setListings((prev) => prev.filter((listing) => listing.id !== id));
    } finally {
      setIsLoading(false);
    }
  }, []);

  const searchListings = useCallback(
    (filters: SearchFilters) => {
      return listings.filter((listing) => {
        if (filters.brand && listing.brand.toLowerCase() !== filters.brand.toLowerCase()) return false;
        if (filters.model && !listing.model.toLowerCase().includes(filters.model.toLowerCase())) return false;
        if (filters.priceMin && listing.price < filters.priceMin) return false;
        if (filters.priceMax && listing.price > filters.priceMax) return false;
        if (filters.ram && listing.ram !== filters.ram) return false;
        if (filters.storage && listing.storage !== filters.storage) return false;
        if (filters.condition && listing.condition !== filters.condition) return false;
        if (filters.isNewArrival && !listing.isNewArrival) return false;
        if (filters.shopId && listing.shopId !== filters.shopId) return false;
        if (listing.isSold) return false;
        return true;
      });
    },
    [listings]
  );

  const getShopById = useCallback((id: string) => {
    return shops.find((shop) => shop.id === id);
  }, [shops]);

  const getShopsByCity = useCallback((city: string) => {
    return shops.filter((shop) => shop.location.toLowerCase() === city.toLowerCase());
  }, [shops]);

  const addToWishlist = useCallback(async (item: WishlistItem) => {
    setIsLoading(true);
    try {
      // TODO: Implement actual backend call
      setWishlistItems((prev) => [...prev, item]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const removeFromWishlist = useCallback(async (itemId: string) => {
    setIsLoading(true);
    try {
      // TODO: Implement actual backend call
      setWishlistItems((prev) => prev.filter((item) => item.id !== itemId));
    } finally {
      setIsLoading(false);
    }
  }, []);

  const isInWishlist = useCallback(
    (listingId: string) => {
      return wishlistItems.some((item) => item.listingId === listingId);
    },
    [wishlistItems]
  );

  const addContactRequest = useCallback(async (request: ContactRequest) => {
    setIsLoading(true);
    try {
      // TODO: Implement actual backend call
      setContactRequests((prev) => [...prev, request]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const updateContactRequest = useCallback(async (id: string, status: ContactRequest['status']) => {
    setIsLoading(true);
    try {
      // TODO: Implement actual backend call
      setContactRequests((prev) =>
        prev.map((request) =>
          request.id === id ? { ...request, status } : request
        )
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  const value: DataContextType = {
    listings,
    selectedListing,
    getListingsByShop,
    getListingById,
    addListing,
    updateListing,
    deleteListing,
    searchListings,
    setSelectedListing,
    shops,
    getShopById,
    getShopsByCity,
    wishlistItems,
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
    contactRequests,
    addContactRequest,
    updateContactRequest,
    isLoading,
  };

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};

# MobiMarket - Second-Hand Mobile Phone Marketplace App

## Overview
MobiMarket is a two-sided local marketplace mobile application that connects buyers with small second-hand mobile phone shops across Indian cities. It enables shop owners to list their inventory and buyers to browse, compare, and contact sellers directly.

## Project Structure

### Core Directories
- **src/app** - Expo Router application root with grouped navigation
  - `(auth)/` - Authentication screens and flows
  - `(seller)/` - Seller dashboard and management screens
  - `(buyer)/` - Buyer browsing and discovery screens
  
- **src/screens** - Reusable screen components
  - `auth/` - Login and registration screens
  - `seller/` - Dashboard, inventory management, contact requests
  - `buyer/` - Browse, wishlist, shop directory

- **src/context** - React Context providers
  - `AuthContext.tsx` - User authentication state management
  - `DataContext.tsx` - App data management (listings, shops, wishlist)

- **src/types** - TypeScript type definitions
  - User types (Seller, Buyer)
  - Phone listing types with condition, specs
  - Contact request tracking
  - Analytics types

- **src/components** - Reusable UI components
  - Themed components (ThemedText, ThemedView)
  - Navigation components
  - Custom decorative components

## Features Implemented

### Authentication & User Management ✅
- [x] User registration with role selection (Seller/Buyer)
- [x] User login with role-specific redirects
- [x] Shop registration for sellers
- [x] Authentication context provider
- [x] Role-based navigation

### Seller Features ✅
- [x] **Dashboard**: Overview of shop metrics
  - Active listings count
  - Total views on all listings
  - Contact requests received
  - Sold items count
  - Quick action buttons

- [x] **Inventory Management**:
  - Add new phone listings
  - Edit existing listings
  - Mark phones as sold
  - Delete listings
  - View listing performance (views, contacts)

- [x] **Phone Listing Form**:
  - Brand and model entry
  - Price setting
  - Specifications (Storage, RAM, Condition)
  - Optional description
  - New arrival badge

- [x] **Contact Requests**:
  - View all customer inquiries
  - Track request status (pending, completed)
  - Direct calling integration
  - WhatsApp messaging integration

### Buyer Features ✅
- [x] **Browse & Search**:
  - View all available phones from all shops
  - Filter by brand, model, price range
  - Sort and search functionality
  - New arrivals section
  - Grid layout with key specs visible

- [x] **Shop Directory**:
  - View all shops in the area
  - Search shops by name/location
  - View shop details (name, address, rating)
  - See all phones from a specific shop
  - Map view placeholder

- [x] **Listing Details**:
  - Full phone specifications
  - High-resolution image view
  - Price display
  - Condition indicator
  - Shop information
  - View and interest statistics
  - One-tap call and WhatsApp contact

- [x] **Wishlist/Saved Phones**:
  - Save favorite listings for later
  - View saved items with quick reference
  - Remove from wishlist
  - Quick access to shop details

## Data Models

### User
```typescript
interface User {
  id: string;
  email: string;
  phone: string;
  userType: 'seller' | 'buyer';
  createdAt: string;
  updatedAt: string;
}
```

### Shop
```typescript
interface Shop {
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
```

### PhoneListing
```typescript
interface PhoneListing {
  id: string;
  shopId: string;
  brand: string;
  model: string;
  price: number;
  storage: string;
  ram: string;
  condition: 'excellent' | 'good' | 'fair' | 'needs-repairs';
  description?: string;
  images: string[];
  isNewArrival: boolean;
  isSold: boolean;
  views: number;
  contacts: number;
  createdAt: string;
  updatedAt: string;
}
```

## Technology Stack

### Frontend
- **React Native** - Cross-platform mobile development
- **Expo** - React Native framework and build tools
- **Expo Router** - File-based navigation with TypeScript support
- **React Navigation** - Navigation library
- **TypeScript** - Type-safe development
- **Context API** - State management

### UI Components
- **React Native Built-ins** - Text, View, TextInput, TouchableOpacity, etc.
- **Custom Themed Components** - Theme-aware UI components
- **Safe Area Context** - Safe area handling for notch devices

### Development
- **Expo CLI** - Project management and building
- **TypeScript** - Type checking
- **Expo Lint** - Code quality

## Navigation Architecture

### Authentication Flow
- Login Screen → Role Selection → Dashboard/Shop Registration

### Seller Flow
1. **Dashboard (Home Tab)** - Overview and quick actions
2. **Inventory (Inventory Tab)** - Manage all listings  
3. **Contacts (Requests Tab)** - View buyer inquiries
4. **Add Listing** - Create new phone listing
5. **Register Shop** - Initial shop setup

### Buyer Flow
1. **Browse (Home Tab)** - Discover all phones
2. **Shops (Shops Tab)** - View shop directory
3. **Wishlist (Saved Tab)** - View saved listings
4. **Listing Detail** - View full details and contact seller

## Mock Data
The application includes mock data for initial testing:
- 2 sample shops (Tech Hub, Mobile Paradise)
- 3 sample phone listings
- Realistic shop details and ratings

## Getting Started

### Installation
```bash
npm install
# or
yarn install
```

### Development
```bash
npm start
# Press 'a' for Android emulator, 'i' for iOS simulator, or scan QR code for Expo Go
```

### Build
```bash
npm run android  # Android build
npm run ios      # iOS build
npm run web      # Web build
```

## Remaining Work & Enhancement Opportunities

### Backend Integration (Priority 1)
- [ ] **Firebase/Supabase Setup**
  - Authentication with email/password
  - Firestore/PostgreSQL database
  - Cloud Storage for images
  - Real-time listeners for updates

- [ ] **API Integration**
  - Connect all data operations to backend
  - User authentication endpoints
  - Listing CRUD operations
  - Contact request management
  - Image uploads

### Maps & Location (Priority 2)
- [ ] **Google Maps Integration**
  - Show shops on map with pins
  - Filter shops by distance
  - Directions and navigation
  - Geolocation services

### Advanced Features (Priority 3)
- [ ] **Analytics Dashboard** - Seller performance metrics
- [ ] **Ratings & Reviews** - Shop and listing reviews
- [ ] **Push Notifications** - New inquiries, messages
- [ ] **In-App Messaging** - Direct messaging between buyers/sellers
- [ ] **Payment Integration** - Optional payments for featured listings
- [ ] **Image Gallery** - Multiple images per listing with upload
- [ ] **Advanced Search** - Filters, sorting, saved searches
- [ ] **Notifications** - Request updates, new listings

### Native Features
- [ ] **Phone Integration** - Direct calling, SMS, WhatsApp
- [ ] **Camera** - Capture photos for listings
- [ ] **Gallery** - Select images from device
- [ ] **Contacts** - Import phone number from contacts
- [ ] **Location** - GPS-based shop discovery

### Performance & Optimization
- [ ] **Image Optimization** - Compression and caching
- [ ] **Lazy Loading** - List virtualization
- [ ] **Offline Support** - Cached data viewing
- [ ] **App Size** - Bundle optimization

### Testing
- [ ] **Unit Tests** - Component and utility testing
- [ ] **Integration Tests** - Feature flow testing
- [ ] **E2E Tests** - User journey testing

## Environment Setup

### Required API Keys
- Firebase/Supabase credentials (when backend is ready)
- Google Maps API key (for map features)
- Expo credentials (already configured)

## File Paths Reference

### Key Screens
- Login: `src/app/(auth)/login.tsx`
- Register: `src/app/(auth)/register.tsx`
- Seller Dashboard: `src/screens/seller/DashboardScreen.tsx`
- Buyer Browse: `src/screens/buyer/BrowseScreen.tsx`

### Navigation
- Root Layout: `src/app/_layout.tsx`
- Seller Layout: `src/app/(seller)/_layout.tsx`
- Buyer Layout: `src/app/(buyer)/_layout.tsx`

### Context
- Auth: `src/context/AuthContext.tsx`
- Data: `src/context/DataContext.tsx`

## Known Issues & Troubleshooting

### Route Type Errors
Some Expo Router type definitions may show warnings for dynamic routes. These can be resolved by:
1. Running `expo prebuild --clean`
2. Clearing cache: `rm -rf node_modules .expo`
3. Reinstalling: `npm install`

### Navigation Issues
If navigation doesn't work after changes:
1. Clear Expo cache: Press 'c' in Expo CLI
2. Restart development server
3. Clear app cache on device

## Contributing Guide

### Code Style
- Use TypeScript for all new code
- Follow existing component patterns
- Use theme colors from `constants/theme`
- Create reusable components instead of duplicating code

### Adding New Features
1. Create type definitions in `src/types`
2. Add context/state management if needed
3. Create screens in appropriate `src/screens` folder
4. Connect to navigation in `src/app`
5. Test with mock data first

## License
This project is proprietary. All rights reserved.

## Support
For issues or questions, please refer to the Expo documentation and React Native guides.

---

**Last Updated**: March 2026
**Version**: 1.0.0 (MVP)
**Status**: Foundation features complete, ready for backend integration

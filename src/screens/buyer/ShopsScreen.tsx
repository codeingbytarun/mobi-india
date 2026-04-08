import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useData } from '@/context/DataContext';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { FlatList, StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';

interface ShopSectionData {
  title: string;
  data: any[];
}

export default function ShopsScreen() {
  const router = useRouter();
  const { shops, getListingsByShop, setSelectedListing } = useData();
  const [selectedShopId, setSelectedShopId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredShops = searchQuery
    ? shops.filter((shop) =>
        shop.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        shop.location.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : shops;

  const selectedShop = selectedShopId ? shops.find((s) => s.id === selectedShopId) : null;
  const selectedShopListings = selectedShop ? getListingsByShop(selectedShop.id) : [];

  const handleListingPress = (listing: any) => {
    setSelectedListing(listing);
    // Navigate to detail view with listing ID
    router.push(`/(buyer)/${listing.id}`);
  };

  const ShopListingItem = ({ item }: { item: any }) => (
    <TouchableOpacity
      style={styles.listingItem}
      onPress={() => handleListingPress(item)}
    >
      <View style={styles.listingInfo}>
        <ThemedText style={styles.listingModel}>{item.brand} {item.model}</ThemedText>
        <ThemedText style={styles.listingSpecs}>
          {item.storage} • {item.ram} • {item.condition}
        </ThemedText>
      </View>
      <ThemedText style={styles.listingPrice}>₹{item.price}</ThemedText>
    </TouchableOpacity>
  );

  return (
    <ThemedView style={styles.container}>
      <View style={styles.header}>
        <ThemedText style={styles.title}>Shops Near You</ThemedText>
      </View>

      <View style={styles.searchBar}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search shops..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholderTextColor="#999"
        />
      </View>

      <View style={styles.shopsAndListings}>
        {/* Left side: Shop list */}
        <FlatList
          style={styles.shopsList}
          data={filteredShops}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[
                styles.shopItem,
                selectedShopId === item.id && styles.shopItemActive,
              ]}
              onPress={() => setSelectedShopId(item.id)}
            >
              <ThemedText
                style={[
                  styles.shopName,
                  selectedShopId === item.id && styles.shopNameActive,
                ]}
                numberOfLines={2}
              >
                {item.name}
              </ThemedText>
              <ThemedText style={styles.shopLocation}>{item.location}</ThemedText>
              {item.rating && (
                <ThemedText style={styles.shopRating}>
                  ⭐ {item.rating}
                </ThemedText>
              )}
            </TouchableOpacity>
          )}
          keyExtractor={(item) => item.id}
          scrollEnabled={true}
        />

        {/* Right side: Listings for selected shop */}
        <FlatList
          style={styles.listingsList}
          data={selectedShopListings}
          renderItem={({ item }) => <ShopListingItem item={item} />}
          keyExtractor={(item) => item.id}
          ListHeaderComponent={
            selectedShop ? (
              <View style={styles.shopHeader}>
                <ThemedText style={styles.shopHeaderName}>{selectedShop.name}</ThemedText>
                <ThemedText style={styles.shopHeaderAddress}>
                  📍 {selectedShop.address}
                </ThemedText>
                <ThemedText style={styles.shopHeaderContact}>
                  📞 {selectedShop.contactNumber}
                </ThemedText>
                <TouchableOpacity
                  style={styles.viewMapButton}
                  onPress={() => {
                    router.push('/(buyer)/shop-map');
                  }}
                >
                  <ThemedText style={styles.viewMapButtonText}>View on Map →</ThemedText>
                </TouchableOpacity>
              </View>
            ) : (
              <View style={styles.selectShopPrompt}>
                <ThemedText>👈 Select a shop to see listings</ThemedText>
              </View>
            )
          }
          ListEmptyComponent={
            selectedShop ? (
              <View style={styles.noListings}>
                <ThemedText>No listings from this shop</ThemedText>
              </View>
            ) : null
          }
        />
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0, 0, 0, 0.1)',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  searchBar: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0, 0, 0, 0.05)',
  },
  searchInput: {
    backgroundColor: 'rgba(32, 138, 239, 0.1)',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: '#000',
  },
  shopsAndListings: {
    flex: 1,
    flexDirection: 'row',
  },
  shopsList: {
    width: '35%',
    borderRightWidth: 1,
    borderRightColor: 'rgba(0, 0, 0, 0.1)',
  },
  shopItem: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0, 0, 0, 0.05)',
  },
  shopItemActive: {
    backgroundColor: 'rgba(32, 138, 239, 0.1)',
  },
  shopName: {
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 4,
  },
  shopNameActive: {
    color: '#208AEF',
  },
  shopLocation: {
    fontSize: 11,
    opacity: 0.6,
    marginBottom: 2,
  },
  shopRating: {
    fontSize: 11,
    opacity: 0.7,
  },
  listingsList: {
    flex: 1,
  },
  shopHeader: {
    padding: 16,
    backgroundColor: 'rgba(32, 138, 239, 0.05)',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0, 0, 0, 0.1)',
  },
  shopHeaderName: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  shopHeaderAddress: {
    fontSize: 12,
    opacity: 0.7,
    marginBottom: 4,
  },
  shopHeaderContact: {
    fontSize: 12,
    opacity: 0.7,
    marginBottom: 12,
  },
  viewMapButton: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: '#208AEF',
    borderRadius: 6,
    alignItems: 'center',
  },
  viewMapButtonText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  listingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0, 0, 0, 0.05)',
  },
  listingInfo: {
    flex: 1,
  },
  listingModel: {
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 2,
  },
  listingSpecs: {
    fontSize: 11,
    opacity: 0.6,
  },
  listingPrice: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#208AEF',
    marginLeft: 8,
  },
  selectShopPrompt: {
    padding: 32,
    justifyContent: 'center',
    alignItems: 'center',
    opacity: 0.6,
  },
  noListings: {
    padding: 32,
    justifyContent: 'center',
    alignItems: 'center',
    opacity: 0.6,
  },
});

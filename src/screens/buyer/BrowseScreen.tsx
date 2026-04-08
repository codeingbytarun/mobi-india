import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useData } from '@/context/DataContext';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { FlatList, RefreshControl, StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';

export default function BuyerBrowseScreen() {
  const router = useRouter();
  const { listings, searchListings, setSelectedListing } = useData();
  const [searchQuery, setSearchQuery] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  const filteredListings = searchQuery
    ? searchListings({ brand: searchQuery }).concat(
        searchListings({ model: searchQuery })
      )
    : listings;

  const onRefresh = async () => {
    setRefreshing(true);
    // TODO: Refresh data from backend
    setTimeout(() => setRefreshing(false), 1000);
  };

  const handleListingPress = (listing: any) => {
    setSelectedListing(listing);
    // Navigate to detail view with listing ID
    router.push(`/(buyer)/${listing.id}`);
  };

  const newArrivals = listings.filter((l) => l.isNewArrival && !l.isSold);
  const bestDeals = listings
    .filter((l) => !l.isSold)
    .sort((a, b) => a.price - b.price)
    .slice(0, 5);

  return (
    <ThemedView style={styles.container}>
      <FlatList
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        contentContainerStyle={styles.content}
        ListHeaderComponent={
          <>
            <View style={styles.header}>
              <ThemedText style={styles.greeting}>Browse Phones</ThemedText>
              <TouchableOpacity 
                style={styles.mapButton}
                onPress={() => router.push('/(buyer)/shop-map')}
              >
                <ThemedText style={styles.mapButtonText}>🗺️ Map</ThemedText>
              </TouchableOpacity>
            </View>

            <View style={styles.searchBar}>
              <TextInput
                style={styles.searchInput}
                placeholder="Search by brand or model..."
                value={searchQuery}
                onChangeText={setSearchQuery}
                placeholderTextColor="#999"
              />
              <TouchableOpacity style={styles.searchButton}>
                <ThemedText>🔍</ThemedText>
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={styles.filterButton}
              onPress={() => setShowFilters(!showFilters)}
            >
              <ThemedText style={styles.filterButtonText}>🎚️ Filters</ThemedText>
            </TouchableOpacity>

            {newArrivals.length > 0 && (
              <>
                <ThemedText style={styles.sectionTitle}>✨ New Arrivals</ThemedText>
              </>
            )}
          </>
        }
        data={searchQuery ? filteredListings : listings}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.listingCard}
            onPress={() => handleListingPress(item)}
          >
            <View style={styles.listingHeader}>
              <View>
                <ThemedText style={styles.listingBrand}>{item.brand}</ThemedText>
                <ThemedText style={styles.listingModel}>{item.model}</ThemedText>
              </View>
              <ThemedText style={styles.listingPrice}>₹{item.price}</ThemedText>
            </View>

            <View style={styles.listingDetails}>
              <ThemedText style={styles.detail}>{item.storage}</ThemedText>
              <ThemedText style={styles.detail}>•</ThemedText>
              <ThemedText style={styles.detail}>{item.ram}</ThemedText>
              <ThemedText style={styles.detail}>•</ThemedText>
              <ThemedText style={styles.detail}>{item.condition}</ThemedText>
            </View>

            <View style={styles.listingFooter}>
              <ThemedText style={styles.footerText}>👁️ {item.views} views</ThemedText>
              {item.isNewArrival && <View style={styles.newBadge} />}
            </View>
          </TouchableOpacity>
        )}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.columnWrapper}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <ThemedText style={styles.emptyStateIcon}>📱</ThemedText>
            <ThemedText style={styles.emptyStateText}>No phones found</ThemedText>
          </View>
        }
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 16,
  },
  header: {
    marginBottom: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  mapButton: {
    backgroundColor: '#208AEF',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mapButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  searchBar: {
    flexDirection: 'row',
    marginBottom: 16,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    backgroundColor: 'rgba(32, 138, 239, 0.1)',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: '#000',
  },
  searchButton: {
    backgroundColor: '#208AEF',
    borderRadius: 8,
    width: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  filterButton: {
    flexDirection: 'row',
    backgroundColor: 'rgba(32, 138, 239, 0.1)',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 16,
    alignSelf: 'flex-start',
  },
  filterButtonText: {
    fontSize: 14,
    fontWeight: '500',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
  },
  columnWrapper: {
    gap: 12,
  },
  listingCard: {
    flex: 1,
    backgroundColor: 'rgba(32, 138, 239, 0.05)',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
  },
  listingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  listingBrand: {
    fontSize: 12,
    opacity: 0.7,
    fontWeight: '500',
  },
  listingModel: {
    fontSize: 13,
    fontWeight: '600',
  },
  listingPrice: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#208AEF',
  },
  listingDetails: {
    flexDirection: 'row',
    marginBottom: 8,
    flexWrap: 'wrap',
  },
  detail: {
    fontSize: 11,
    opacity: 0.6,
    marginRight: 4,
  },
  listingFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  footerText: {
    fontSize: 11,
    opacity: 0.6,
  },
  newBadge: {
    width: 8,
    height: 8,
    backgroundColor: '#4CAF50',
    borderRadius: 4,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 48,
  },
  emptyStateIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
  emptyStateText: {
    fontSize: 16,
    opacity: 0.7,
  },
});

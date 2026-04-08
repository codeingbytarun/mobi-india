import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useData } from '@/context/DataContext';
import { useRouter } from 'expo-router';
import { FlatList, StyleSheet, TouchableOpacity, View } from 'react-native';

export default function WishlistScreen() {
  const router = useRouter();
  const { wishlistItems, removeFromWishlist, setSelectedListing } = useData();

  const handleItemPress = (listingid: string) => {
    const item = wishlistItems.find((w) => w.listingId === listingid);
    if (item) {
      setSelectedListing(item.listing);
      // Navigate to detail view
    }
  };

  const handleRemove = async (itemId: string) => {
    await removeFromWishlist(itemId);
  };

  return (
    <ThemedView style={styles.container}>
      <FlatList
        contentContainerStyle={styles.content}
        ListHeaderComponent={
          <>
            <View style={styles.header}>
              <ThemedText style={styles.title}>Saved Phones</ThemedText>
              <ThemedText style={styles.count}>
                {wishlistItems.length} saved
              </ThemedText>
            </View>
          </>
        }
        data={wishlistItems}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <TouchableOpacity
              style={styles.cardContent}
              onPress={() => handleItemPress(item.listingId)}
            >
              <View>
                <ThemedText style={styles.brand}>{item.listing.brand}</ThemedText>
                <ThemedText style={styles.model}>{item.listing.model}</ThemedText>
                <ThemedText style={styles.specs}>
                  {item.listing.storage} • {item.listing.ram}
                </ThemedText>
                <ThemedText style={styles.shopName}>📍 {item.shop.name}</ThemedText>
              </View>
            </TouchableOpacity>

            <View style={styles.priceAndAction}>
              <ThemedText style={styles.price}>₹{item.listing.price}</ThemedText>
              <TouchableOpacity
                style={styles.removeButton}
                onPress={() => handleRemove(item.id)}
              >
                <ThemedText style={styles.removeButtonText}>✕</ThemedText>
              </TouchableOpacity>
            </View>
          </View>
        )}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <ThemedText style={styles.emptyStateIcon}>❤️</ThemedText>
            <ThemedText style={styles.emptyStateText}>No saved phones</ThemedText>
            <ThemedText style={styles.emptyStateSubtext}>
              Save your favorite listings to view them later
            </ThemedText>
            <TouchableOpacity
              style={styles.browseButton}
              onPress={() => {
                // Use tab navigation to go to browse
                // In a real app, you would navigate to the home/browse tab
              }}
            >
              <ThemedText style={styles.browseButtonText}>Browse Phones</ThemedText>
            </TouchableOpacity>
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
    marginBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  count: {
    fontSize: 14,
    opacity: 0.7,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: 'rgba(32, 138, 239, 0.05)',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cardContent: {
    flex: 1,
  },
  brand: {
    fontSize: 12,
    opacity: 0.7,
    fontWeight: '500',
    marginBottom: 2,
  },
  model: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  specs: {
    fontSize: 12,
    opacity: 0.6,
    marginBottom: 4,
  },
  shopName: {
    fontSize: 12,
    opacity: 0.7,
  },
  priceAndAction: {
    alignItems: 'flex-end',
    gap: 8,
  },
  price: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#208AEF',
  },
  removeButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(211, 47, 47, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  removeButtonText: {
    color: '#d32f2f',
    fontSize: 16,
    fontWeight: '600',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 64,
  },
  emptyStateIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyStateText: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
  emptyStateSubtext: {
    fontSize: 14,
    opacity: 0.7,
    textAlign: 'center',
    marginBottom: 24,
    maxWidth: 250,
  },
  browseButton: {
    backgroundColor: '#208AEF',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  browseButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
});

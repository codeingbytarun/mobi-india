import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useAuth } from '@/context/AuthContext';
import { useData } from '@/context/DataContext';
import { useRouter } from 'expo-router';
import { Alert, FlatList, StyleSheet, TouchableOpacity, View } from 'react-native';

export default function ManageInventoryScreen() {
  const router = useRouter();
  const { shop } = useAuth();
  const { listings, getListingsByShop, updateListing, deleteListing } = useData();

  const shopListings = shop ? getListingsByShop(shop.id) : [];

  const handleMarkSold = async (listingId: string) => {
    Alert.alert('Mark as Sold?', 'This will hide the listing from buyers.', [
      { text: 'Cancel' },
      {
        text: 'Mark as Sold',
        onPress: async () => {
          await updateListing(listingId, { isSold: true });
        },
      },
    ]);
  };

  const handleDelete = async (listingId: string) => {
    Alert.alert('Delete Listing?', 'This action cannot be undone.', [
      { text: 'Cancel' },
      {
        text: 'Delete',
        onPress: async () => {
          await deleteListing(listingId);
        },
        style: 'destructive',
      },
    ]);
  };

  const handleEdit = (listingId: string) => {
    // Edit functionality to be implemented
    Alert.alert('Edit', 'Edit functionality coming soon');
  };

  return (
    <ThemedView style={styles.container}>
      <FlatList
        contentContainerStyle={styles.content}
        ListHeaderComponent={
          <>
            <View style={styles.header}>
              <ThemedText style={styles.title}>Manage Inventory</ThemedText>
              <ThemedText style={styles.count}>{shopListings.length} active listings</ThemedText>
            </View>
          </>
        }
        data={shopListings}
        renderItem={({ item }) => (
          <View style={styles.listingCard}>
            <View style={styles.listingTop}>
              <View style={styles.listingInfo}>
                <ThemedText style={styles.listingModel}>{item.brand} {item.model}</ThemedText>
                <ThemedText style={styles.listingSpecs}>{item.storage} • {item.ram} • {item.condition}</ThemedText>
                <ThemedText style={styles.listingPrice}>₹{item.price}</ThemedText>
              </View>
              <View style={styles.listingStats}>
                <View>
                  <ThemedText style={styles.statValue}>{item.views}</ThemedText>
                  <ThemedText style={styles.statLabel}>Views</ThemedText>
                </View>
                <View>
                  <ThemedText style={styles.statValue}>{item.contacts}</ThemedText>
                  <ThemedText style={styles.statLabel}>Contacts</ThemedText>
                </View>
              </View>
            </View>

            {item.isNewArrival && (
              <View style={styles.badge}>
                <ThemedText style={styles.badgeText}>✨ New Arrival</ThemedText>
              </View>
            )}

            <View style={styles.actions}>
              <TouchableOpacity
                style={[styles.actionButton, styles.actionButtonSecondary]}
                onPress={() => handleEdit(item.id)}
              >
                <ThemedText style={styles.actionButtonText}>Edit</ThemedText>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.actionButton, styles.actionButtonWarning]}
                onPress={() => handleMarkSold(item.id)}
              >
                <ThemedText style={styles.actionButtonText}>Mark Sold</ThemedText>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.actionButton, styles.actionButtonDanger]}
                onPress={() => handleDelete(item.id)}
              >
                <ThemedText style={[styles.actionButtonText, { color: '#fff' }]}>Delete</ThemedText>
              </TouchableOpacity>
            </View>
          </View>
        )}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <ThemedText style={styles.emptyStateIcon}>📭</ThemedText>
            <ThemedText style={styles.emptyStateText}>No active listings</ThemedText>
            <TouchableOpacity
              style={styles.addButton}
              onPress={() => router.push('/(seller)/add-listing')}
            >
              <ThemedText style={styles.addButtonText}>Add your first listing</ThemedText>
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
  listingCard: {
    backgroundColor: 'rgba(32, 138, 239, 0.05)',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#208AEF',
  },
  listingTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  listingInfo: {
    flex: 1,
  },
  listingModel: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  listingSpecs: {
    fontSize: 12,
    opacity: 0.7,
    marginBottom: 4,
  },
  listingPrice: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#208AEF',
  },
  listingStats: {
    flexDirection: 'row',
    gap: 16,
  },
  statValue: {
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  statLabel: {
    fontSize: 11,
    opacity: 0.7,
  },
  badge: {
    backgroundColor: 'rgba(76, 175, 80, 0.1)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    marginBottom: 12,
    alignSelf: 'flex-start',
  },
  badgeText: {
    fontSize: 12,
    color: '#4CAF50',
    fontWeight: '600',
  },
  actions: {
    flexDirection: 'row',
    gap: 8,
  },
  actionButton: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 8,
    borderRadius: 6,
    alignItems: 'center',
    borderWidth: 1,
  },
  actionButtonSecondary: {
    borderColor: '#208AEF',
  },
  actionButtonWarning: {
    borderColor: '#FF9800',
  },
  actionButtonDanger: {
    backgroundColor: '#d32f2f',
    borderColor: '#d32f2f',
  },
  actionButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#208AEF',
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
    marginBottom: 16,
  },
  addButton: {
    backgroundColor: '#208AEF',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  addButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
});

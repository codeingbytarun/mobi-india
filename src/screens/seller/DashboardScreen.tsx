import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useAuth } from '@/context/AuthContext';
import { useData } from '@/context/DataContext';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { FlatList, RefreshControl, StyleSheet, TouchableOpacity, View } from 'react-native';

interface StatCard {
  label: string;
  value: string | number;
  icon: string;
}

export default function SellerDashboardScreen() {
  const router = useRouter();
  const { shop } = useAuth();
  const { listings, contactRequests, getListingsByShop } = useData();
  const [refreshing, setRefreshing] = useState(false);

  const shopListings = shop ? getListingsByShop(shop.id) : [];
  const shopContacts = shop ? contactRequests.filter((c) => c.shopId === shop.id) : [];

  const totalViews = shopListings.reduce((sum, l) => sum + l.views, 0);
  const totalContacts = shopListings.reduce((sum, l) => sum + l.contacts, 0);
  const soldListings = listings.filter((l) => l.shopId === shop?.id && l.isSold).length;

  const stats: StatCard[] = [
    { label: 'Active Listings', value: shopListings.length, icon: '📱' },
    { label: 'Total Views', value: totalViews, icon: '👁️' },
    { label: 'Contact Requests', value: totalContacts, icon: '📞' },
    { label: 'Sold Items', value: soldListings, icon: '✅' },
  ];

  const onRefresh = async () => {
    setRefreshing(true);
    // TODO: Refresh data from backend
    setTimeout(() => setRefreshing(false), 1000);
  };

  return (
    <ThemedView style={styles.container}>
      <FlatList
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        contentContainerStyle={styles.content}
        ListHeaderComponent={
          <>
            <View style={styles.header}>
              <ThemedText style={styles.greeting}>Welcome 👋</ThemedText>
              <ThemedText style={styles.shopName}>{shop?.name || 'Your Shop'}</ThemedText>
            </View>

            <View style={styles.statsGrid}>
              {stats.map((stat, index) => (
                <View key={index} style={styles.statCard}>
                  <ThemedText style={styles.statLabel}>{stat.icon}</ThemedText>
                  <ThemedText style={styles.statValue}>{stat.value}</ThemedText>
                  <ThemedText style={styles.statText}>{stat.label}</ThemedText>
                </View>
              ))}
            </View>

            <View style={styles.quickActions}>
              <TouchableOpacity
                style={styles.actionButton}
                onPress={() => router.push('/(seller)/add-listing')}
              >
                <ThemedText style={styles.actionIcon}>➕</ThemedText>
                <ThemedText style={styles.actionLabel}>Add Listing</ThemedText>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.actionButton}
                onPress={() => router.push('/(seller)/inventory')}
              >
                <ThemedText style={styles.actionIcon}>📦</ThemedText>
                <ThemedText style={styles.actionLabel}>Inventory</ThemedText>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.actionButton}
                onPress={() => router.push('/(seller)/contacts')}
              >
                <ThemedText style={styles.actionIcon}>💬</ThemedText>
                <ThemedText style={styles.actionLabel}>Requests</ThemedText>
              </TouchableOpacity>
            </View>

            <ThemedText style={styles.sectionTitle}>Recent Listings</ThemedText>
          </>
        }
        data={shopListings.slice(0, 5)}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.listingCard}
            onPress={() => router.push(`/(seller)/inventory`)}
          >
            <View style={styles.listingHeader}>
              <ThemedText style={styles.listingModel}>{item.brand} {item.model}</ThemedText>
              <ThemedText style={styles.listingPrice}>₹{item.price}</ThemedText>
            </View>
            <View style={styles.listingDetails}>
              <ThemedText style={styles.listingDetail}>{item.storage} • {item.ram}</ThemedText>
              <ThemedText style={styles.listingDetail}>{item.views} views • {item.contacts} contacts</ThemedText>
            </View>
            {item.isNewArrival && <ThemedText style={styles.badge}>New Arrival</ThemedText>}
          </TouchableOpacity>
        )}
        keyExtractor={(item) => item.id}
        scrollEnabled={false}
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
  greeting: {
    fontSize: 14,
    opacity: 0.7,
    marginBottom: 4,
  },
  shopName: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 24,
    gap: 12,
  },
  statCard: {
    flex: 1,
    minWidth: '48%',
    backgroundColor: 'rgba(32, 138, 239, 0.1)',
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 12,
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 24,
    marginBottom: 4,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  statText: {
    fontSize: 12,
    opacity: 0.7,
    textAlign: 'center',
  },
  quickActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 24,
    gap: 12,
  },
  actionButton: {
    width: '23%',
    backgroundColor: 'rgba(32, 138, 239, 0.08)',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 8,
    alignItems: 'center',
  },
  actionIcon: {
    fontSize: 20,
    marginBottom: 4,
  },
  actionLabel: {
    fontSize: 11,
    textAlign: 'center',
    fontWeight: '500',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
  },
  listingCard: {
    backgroundColor: 'rgba(32, 138, 239, 0.05)',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 12,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#208AEF',
  },
  listingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  listingModel: {
    fontSize: 14,
    fontWeight: '600',
    flex: 1,
  },
  listingPrice: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#208AEF',
  },
  listingDetails: {
    marginBottom: 8,
  },
  listingDetail: {
    fontSize: 12,
    opacity: 0.7,
  },
  badge: {
    color: '#4CAF50',
    fontSize: 10,
    fontWeight: '600',
  },
});

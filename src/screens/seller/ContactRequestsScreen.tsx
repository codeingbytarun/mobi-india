import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useAuth } from '@/context/AuthContext';
import { useData } from '@/context/DataContext';
import { Alert, FlatList, Linking, StyleSheet, TouchableOpacity, View } from 'react-native';

export default function ContactRequestsScreen() {
  const { shop } = useAuth();
  const { contactRequests, updateContactRequest } = useData();

  const shopRequests = shop ? contactRequests.filter((r) => r.shopId === shop.id) : [];
  const pendingRequests = shopRequests.filter((r) => r.status === 'pending');
  const completedRequests = shopRequests.filter((r) => r.status === 'completed');

  const handleCall = async (phoneNumber: string) => {
    try {
      await Linking.openURL(`tel:${phoneNumber}`);
    } catch (error) {
      Alert.alert('Error', 'Could not make call');
    }
  };

  const handleWhatsApp = async (phoneNumber: string) => {
    try {
      const url = `whatsapp://send?phone=${phoneNumber}`;
      await Linking.openURL(url);
    } catch (error) {
      Alert.alert('Error', 'WhatsApp is not installed');
    }
  };

  const handleMarkCompleted = async (requestId: string) => {
    await updateContactRequest(requestId, 'completed');
  };

  const renderRequest = ({ item }: { item: any }) => (
    <View style={styles.requestCard}>
      <View style={styles.requestHeader}>
        <View>
          <ThemedText style={styles.buyerName}>{item.buyerName}</ThemedText>
          <ThemedText style={styles.listingTitle} numberOfLines={1}>
            {item.listingTitle}
          </ThemedText>
        </View>
        <View
          style={[
            styles.statusBadge,
            item.status === 'pending' ? styles.statusPending : styles.statusCompleted,
          ]}
        >
          <ThemedText
            style={[
              styles.statusText,
              item.status === 'completed' && styles.statusTextCompleted,
            ]}
          >
            {item.status === 'pending' ? '⏳' : '✓'} {item.status}
          </ThemedText>
        </View>
      </View>

      <ThemedText style={styles.requestDetails}>
        📱 {item.buyerPhone}
      </ThemedText>

      {item.message && (
        <ThemedText style={styles.message}>{item.message}</ThemedText>
      )}

      <View style={styles.actions}>
        <TouchableOpacity
          style={[styles.actionButton, styles.callButton]}
          onPress={() => handleCall(item.buyerPhone)}
        >
          <ThemedText style={styles.actionButtonText}>📞 Call</ThemedText>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.actionButton, styles.whatsappButton]}
          onPress={() => handleWhatsApp(item.buyerPhone)}
        >
          <ThemedText style={styles.actionButtonText}>💬 WhatsApp</ThemedText>
        </TouchableOpacity>

        {item.status === 'pending' && (
          <TouchableOpacity
            style={[styles.actionButton, styles.checkButton]}
            onPress={() => handleMarkCompleted(item.id)}
          >
            <ThemedText style={styles.actionButtonText}>✓ Done</ThemedText>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );

  return (
    <ThemedView style={styles.container}>
      <FlatList
        contentContainerStyle={styles.content}
        ListHeaderComponent={
          <>
            <View style={styles.header}>
              <ThemedText style={styles.title}>Customer Requests</ThemedText>
              <ThemedText style={styles.count}>
                {pendingRequests.length} pending, {completedRequests.length} completed
              </ThemedText>
            </View>

            {pendingRequests.length > 0 && (
              <>
                <ThemedText style={styles.sectionTitle}>Pending Requests</ThemedText>
              </>
            )}
          </>
        }
        data={pendingRequests.length > 0 ? pendingRequests : shopRequests}
        renderItem={renderRequest}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <ThemedText style={styles.emptyStateIcon}>📭</ThemedText>
            <ThemedText style={styles.emptyStateText}>No contact requests yet</ThemedText>
            <ThemedText style={styles.emptyStateSubtext}>
              Customers will contact you when they're interested in your listings
            </ThemedText>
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
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 12,
    opacity: 0.7,
  },
  requestCard: {
    backgroundColor: 'rgba(32, 138, 239, 0.05)',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#208AEF',
  },
  requestHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  buyerName: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  listingTitle: {
    fontSize: 12,
    opacity: 0.7,
    flex: 1,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    marginLeft: 8,
  },
  statusPending: {
    backgroundColor: 'rgba(255, 152, 0, 0.2)',
  },
  statusCompleted: {
    backgroundColor: 'rgba(76, 175, 80, 0.2)',
  },
  statusText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#FF9800',
  },
  statusTextCompleted: {
    color: '#4CAF50',
  },
  requestDetails: {
    fontSize: 14,
    marginBottom: 8,
  },
  message: {
    fontSize: 12,
    opacity: 0.7,
    fontStyle: 'italic',
    marginBottom: 12,
    paddingVertical: 8,
    borderLeftWidth: 2,
    borderLeftColor: '#208AEF',
    paddingLeft: 8,
  },
  actions: {
    flexDirection: 'row',
    gap: 8,
  },
  actionButton: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 6,
    alignItems: 'center',
  },
  callButton: {
    backgroundColor: 'rgba(76, 175, 80, 0.2)',
  },
  whatsappButton: {
    backgroundColor: 'rgba(76, 175, 80, 0.2)',
  },
  checkButton: {
    backgroundColor: 'rgba(33, 150, 243, 0.2)',
  },
  actionButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#4CAF50',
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
    fontWeight: '600',
    marginBottom: 8,
  },
  emptyStateSubtext: {
    fontSize: 14,
    opacity: 0.7,
    textAlign: 'center',
    maxWidth: 250,
  },
});

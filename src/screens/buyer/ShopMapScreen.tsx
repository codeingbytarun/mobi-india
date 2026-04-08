import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useData } from '@/context/DataContext';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, Linking, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';

export default function ShopMapScreen() {
  const router = useRouter();
  const { shops } = useData();
  const [selectedShopId, setSelectedShopId] = useState<string | null>(null);

  // Get initial region (Bangalore - where shops are)
  const initialRegion = {
    latitude: 12.9716,
    longitude: 77.5946,
    latitudeDelta: 0.1,
    longitudeDelta: 0.1,
  };

  const selectedShop = selectedShopId ? shops.find((s) => s.id === selectedShopId) : null;

  const handleMarkerPress = (shop: any) => {
    setSelectedShopId(shop.id);
  };

  const handleCallShop = () => {
    if (!selectedShop) return;
    try {
      Linking.openURL(`tel:${selectedShop.contactNumber}`);
    } catch (error) {
      Alert.alert('Error', 'Could not make call');
    }
  };

  const handleWhatsAppShop = () => {
    if (!selectedShop) return;
    try {
      const url = `whatsapp://send?phone=${selectedShop.contactNumber}`;
      Linking.openURL(url);
    } catch (error) {
      Alert.alert('Error', 'WhatsApp is not installed');
    }
  };

  const handleViewListings = () => {
    if (!selectedShop) return;
    router.back();
  };

  return (
    <ThemedView style={styles.container}>
      {/* Google Map */}
      <MapView
        provider={PROVIDER_GOOGLE}
        style={styles.map}
        initialRegion={initialRegion}
        zoomEnabled={true}
        scrollEnabled={true}
      >
        {shops && shops.map((shop) => (
          <Marker
            key={shop.id}
            coordinate={{
              latitude: shop.latitude || 12.9716,
              longitude: shop.longitude || 77.5946,
            }}
            title={shop.name}
            description={shop.location}
            onPress={() => handleMarkerPress(shop)}
            pinColor={selectedShopId === shop.id ? '#208AEF' : '#FF6B6B'}
          />
        ))}
      </MapView>

      {/* Header with back button */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <ThemedText style={styles.backButtonText}>← Back</ThemedText>
        </TouchableOpacity>
        <ThemedText style={styles.headerTitle}>Shops Map</ThemedText>
        <View style={{ width: 50 }} />
      </View>

      {/* Shop Info Card at Bottom */}
      {selectedShop && (
        <ScrollView style={styles.shopCard} scrollEnabled={true}>
          <View style={styles.shopCardContent}>
            <ThemedText style={styles.shopName}>{selectedShop.name}</ThemedText>
            <ThemedText style={styles.shopLocation}>📍 {selectedShop.location}</ThemedText>
            <ThemedText style={styles.shopAddress}>📮 {selectedShop.address}</ThemedText>

            <View style={styles.detailsRow}>
              <View style={styles.detailItem}>
                <ThemedText style={styles.detailLabel}>Phone</ThemedText>
                <ThemedText style={styles.detailValue}>{selectedShop.contactNumber}</ThemedText>
              </View>
              {selectedShop.rating && (
                <View style={styles.detailItem}>
                  <ThemedText style={styles.detailLabel}>Rating</ThemedText>
                  <ThemedText style={styles.detailValue}>⭐ {selectedShop.rating}</ThemedText>
                </View>
              )}
              {selectedShop.reviewCount && (
                <View style={styles.detailItem}>
                  <ThemedText style={styles.detailLabel}>Reviews</ThemedText>
                  <ThemedText style={styles.detailValue}>{selectedShop.reviewCount}</ThemedText>
                </View>
              )}
            </View>

            <View style={styles.buttonGroup}>
              <TouchableOpacity 
                style={[styles.button, styles.callButton]} 
                onPress={handleCallShop}
              >
                <ThemedText style={styles.buttonText}>📞 Call</ThemedText>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.button, styles.whatsappButton]} 
                onPress={handleWhatsAppShop}
              >
                <ThemedText style={styles.buttonText}>💬 WhatsApp</ThemedText>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.button, styles.listingsButton]} 
                onPress={handleViewListings}
              >
                <ThemedText style={styles.buttonText}>📦 Listings</ThemedText>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      )}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    flex: 1,
  },
  header: {
    position: 'absolute',
    top: 12,
    left: 16,
    right: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    zIndex: 10,
  },
  backButton: {
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  backButtonText: {
    color: '#208AEF',
    fontSize: 14,
    fontWeight: '600',
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  shopCard: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    maxHeight: '40%',
    backgroundColor: 'white',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  shopCardContent: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 24,
  },
  shopName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  shopLocation: {
    fontSize: 14,
    opacity: 0.7,
    marginBottom: 4,
  },
  shopAddress: {
    fontSize: 12,
    opacity: 0.6,
    marginBottom: 12,
    lineHeight: 18,
  },
  detailsRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0, 0, 0, 0.1)',
  },
  detailItem: {
    flex: 1,
  },
  detailLabel: {
    fontSize: 11,
    opacity: 0.6,
    fontWeight: '500',
    marginBottom: 4,
  },
  detailValue: {
    fontSize: 13,
    fontWeight: '600',
  },
  buttonGroup: {
    flexDirection: 'row',
    gap: 8,
  },
  button: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  callButton: {
    backgroundColor: '#FF6B6B',
  },
  whatsappButton: {
    backgroundColor: '#25D366',
  },
  listingsButton: {
    backgroundColor: '#208AEF',
  },
  buttonText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
});

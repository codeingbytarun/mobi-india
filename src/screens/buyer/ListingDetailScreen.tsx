import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useData } from '@/context/DataContext';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, Image, Linking, Modal, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';

export default function ListingDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const { getListingById, getShopById, isInWishlist, addToWishlist, removeFromWishlist, addContactRequest } = useData();
  
  const listing = getListingById(id as string);
  const shop = listing ? getShopById(listing.shopId) : null;
  const [isSaved, setIsSaved] = useState(listing ? isInWishlist(listing.id) : false);
  const [loading, setLoading] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [fullScreenImageIndex, setFullScreenImageIndex] = useState<number | null>(null);

  // Generate dummy images if listing has images
  const getPhoneImages = () => {
    if (listing?.images && listing.images.length > 0) {
      // Use actual images or generate dummy ones
      return listing.images.length > 0 
        ? listing.images 
        : generateDummyImages(listing.brand, listing.model);
    }
    return generateDummyImages(listing?.brand, listing?.model);
  };

  const generateDummyImages = (brand?: string, model?: string) => {
    const searchTerm = `${brand || 'phone'} ${model || ''}`.trim().replace(/\s+/g, '+');
    return [
      `https://via.placeholder.com/400x500?text=${searchTerm}+View+1`,
      `https://via.placeholder.com/400x500?text=${searchTerm}+Front`,
      `https://via.placeholder.com/400x500?text=${searchTerm}+Back`,
      `https://via.placeholder.com/400x500?text=${searchTerm}+Side`,
    ];
  };

  const images = getPhoneImages();

  if (!listing || !shop) {
    return (
      <ThemedView style={styles.container}>
        <View style={styles.emptyState}>
          <ThemedText>Listing not found</ThemedText>
        </View>
      </ThemedView>
    );
  }

  const handleSave = async () => {
    setIsSaved(!isSaved);
    if (!isSaved) {
      await addToWishlist({
        id: Math.random().toString(36).substr(2, 9),
        userId: 'current-user', // TODO: Get from auth
        listingId: listing.id,
        listing,
        shop,
        addedAt: new Date().toISOString(),
      });
    } else {
      // Remove from wishlist
      const wishlistItem = {items: [{ id: listing.id }]};
      // TODO: Implement remove
    }
  };

  const handleCall = async () => {
    try {
      await Linking.openURL(`tel:${shop.contactNumber}`);
      
      // Log contact request
      await addContactRequest({
        id: Math.random().toString(36).substr(2, 9),
        listingId: listing.id,
        listingTitle: `${listing.brand} ${listing.model}`,
        buyerId: 'current-user',
        shopId: shop.id,
        buyerName: 'User', // TODO: Get from auth
        buyerPhone: '0000000000', // TODO: Get from auth
        contactMethod: 'call',
        status: 'pending',
        createdAt: new Date().toISOString(),
      });
    } catch (error) {
      Alert.alert('Error', 'Could not make call');
    }
  };

  const handleWhatsApp = async () => {
    try {
      const url = `whatsapp://send?phone=${shop.contactNumber}`;
      await Linking.openURL(url);

      // Log contact request
      await addContactRequest({
        id: Math.random().toString(36).substr(2, 9),
        listingId: listing.id,
        listingTitle: `${listing.brand} ${listing.model}`,
        buyerId: 'current-user',
        shopId: shop.id,
        buyerName: 'User',
        buyerPhone: '0000000000',
        contactMethod: 'whatsapp',
        status: 'pending',
        createdAt: new Date().toISOString(),
      });
    } catch (error) {
      Alert.alert('Error', 'WhatsApp is not installed');
    }
  };

  const getConditionColor = (condition: string) => {
    switch (condition) {
      case 'excellent':
        return '#4CAF50';
      case 'good':
        return '#8BC34A';
      case 'fair':
        return '#FF9800';
      case 'needs-repairs':
        return '#f44336';
      default:
        return '#999';
    }
  };

  return (
    <ThemedView style={styles.container}>
      {/* Back Button Header */}
      <View style={styles.backHeader}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <ThemedText style={styles.backButtonText}>← Back</ThemedText>
        </TouchableOpacity>
        <ThemedText style={styles.headerTitle}>Phone Details</ThemedText>
        <View style={{ width: 60 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* Images Gallery - Single Image with Navigation */}
        <View style={styles.gallerySection}>
          <TouchableOpacity
            style={styles.imageContainer}
            onPress={() => setFullScreenImageIndex(currentImageIndex)}
            activeOpacity={0.8}
          >
            <Image
              key={`image-${currentImageIndex}`}
              source={{ uri: images[currentImageIndex] }}
              style={styles.image}
              resizeMode="contain"
            />
          </TouchableOpacity>
          
          {/* Previous Button */}
          {images.length > 1 && (
            <TouchableOpacity
              style={[styles.navButton, styles.prevButton]}
              onPress={() => setCurrentImageIndex(prev => prev === 0 ? images.length - 1 : prev - 1)}
            >
              <ThemedText style={styles.navButtonText}>‹</ThemedText>
            </TouchableOpacity>
          )}

          {/* Next Button */}
          {images.length > 1 && (
            <TouchableOpacity
              style={[styles.navButton, styles.nextButton]}
              onPress={() => setCurrentImageIndex(prev => prev === images.length - 1 ? 0 : prev + 1)}
            >
              <ThemedText style={styles.navButtonText}>›</ThemedText>
            </TouchableOpacity>
          )}

          {/* Image Counter */}
          {images.length > 1 && (
            <View style={styles.imageCounter}>
              <ThemedText style={styles.imageCounterText}>
                {currentImageIndex + 1}/{images.length}
              </ThemedText>
            </View>
          )}
          
          {/* Save to Wishlist Button */}
          <TouchableOpacity
            style={styles.saveButton}
            onPress={handleSave}
          >
            <ThemedText style={styles.saveButtonText}>
              {isSaved ? '❤️' : '🤍'}
            </ThemedText>
          </TouchableOpacity>
        </View>

        {/* Full Screen Image Modal */}
        <Modal
          visible={fullScreenImageIndex !== null}
          transparent={true}
          onRequestClose={() => setFullScreenImageIndex(null)}
        >
          <View style={styles.fullScreenImageContainer}>
            <TouchableOpacity
              style={styles.fullScreenCloseButton}
              onPress={() => setFullScreenImageIndex(null)}
            >
              <ThemedText style={styles.fullScreenCloseButtonText}>✕</ThemedText>
            </TouchableOpacity>
            
            {fullScreenImageIndex !== null && (
              <Image
                source={{ uri: images[fullScreenImageIndex] }}
                style={styles.fullScreenImage}
                resizeMode="contain"
              />
            )}
            
            {/* Image Number */}
            <View style={styles.fullScreenImageNumber}>
              <ThemedText style={styles.fullScreenImageNumberText}>
                {(fullScreenImageIndex ?? 0) + 1}/{images.length}
              </ThemedText>
            </View>
          </View>
        </Modal>

        {/* Header */}
        <View style={styles.header}>
          <View>
            <ThemedText style={styles.brand}>{listing.brand}</ThemedText>
            <ThemedText style={styles.model}>{listing.model}</ThemedText>
          </View>
          <ThemedText style={styles.price}>₹{listing.price.toLocaleString()}</ThemedText>
        </View>

        {/* Specs */}
        <View style={styles.specsGrid}>
          <View style={styles.specCard}>
            <ThemedText style={styles.specLabel}>Storage</ThemedText>
            <ThemedText style={styles.specValue}>{listing.storage}</ThemedText>
          </View>
          <View style={styles.specCard}>
            <ThemedText style={styles.specLabel}>RAM</ThemedText>
            <ThemedText style={styles.specValue}>{listing.ram}</ThemedText>
          </View>
          <View style={styles.specCard}>
            <ThemedText style={styles.specLabel}>Condition</ThemedText>
            <ThemedText style={[styles.specValue, { color: getConditionColor(listing.condition) }]}>
              {listing.condition}
            </ThemedText>
          </View>
        </View>

        {/* Description */}
        {listing.description && (
          <View style={styles.section}>
            <ThemedText style={styles.sectionTitle}>Description</ThemedText>
            <ThemedText style={styles.description}>{listing.description}</ThemedText>
          </View>
        )}

        {/* Shop Info */}
        <View style={styles.section}>
          <ThemedText style={styles.sectionTitle}>Shop Information</ThemedText>
          <TouchableOpacity style={styles.shopCard}>
            <View>
              <ThemedText style={styles.shopName}>{shop.name}</ThemedText>
              <ThemedText style={styles.shopLocation}>📍 {shop.address}</ThemedText>
              {shop.rating && (
                <ThemedText style={styles.shopRating}>
                  ⭐ {shop.rating} ({shop.reviewCount} reviews)
                </ThemedText>
              )}
            </View>
          </TouchableOpacity>
        </View>

        {/* Stats */}
        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <ThemedText style={styles.statLabel}>Views</ThemedText>
            <ThemedText style={styles.statValue}>{listing.views}</ThemedText>
          </View>
          <View style={styles.statItem}>
            <ThemedText style={styles.statLabel}>Interested</ThemedText>
            <ThemedText style={styles.statValue}>{listing.contacts}</ThemedText>
          </View>
          <View style={styles.statItem}>
            <ThemedText style={styles.statLabel}>Posted</ThemedText>
            <ThemedText style={styles.statValue}>
              {new Date(listing.createdAt).toLocaleDateString()}
            </ThemedText>
          </View>
        </View>

        {/* Contact Actions */}
        <View style={styles.actions}>
          <TouchableOpacity
            style={[styles.actionButton, styles.callButton]}
            onPress={handleCall}
          >
            <ThemedText style={styles.actionButtonText}>📞 Call Seller</ThemedText>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionButton, styles.whatsappButton]}
            onPress={handleWhatsApp}
          >
            <ThemedText style={styles.actionButtonText}>💬 WhatsApp</ThemedText>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0, 0, 0, 0.1)',
    backgroundColor: '#fff',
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
  content: {
    paddingBottom: 20,
  },
  gallerySection: {
    position: 'relative',
    height: 320,
    backgroundColor: 'rgba(32, 138, 239, 0.05)',
    marginBottom: 16,
    borderRadius: 8,
    overflow: 'hidden',
  },
  imageContainer: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },
  navButton: {
    position: 'absolute',
    top: '50%',
    marginTop: -20,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  prevButton: {
    left: 12,
  },
  nextButton: {
    right: 12,
  },
  navButtonText: {
    fontSize: 28,
    color: '#fff',
    fontWeight: 'bold',
  },
  imageCounter: {
    position: 'absolute',
    bottom: 12,
    left: '50%',
    marginLeft: -30,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  imageCounterText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  saveButton: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  saveButtonText: {
    fontSize: 24,
  },
  fullScreenImageContainer: {
    flex: 1,
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  fullScreenImage: {
    width: '100%',
    height: '80%',
  },
  fullScreenCloseButton: {
    position: 'absolute',
    top: 40,
    right: 16,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 100,
  },
  fullScreenCloseButtonText: {
    fontSize: 28,
    color: '#fff',
    fontWeight: 'bold',
  },
  fullScreenImageNumber: {
    position: 'absolute',
    bottom: 30,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
  },
  fullScreenImageNumberText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0, 0, 0, 0.1)',
  },
  brand: {
    fontSize: 12,
    opacity: 0.7,
    fontWeight: '500',
    marginBottom: 4,
  },
  model: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  price: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#208AEF',
  },
  specsGrid: {
    flexDirection: 'row',
    padding: 16,
    gap: 12,
  },
  specCard: {
    flex: 1,
    backgroundColor: 'rgba(32, 138, 239, 0.1)',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
  },
  specLabel: {
    fontSize: 12,
    opacity: 0.7,
    marginBottom: 4,
  },
  specValue: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  section: {
    paddingHorizontal: 16,
    marginVertical: 12,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
    opacity: 0.8,
  },
  shopCard: {
    backgroundColor: 'rgba(32, 138, 239, 0.05)',
    borderRadius: 8,
    padding: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#208AEF',
  },
  shopName: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
  },
  shopLocation: {
    fontSize: 12,
    opacity: 0.7,
    marginBottom: 4,
  },
  shopRating: {
    fontSize: 12,
    opacity: 0.7,
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginVertical: 16,
    gap: 12,
  },
  statItem: {
    flex: 1,
    backgroundColor: 'rgba(32, 138, 239, 0.1)',
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 11,
    opacity: 0.7,
    marginBottom: 4,
  },
  statValue: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  actions: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    gap: 12,
  },
  actionButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  callButton: {
    backgroundColor: 'rgba(76, 175, 80, 0.2)',
  },
  whatsappButton: {
    backgroundColor: 'rgba(76, 175, 80, 0.2)',
  },
  actionButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4CAF50',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

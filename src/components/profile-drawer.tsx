import { ThemedText } from '@/components/themed-text';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Modal, StyleSheet, TouchableOpacity, View } from 'react-native';

export default function ProfileDrawer() {
  const router = useRouter();
  const { user, shop, logout } = useAuth();
  const [showDrawer, setShowDrawer] = useState(false);

  const handleLogout = async () => {
    await logout();
    setShowDrawer(false);
    router.replace('/(auth)/login');
  };

  return (
    <>
      {/* Profile Button */}
      <TouchableOpacity
        style={styles.profileButton}
        onPress={() => setShowDrawer(true)}
      >
        <ThemedText style={styles.profileIcon}>👤</ThemedText>
      </TouchableOpacity>

      {/* Drawer Modal */}
      <Modal
        visible={showDrawer}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowDrawer(false)}
      >
        <View style={styles.drawerOverlay}>
          {/* Close on Tap Outside */}
          <TouchableOpacity
            style={styles.drawerBackground}
            onPress={() => setShowDrawer(false)}
          />

          {/* Drawer Content */}
          <View style={styles.drawerContent}>
            {/* Header */}
            <View style={styles.header}>
              <ThemedText style={styles.headerTitle}>Profile</ThemedText>
              <TouchableOpacity onPress={() => setShowDrawer(false)}>
                <ThemedText style={styles.closeButton}>✕</ThemedText>
              </TouchableOpacity>
            </View>

            {/* Profile Information */}
            <View style={styles.profileSection}>
              <View style={styles.profileAvatar}>
                <ThemedText style={styles.avatarText}>👤</ThemedText>
              </View>

              <View style={styles.profileInfo}>
                <ThemedText style={styles.profileName}>
                  {user?.email?.split('@')[0] || 'User'}
                </ThemedText>
                <ThemedText style={styles.profileEmail}>{user?.email}</ThemedText>
                <ThemedText style={styles.profilePhone}>{user?.phone || 'No phone'}</ThemedText>

                {/* User Type Badge */}
                <View style={styles.userTypeBadge}>
                  <ThemedText style={styles.userTypeText}>
                    {user?.userType === 'buyer' ? '🛍️ Buyer' : '🏪 Seller'}
                  </ThemedText>
                </View>
              </View>
            </View>

            {/* Shop Info (if seller) */}
            {shop && (
              <View style={styles.shopSection}>
                <ThemedText style={styles.sectionTitle}>Shop Information</ThemedText>
                <View style={styles.shopCard}>
                  <ThemedText style={styles.shopName}>{shop.name}</ThemedText>
                  <ThemedText style={styles.shopDetail}>📍 {shop.address}</ThemedText>
                  <ThemedText style={styles.shopDetail}>📞 {shop.contactNumber}</ThemedText>
                  {shop.rating !== null && shop.rating !== undefined && shop.rating > 0 && (
                    <ThemedText style={styles.shopDetail}>
                      ⭐ {shop.rating} ({shop.reviewCount} reviews)
                    </ThemedText>
                  )}
                </View>
              </View>
            )}

            {/* Account Summary */}
            <View style={styles.summarySection}>
              <ThemedText style={styles.sectionTitle}>Account</ThemedText>
              <View style={styles.summaryItem}>
                <ThemedText style={styles.summaryLabel}>User ID:</ThemedText>
                <ThemedText style={styles.summaryValue}>{user?.id?.substring(0, 8)}...</ThemedText>
              </View>
              <View style={styles.summaryItem}>
                <ThemedText style={styles.summaryLabel}>Member Since:</ThemedText>
                <ThemedText style={styles.summaryValue}>
                  {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}
                </ThemedText>
              </View>
            </View>

            {/* Action Buttons */}
            <View style={styles.actionsSection}>
              {/* <TouchableOpacity
                style={styles.editButton}
                onPress={() => {
                  setShowDrawer(false);
                  // TODO: Navigate to edit profile
                }}
              >
                <ThemedText style={styles.editButtonText}>✏️ Edit Profile</ThemedText>
              </TouchableOpacity> */}

              <TouchableOpacity
                style={styles.logoutButton}
                onPress={handleLogout}
              >
                <ThemedText style={styles.logoutButtonText}>🚪 Logout</ThemedText>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  profileButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(32, 138, 239, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  profileIcon: {
    fontSize: 20,
  },
  drawerOverlay: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  drawerBackground: {
    flex: 0.3,
  },
  drawerContent: {
    flex: 0.7,
    backgroundColor: '#fff',
    borderTopLeftRadius: 16,
    borderBottomLeftRadius: 16,
    paddingBottom: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0, 0, 0, 0.1)',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  closeButton: {
    fontSize: 24,
  },
  profileSection: {
    paddingHorizontal: 16,
    paddingVertical: 20,
    flexDirection: 'row',
    gap: 12,
  },
  profileAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(32, 138, 239, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 32,
  },
  profileInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  profileName: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  profileEmail: {
    fontSize: 12,
    opacity: 0.7,
    marginBottom: 2,
  },
  profilePhone: {
    fontSize: 12,
    opacity: 0.7,
    marginBottom: 8,
  },
  userTypeBadge: {
    backgroundColor: 'rgba(32, 138, 239, 0.15)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    alignSelf: 'flex-start',
  },
  userTypeText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#208AEF',
  },
  shopSection: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: 'rgba(0, 0, 0, 0.1)',
  },
  shopCard: {
    backgroundColor: 'rgba(32, 138, 239, 0.05)',
    borderRadius: 8,
    padding: 12,
    borderLeftWidth: 3,
    borderLeftColor: '#208AEF',
  },
  shopName: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  shopDetail: {
    fontSize: 12,
    opacity: 0.7,
    marginBottom: 2,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '600',
    opacity: 0.7,
    marginBottom: 8,
  },
  summarySection: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  summaryItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 6,
  },
  summaryLabel: {
    fontSize: 12,
    opacity: 0.7,
  },
  summaryValue: {
    fontSize: 12,
    fontWeight: '600',
  },
  actionsSection: {
    paddingHorizontal: 16,
    paddingTop: 16,
    gap: 8,
  },
  editButton: {
    backgroundColor: 'rgba(32, 138, 239, 0.1)',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 8,
  },
  editButtonText: {
    color: '#208AEF',
    fontWeight: '600',
    fontSize: 14,
  },
  logoutButton: {
    backgroundColor: 'rgba(244, 67, 54, 0.15)',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  logoutButtonText: {
    color: '#f44336',
    fontWeight: '600',
    fontSize: 14,
  },
});

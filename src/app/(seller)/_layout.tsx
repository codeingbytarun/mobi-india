import ProfileDrawer from '@/components/profile-drawer';
import { useAuth } from '@/context/AuthContext';
import { Redirect, Tabs } from 'expo-router';
import { Text, View } from 'react-native';

export default function SellerLayout() {
  const { isSignedIn, user, isLoading } = useAuth();

  // Redirect to login if not authenticated
  if (!isLoading && (!isSignedIn || user?.userType !== 'seller')) {
    return <Redirect href="/(auth)/login" />;
  }

  if (isLoading) {
    return null; // Or return a loading screen
  }

  return (
    <View style={{ flex: 1 }}>
      <Tabs
        screenOptions={{
          headerShown: true,
          headerTitle: 'MobiMarket Seller',
          headerTitleAlign: 'left',
          headerRight: () => <ProfileDrawer />,
          headerStyle: {
            backgroundColor: '#fff',
            borderBottomWidth: 1,
            borderBottomColor: 'rgba(0, 0, 0, 0.1)',
            elevation: 2,
          },
          headerTitleStyle: {
            fontSize: 18,
            fontWeight: 'bold',
            color: '#208AEF',
          },
          tabBarActiveTintColor: '#208AEF',
          tabBarInactiveTintColor: '#999',
          tabBarStyle: {
            borderTopWidth: 1,
            borderTopColor: 'rgba(0, 0, 0, 0.1)',
            paddingBottom: 6,
          },
        }}
        initialRouteName="index"
      >
      <Tabs.Screen
        name="index"
        options={{
          headerTitle: 'MobiMarket Seller',
          tabBarLabel: 'Home',
          tabBarIcon: ({ color }) => <Text style={{ fontSize: 20, color }}>📊</Text>,
        }}
      />
      <Tabs.Screen
        name="inventory"
        options={{
          headerTitle: 'MobiMarket Seller',
          tabBarLabel: 'Inventory',
          tabBarIcon: ({ color }) => <Text style={{ fontSize: 20, color }}>📦</Text>,
        }}
      />
      <Tabs.Screen
        name="contacts"
        options={{
          headerTitle: 'MobiMarket Seller',
          tabBarLabel: 'Requests',
          tabBarIcon: ({ color }) => <Text style={{ fontSize: 20, color }}>💬</Text>,
        }}
      />
    </Tabs>
    </View>
  );
}

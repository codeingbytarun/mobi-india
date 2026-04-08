import ProfileDrawer from '@/components/profile-drawer';
import { useAuth } from '@/context/AuthContext';
import { Redirect, Tabs } from 'expo-router';
import { Text, View } from 'react-native';

export default function BuyerLayout() {
  const { isSignedIn, user, isLoading } = useAuth();

  // Redirect to login if not authenticated
  if (!isLoading && (!isSignedIn || user?.userType !== 'buyer')) {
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
          headerTitle: 'MobiMarket',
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
          headerTitle: 'MobiMarket',
          tabBarLabel: 'Browse',
          tabBarIcon: ({ color }) => <Text style={{ fontSize: 20, color }}>🔍</Text>,
        }}
      />
      <Tabs.Screen
        name="shops"
        options={{
          headerTitle: 'MobiMarket',
          tabBarLabel: 'Shops',
          tabBarIcon: ({ color }) => <Text style={{ fontSize: 20, color }}>🏪</Text>,
        }}
      />
      <Tabs.Screen
        name="shop-map"
        options={{
          headerTitle: 'MobiMarket',
          tabBarLabel: 'Map',
          tabBarIcon: ({ color }) => <Text style={{ fontSize: 20, color }}>🗺️</Text>,
        }}
      />
      <Tabs.Screen
        name="wishlist"
        options={{
          headerTitle: 'MobiMarket',
          tabBarLabel: 'Saved',
          tabBarIcon: ({ color }) => <Text style={{ fontSize: 20, color }}>❤️</Text>,
        }}
      />
    </Tabs>
    </View>
  );
}

import { useAuth } from '@/context/AuthContext';
import { Redirect, Stack } from 'expo-router';

export default function AuthLayout() {
  const { isSignedIn, user, isLoading } = useAuth();

  // If user is already signed in, redirect them to appropriate dashboard
  if (!isLoading && isSignedIn) {
    if (user?.userType === 'seller') {
      return <Redirect href="/(seller)" />;
    }
    return <Redirect href="/(buyer)" />;
  }

  return (
    <Stack screenOptions={{ headerShown: false }} initialRouteName="login">
      <Stack.Screen name="login" options={{ headerShown: false }} />
      <Stack.Screen name="register" options={{ headerShown: false }} />
    </Stack>
  );
}

import { DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
export default function RootLayout() {
    return (<ThemeProvider value={DefaultTheme}>
      <Stack screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
        <Stack.Screen name="index"/>
        <Stack.Screen name="welcome"/>
        <Stack.Screen name="login"/>
        <Stack.Screen name="register"/>
        <Stack.Screen name="verify-email"/>
        <Stack.Screen name="enable-notifications"/>
        <Stack.Screen name="(tabs)"/>
        <Stack.Screen name="notification"/>
        <Stack.Screen name="black-friday"/>
        <Stack.Screen name="wallet"/>
        <Stack.Screen name="gift-card"/>
        <Stack.Screen name="go-points"/>
        <Stack.Screen name="account-information"/>
        <Stack.Screen name="language"/>
        <Stack.Screen name="currency"/>
        <Stack.Screen name="contact-us"/>
        <Stack.Screen name="return-policy"/>
        <Stack.Screen name="rate-app"/>
        <Stack.Screen name="plan-market"/>
        <Stack.Screen name="checkout"/>
        <Stack.Screen name="cart"/>
        <Stack.Screen name="payment-success"/>
        <Stack.Screen name="orders"/>
        <Stack.Screen name="order-details"/>
        <Stack.Screen name="receipt"/>
        <Stack.Screen name="esims"/>
        <Stack.Screen name="esim-details"/>
        <Stack.Screen name="esim-additional"/>
        <Stack.Screen name="esim-instructions"/>
      </Stack>
      <StatusBar style="auto"/>
    </ThemeProvider>);
}

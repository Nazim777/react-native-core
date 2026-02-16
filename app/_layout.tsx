import { AuthProvider } from "@/context/auth.context";
import { CartProvider } from "@/context/Cart.context";
import { FavoritesProvider } from "@/context/Favorites.context";
import { Stack } from "expo-router";
import { View, Text } from "react-native";
import Toast from "react-native-toast-message";

export default function RootLayout() {
  return (
    <AuthProvider>
      <CartProvider>
        <FavoritesProvider>
        <Stack screenOptions={{ headerShown: false }} />
        <Toast
          config={{
            success: ({ text1, text2 }) => (
              <View
                style={{
                  height: 60,
                  backgroundColor: "#4caf50",
                  paddingHorizontal: 15,
                  justifyContent: "center",
                  borderRadius: 8,
                }}
              >
                <Text style={{ color: "#fff", fontWeight: "bold" }}>
                  {text1}
                </Text>
                <Text style={{ color: "#fff" }}>{text2}</Text>
              </View>
            ),
          }}
        />
        </FavoritesProvider>
      </CartProvider>
    </AuthProvider>
  );
}

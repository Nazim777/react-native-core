import { Redirect, Tabs } from "expo-router";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useAuth } from "@/context/auth.context";
import { ActivityIndicator } from "react-native";

type IconName = React.ComponentProps<typeof Ionicons>["name"];
export default function RootLayout() {
  const { user, loading } = useAuth();
  if (loading) return <ActivityIndicator size="large" />;

  if (!user) {
    return <Redirect href="/login" />;
  }
  return (
    <Tabs
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size }) => {
          let iconName: IconName;

          if (route.name === "index") {
            iconName = "home";
          } else if (route.name === "profile") {
            iconName = "person";
          } else if (route.name === "cart") {
            iconName = "cart";
          } else if (route.name === "favorites") {
            iconName = "heart";
          } else {
            iconName = "alert";
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tabs.Screen name="index" options={{ title: "Home" }} />
      <Tabs.Screen name="cart" options={{ title: "Cart" }} />
      <Tabs.Screen name="favorites" options={{ title: "Favorites" }} />
      <Tabs.Screen name="profile" options={{ title: "Profile" }} />
    </Tabs>
  );
}

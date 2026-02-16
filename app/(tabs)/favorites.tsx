import { useFavorites } from "@/context/Favorites.context";
import {
  FlatList,
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
} from "react-native";
export default function Favorites() {
  // Replace with your favorites context or state
  const { favorites, removeFromFavorites } = useFavorites();

  if (favorites.length === 0)
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyText}>No favorites yet!</Text>
      </View>
    );

  return (
    <FlatList
      data={favorites}
      keyExtractor={(item) => item.id.toString()}
      contentContainerStyle={{ padding: 10, paddingBottom: 100 }}
      renderItem={({ item }) => (
        <View style={styles.card}>
          <Image source={{ uri: item.thumbnail }} style={styles.image} />
          <View style={styles.info}>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.price}>${item.price.toFixed(2)}</Text>
          </View>
          <TouchableOpacity onPress={() => removeFromFavorites(item.id)}>
            <Text style={styles.remove}>Remove</Text>
          </TouchableOpacity>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  empty: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyText: {
    fontSize: 18,
    color: "#555",
  },

  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    padding: 10,
    marginBottom: 10,
    borderRadius: 10,
    alignItems: "center",
    elevation: 2,
  },

  image: {
    width: 80,
    height: 80,
    borderRadius: 10,
  },

  info: {
    flex: 1,
    marginLeft: 10,
  },

  title: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 5,
  },

  price: {
    color: "green",
    fontWeight: "bold",
    fontSize: 14,
  },

  remove: {
    color: "red",
    fontWeight: "bold",
  },
});

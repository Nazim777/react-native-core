import { Product } from "@/types/product.type";
import { TouchableOpacity, Image, StyleSheet, View, Text } from "react-native";

type Props = {
  product: Product;
  onPress: () => void;
};

export default function ProductCard({ product, onPress }: Props) {
  const discountPrice =
    product.price - (product.price * product.discountPercentage) / 100;

  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Image source={{ uri: product.thumbnail }} style={styles.image} />

      <View style={styles.info}>
        <Text style={styles.title}>{product.title}</Text>

        <Text style={styles.brand}>{product.brand}</Text>

        <View style={styles.priceRow}>
          <Text style={styles.price}>{discountPrice.toFixed(2)}</Text>

          <Text style={styles.oldPrice}>${product.price}</Text>
        </View>

        <Text style={styles.rating}>⭐ {product.rating}</Text>

        <Text style={styles.stock}>
          {product.stock > 0 ? "In Stock" : "Out of Stock"}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    marginBottom: 16,
    overflow: "hidden",
    elevation: 4,
  },

  image: {
    width: "100%",
    height: 180,
  },

  info: {
    padding: 12,
  },

  title: {
    fontSize: 16,
    fontWeight: "bold",
  },

  brand: {
    color: "gray",
    marginTop: 4,
  },

  priceRow: {
    flexDirection: "row",
    gap: 10,
    marginTop: 6,
  },

  price: {
    fontSize: 18,
    fontWeight: "bold",
    color: "green",
  },

  oldPrice: {
    textDecorationLine: "line-through",
    color: "gray",
  },

  rating: {
    marginTop: 4,
  },

  stock: {
    marginTop: 4,
    color: "blue",
  },
});

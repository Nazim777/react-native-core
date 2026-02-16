import Toast from "react-native-toast-message";
import { useCart } from "@/context/Cart.context";
import { fetchProduct } from "@/services/api";
import { Product } from "@/types/product.type";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import {
  View,
  Text,
  ActivityIndicator,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import { useFavorites } from "@/context/Favorites.context";

const { width } = Dimensions.get("window");

export default function Detail() {
  const { addToCart } = useCart();
  const { addToFavorites, removeFromFavorites, isFavorite } = useFavorites();
  const { id } = useLocalSearchParams();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    fetchProduct(String(id)).then((data) => {
      setProduct(data);
      setLoading(false);
    });
  }, []);

  if (loading)
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );

  if (!product) return null;

  return (
    <View style={{ flex: 1 }}>
      <ScrollView>
        {/* IMAGE CAROUSEL */}

        <ScrollView
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
        >
          {product.images.map((img: string, index: number) => (
            <Image key={index} source={{ uri: img }} style={styles.image} />
          ))}
        </ScrollView>

        {/* FAVORITE BUTTON */}

        <TouchableOpacity
          style={styles.fav}
          onPress={() => {
            isFavorite(product.id)
              ? removeFromFavorites(product.id)
              : addToFavorites(product);
          }}
        >
          <Text style={{ fontSize: 24 }}>
            {isFavorite(product.id) ? "❤️" : "🤍"}
          </Text>
        </TouchableOpacity>

        {/* INFO */}

        <View style={styles.info}>
          <Text style={styles.title}>{product.title}</Text>

          {/* PRICE */}

          <View style={styles.row}>
            <Text style={styles.price}>${product.price}</Text>

            <Text style={styles.discount}>-{product.discountPercentage}%</Text>
          </View>

          {/* RATING */}

          <Text style={styles.rating}>⭐ {product.rating} / 5</Text>

          {/* STOCK */}

          <Text
            style={{
              color: product.stock > 0 ? "green" : "red",
              marginTop: 5,
            }}
          >
            {product.stock > 0 ? "In Stock" : "Out of Stock"}
          </Text>

          {/* DESCRIPTION */}

          <Text style={styles.desc}>{product.description}</Text>
        </View>
      </ScrollView>

      {/* FOOTER BUTTON */}

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.cart}
          onPress={() => {
            addToCart(product);

            Toast.show({
              type: "success",
              text1: "Added to Cart",
              text2: `${product.title} has been added`,
              position: "top",
              visibilityTime: 2000,
            });
          }}
        >
          <Text style={styles.btnText}>Add to Cart</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.buy}>
          <Text style={styles.btnText}>Buy Now</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: "center",
  },

  image: {
    width: width,
    height: 320,
  },

  fav: {
    position: "absolute",
    right: 20,
    top: 40,
    backgroundColor: "white",
    padding: 10,
    borderRadius: 50,
  },

  info: {
    padding: 20,
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginTop: 10,
  },

  price: {
    fontSize: 26,
    fontWeight: "bold",
    color: "green",
  },

  discount: {
    color: "red",
    fontSize: 18,
  },

  rating: {
    marginTop: 10,
    fontSize: 18,
  },

  desc: {
    marginTop: 15,
    fontSize: 16,
    lineHeight: 24,
    color: "#555",
  },

  footer: {
    flexDirection: "row",
  },

  cart: {
    flex: 1,
    backgroundColor: "#ff9800",
    padding: 20,
    alignItems: "center",
  },

  buy: {
    flex: 1,
    backgroundColor: "#4caf50",
    padding: 20,
    alignItems: "center",
  },

  btnText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
});

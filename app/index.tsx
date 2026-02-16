import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ImageBackground,
  StatusBar,
} from "react-native";

import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";

export default function Landing() {

  return (

    <ImageBackground
      source={{
        uri: "https://images.unsplash.com/photo-1607083206968-13611e3d76db",
      }}
      style={styles.background}
    >

      <StatusBar barStyle="light-content" />

      {/* Gradient Overlay */}

      <LinearGradient
        colors={[
          "rgba(0,0,0,0.2)",
          "rgba(0,0,0,0.7)",
          "rgba(0,0,0,0.95)",
        ]}
        style={styles.overlay}
      >

        {/* Logo */}

        <View style={styles.top}>

          <Text style={styles.logo}>
            ShopEase
          </Text>

          <Text style={styles.subtitle}>
            Discover Premium Products
          </Text>

        </View>


        {/* Bottom Section */}

        <View style={styles.bottom}>


          <Text style={styles.welcome}>
            Welcome
          </Text>

          <Text style={styles.description}>
            Login or create an account to continue shopping
          </Text>


          {/* Login Button */}

          <TouchableOpacity
            style={styles.loginBtn}
            onPress={() => router.push("/login")}
          >

            <Text style={styles.loginText}>
              Login
            </Text>

          </TouchableOpacity>


          {/* Register Button */}

          <TouchableOpacity
            style={styles.registerBtn}
            onPress={() => router.push("/register")}
          >

            <Text style={styles.registerText}>
              Create Account
            </Text>

          </TouchableOpacity>


        </View>


      </LinearGradient>

    </ImageBackground>

  );

}

const styles = StyleSheet.create({

  background: {
    flex: 1,
  },

  overlay: {
    flex: 1,
    justifyContent: "space-between",
    padding: 30,
  },

  top: {
    marginTop: 120,
  },

  logo: {
    color: "white",
    fontSize: 46,
    fontWeight: "bold",
    letterSpacing: 1,
  },

  subtitle: {
    color: "#ccc",
    fontSize: 18,
    marginTop: 10,
  },

  bottom: {
    marginBottom: 40,
  },

  welcome: {
    color: "white",
    fontSize: 32,
    fontWeight: "bold",
  },

  description: {
    color: "#bbb",
    fontSize: 16,
    marginTop: 10,
    marginBottom: 30,
  },


  loginBtn: {
    backgroundColor: "#ffffff",
    padding: 18,
    borderRadius: 14,
    alignItems: "center",
    marginBottom: 15,

    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 5,
  },

  loginText: {
    fontSize: 18,
    fontWeight: "bold",
  },


  registerBtn: {
    borderWidth: 2,
    borderColor: "#fff",
    padding: 18,
    borderRadius: 14,
    alignItems: "center",
  },

  registerText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },

});

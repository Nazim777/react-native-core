import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ImageBackground,
  StatusBar,
} from "react-native";

import { LinearGradient } from "expo-linear-gradient";
import { useAuth } from "@/context/auth.context";
import { useRouter } from "expo-router";
import { useState } from "react";
import Toast from "react-native-toast-message";

export default function Register() {
  const { register } = useAuth();
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = () => {
    if (!username || !password) {
      Toast.show({
        type: "info",
        text1: "Please enter username and password",
        position: "top",
        visibilityTime: 2000,
      });
      return;
    }
    register(username, password);
    router.replace("/(tabs)"); // redirect to home after successful register
  };

  return (
    <ImageBackground
      source={{
        uri: "https://images.unsplash.com/photo-1607083206968-13611e3d76db",
      }}
      style={styles.bg}
    >
      <StatusBar barStyle="light-content" />

      <LinearGradient
        colors={["rgba(0,0,0,0.3)", "rgba(0,0,0,0.9)"]}
        style={styles.overlay}
      >
        {/* Logo */}

        <Text style={styles.logo}>ShopEase</Text>

        {/* Card */}

        <View style={styles.card}>
          <Text style={styles.title}>Create Account</Text>

          {/* Username */}

          <TextInput
            placeholder="Username"
            placeholderTextColor="#999"
            style={styles.input}
            value={username}
            onChangeText={setUsername}
          />

          {/* Password */}

          <TextInput
            placeholder="Password"
            placeholderTextColor="#999"
            style={styles.input}
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />

          {/* Register Button */}

          <TouchableOpacity style={styles.button} onPress={handleRegister}>
            <Text style={styles.buttonText}>Register</Text>
          </TouchableOpacity>

          {/* Login Link */}

          <TouchableOpacity onPress={() => router.push("/login")}>
            <Text style={styles.link}>Already have account? Login</Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: {
    flex: 1,
  },

  overlay: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
  },

  logo: {
    color: "white",
    fontSize: 40,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 40,
  },

  card: {
    backgroundColor: "white",
    padding: 25,
    borderRadius: 16,

    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 10,
  },

  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 20,
  },

  input: {
    borderWidth: 1,
    borderColor: "#eee",
    padding: 15,
    marginBottom: 15,
    borderRadius: 10,
    fontSize: 16,
  },

  button: {
    backgroundColor: "#000",
    padding: 16,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
  },

  buttonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },

  link: {
    textAlign: "center",
    marginTop: 20,
    color: "#555",
  },
});

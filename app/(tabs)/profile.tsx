import { useAuth } from "@/context/auth.context";
import { useLocalSearchParams } from "expo-router";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
} from "react-native";

export default function Profile() {

  const { name } = useLocalSearchParams();

  const { logout, user } = useAuth();

  const username = name || user?.username || "User";

  return (

    <ScrollView style={styles.container}>


      {/* HEADER */}

      <View style={styles.header}>

        <Image
          source={{
            uri: "https://i.pravatar.cc/300",
          }}
          style={styles.avatar}
        />

        <Text style={styles.name}>
          {username}
        </Text>

        <Text style={styles.email}>
          {username}@gmail.com
        </Text>

      </View>



      {/* MENU SECTION */}

      <View style={styles.card}>

        <MenuItem title="My Orders" />

        <MenuItem title="Wishlist" />

        <MenuItem title="Shipping Address" />

        <MenuItem title="Payment Methods" />

        <MenuItem title="Settings" />

      </View>



      {/* LOGOUT */}

      <TouchableOpacity
        style={styles.logoutBtn}
        onPress={logout}
      >

        <Text style={styles.logoutText}>
          Logout
        </Text>

      </TouchableOpacity>



    </ScrollView>

  );

}



function MenuItem({ title }: { title: string }) {

  return (

    <TouchableOpacity style={styles.menuItem}>

      <Text style={styles.menuText}>
        {title}
      </Text>

    </TouchableOpacity>

  );

}



const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },

  header: {
    backgroundColor: "#000",
    padding: 30,
    alignItems: "center",
  },

  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 10,
  },

  name: {
    color: "white",
    fontSize: 22,
    fontWeight: "bold",
  },

  email: {
    color: "#ccc",
  },

  card: {
    backgroundColor: "white",
    margin: 15,
    borderRadius: 12,
  },

  menuItem: {
    padding: 18,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },

  menuText: {
    fontSize: 16,
  },

  logoutBtn: {
    backgroundColor: "#ff3b30",
    margin: 15,
    padding: 18,
    borderRadius: 12,
    alignItems: "center",
  },

  logoutText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },

});


import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";
import * as SecureStore from "expo-secure-store";
import Toast from "react-native-toast-message";
type User = {
  username: string;
  password: string;
};

type AuthType = {
  user: User | null;
  login: (username: string, password: string) => void;
  register: (username: string, password: string) => void;
  logout: () => void;
  loading: boolean;
};

const AuthContext = createContext<AuthType | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    (async () => {
      const json = await SecureStore.getItemAsync("user");
      if (json) setUser(JSON.parse(json));
      setLoading(false);
    })();
  }, []);

  const persistUser = async (user: User) => {
    setUser(user);
    await SecureStore.setItemAsync("user", JSON.stringify(user));
  };

  const login = (username: string, password: string) => {
    (async () => {
      const stored = await SecureStore.getItemAsync("user");
      if (!stored) {
        Toast.show({
          type: "info",
          text1: "No user found. Please register first.",
          position: "top",
          visibilityTime: 2000,
        });
        return;
      }
      const storedUser: User = JSON.parse(stored);
      if (
        storedUser.username === username &&
        storedUser.password === password
      ) {
        setUser(storedUser);
      } else {
        alert("Invalid credentials");
      }
    })();
  };

  const register = (username: string, password: string) => {
    const newUser: User = { username, password };
    persistUser(newUser);
  };

  const logout = async () => {
    setUser(null);
    await SecureStore.deleteItemAsync("user");
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be inside AuthProvider");
  }

  return context;
};

import ProductCard from "@/components/ProductCard";
import { fetchProducts } from "@/services/api";
import { Product } from "@/types/product.type";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  View,
  FlatList,
  ActivityIndicator,
  Text
} from "react-native";

export default function Index() {
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);
  const [skip, setSkip] = useState(0);
  const [loading, setLoading] = useState(false);
  const limit = 10;
  const [allLoaded,setAllLoaded] = useState(false)

  const loadProducts = async () => {
    if (loading || allLoaded) return;

    setLoading(true);

    const res = await fetchProducts(skip, limit);
    if(res.products.length === 0){
      setAllLoaded(true)
    }else{
    setProducts((prev) => [...prev, ...(res.products || [])]);
    setSkip((prev) => prev + limit);
    }
 setLoading(false);

  };

  useEffect(() => {
    loadProducts();
  }, []);
  return (
    <View
      style={{
        flex: 1,
        padding: 10,
      }}
    >
      <FlatList
        data={products}
        keyExtractor={(item,index) => `${item.id}-${index}`}
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            onPress={() => {
              router.push({
                pathname: "/product/[id]",
                params: {
                  id: item.id.toString(),
                },
              });
            }}
          />
        )}
        onEndReached={loadProducts}
        onEndReachedThreshold={0.5}
        ListFooterComponent={()=>{
          if(loading){
            return <ActivityIndicator style={{marginVertical:20}}/>
          }

          if(allLoaded){
            return (
              <Text style={{textAlign:'center',padding:20}}>
                No more products available
              </Text>
            )
          }
        }}
      />
    </View>
  );
}

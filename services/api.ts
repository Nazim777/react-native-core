import { Product } from "@/types/product.type";

export const API = process.env.EXPO_PUBLIC_API_URL;

export type ProductResponse = {
  products:Product[];
  total:number;
  skip:number;
  limit:number;
}

export const fetchProducts = async (skip=0,limit=10):Promise<ProductResponse> =>  {
  const res = await fetch(`${API}/products?limit=${limit}&skip=${skip}`);
  return res.json();
};

export const fetchProduct = async (id: string) => {
  const res = await fetch(`${API}/products/${id}`);
  return res.json();
};

export const loginUser = async () => {
  const res = await fetch(`${API}/auth/login`, {
    method: "POST",
    headers: {
      "content-Type": "application/json",
    },
    body: JSON.stringify({
      username: "username",
      password: "password",
    }),
  });

  return res.json();
};

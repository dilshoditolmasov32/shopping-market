import { useState } from "react";

export default function useBasket() {
  const [basket, setBasket] = useState([
    {
      id: 1,
      amount: 1,
      product: {
        name: "Smistetti SL77-001F qora / xrom sotib oling",
        price: 3458000,
        discount: 36,
        image:
          "https://images.unsplash.com/photo-1598300051641-2d1b2a2a3f2c?auto=format&fit=crop&w=300&q=60",
        code: 5389,
      },
    },
    {
      id: 2,
      amount: 1,
      product: {
        name: "Smistetti SL77-001F oq / xrom sotib oling",
        price: 3458000,
        discount: 36,
        image:
          "https://images.unsplash.com/photo-1582582494706-9b3f5f5f8a1a?auto=format&fit=crop&w=300&q=60",
        code: 5390,
      },
    },
  ]);

  const fetchBasket = async () => {
    // Agar haqiqiy API bo'lsa, shu yerga axios so'rovi yozing va setBasket(response.data)
    // misol:
    // const res = await axios.get(`${API_BASE_URL}/basket/`, { headers: ... })
    // setBasket(res.data)
    return basket;
  };

  return {
    basket,
    fetchBasket,
  };
}
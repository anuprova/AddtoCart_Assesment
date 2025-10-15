import { useEffect, useReducer } from "react";
import CartContext from "./CartContext";

import { toast } from "sonner";
import Api from "../../api/api";

const initialState = {
  cart: [],
  loading: false,
};

const reducer = (state, action) => {
  switch (action.type) {
    case "SET_CART":
      return { ...state, cart: action.payload, loading: false };

    case "ADD_TO_CART":
      return {
        ...state,
        cart: [...state.cart, action.payload],
        loading: false,
      };

    case "INCREMENT":
      return {
        ...state,
        cart: state.cart.map((it) =>
          it.id === action.id
            ? { ...it, quantity: (it.quantity ?? 1) + 1 }
            : it
        ),
      };

    case "DECREMENT":
      return {
        ...state,
        cart: state.cart
          .map((it) =>
            it.id === action.id
              ? { ...it, quantity: Math.max(0, (it.quantity ?? 1) - 1) }
              : it
          )
          .filter((it) => (it.quantity ?? 1) > 0),
      };

    case "REMOVE_CART":
      return {
        ...state,
        cart: state.cart.filter((it) => it.id !== action.payload),
      };

    default:
      return state;
  }
};

const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    const fetchData = async () => {
      const res = await Api.get(`/cart`);
      console.log("carts: ", res?.data);
      dispatch({ type: "SET_CART", payload: res?.data });
    };
    fetchData();
  }, []);

  const addtoCart = async (product) => {
    const res = await Api.post(`/cart`, product);
    toast.success("Product Added Into Cart");
    dispatch({ type: "ADD_TO_CART", payload: res.data });
  };

  const removeCart = async (productId) => {
    await Api.delete(`/cart/${productId}`);
    dispatch({ type: "REMOVE_CART", payload: productId });
  };

  const increment = (id) => dispatch({ type: "INCREMENT", id });
  const decrement = (id) => dispatch({ type: "DECREMENT", id });

  return (
    <CartContext.Provider
      value={{ cart: state.cart, addtoCart, removeCart, increment, decrement }}
    >
      {children}
    </CartContext.Provider>
  );
};

export default CartProvider;
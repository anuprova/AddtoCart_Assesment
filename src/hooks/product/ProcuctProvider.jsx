import React, { useReducer } from "react";

import Api from "../../api/api";
import ProductContext from "./ProductContext";

const initialState = {
  products: [],
  error: null,
  loading: false,
};

function reducer(state, action) {
  switch (action.type) {
    case "FETCH_PRODUCT_START":
      return { ...state, loading: true, error: null };

    case "FETCH_PRODUCT_SUCCESS":
      return { ...state, loading: false, products: action.payload };

    case "FETCH_PRODUCT_ERROR":
      return { ...state, loading: false, products: action.payload };

    default:
      break;
  }
}

const ProcuctProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  const getProducts = async () => {
    dispatch({ type: "FETCH_PRODUCT_START" });
    try {
      const response = await Api.get("/product");
      //   console.log( "res", response);
      dispatch({ type: "FETCH_PRODUCT_SUCCESS", payload: response.data });
    } catch (error) {
      // console.log(error);
      dispatch({ type: "FETCH_PRODUCT_ERROR", payload: error });
    }
  };

  return (
    <>
      <ProductContext.Provider value={{...state,getProducts}}>{children}</ProductContext.Provider>
    </>
  );
};

export default ProcuctProvider;

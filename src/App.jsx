// import './App.css'

import { RouterProvider } from "react-router-dom";
import ProcuctProvider from "./hooks/product/ProcuctProvider";
import Routes from "./routes/Routing";
import { Toaster } from "sonner";
import CartProvider from "./hooks/cart/CartProvider";

function App() {
  return (
    <>
      <ProcuctProvider>
        <CartProvider>
          <Toaster position="top-right" />
          <RouterProvider router={Routes} />
        </CartProvider>
      </ProcuctProvider>
    </>
  );
}

export default App;

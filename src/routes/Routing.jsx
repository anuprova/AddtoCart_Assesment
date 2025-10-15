import { createBrowserRouter } from "react-router-dom";
// import Productlist from "../pages/Productlist";
import { lazy, Suspense } from "react";
import DynamicLoading from "../components/DynamicLoading";
import Dashboard from "../layout/Dashboard";
// import Cartlist from "../pages/Cartlist";

const Productlist = lazy(()=> import ("../pages/Productlist"));
const Cartlist = lazy(()=> import ("../pages/Cartlist"))

const Routes = createBrowserRouter([
  {
    path: "",
    element: (
      <Suspense fallback={<DynamicLoading />}>
        <Dashboard />
      </Suspense>
    ),

    children: [
      {
        index: true,
        path: "product",
        element: <Productlist />,
      },

      {
        path: "cart",
        element:<Cartlist/>
      }
    ],
  },
]);

export default Routes;

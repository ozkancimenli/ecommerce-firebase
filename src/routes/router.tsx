import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Products from "../pages/Products";
import ProductEdit from "../pages/ProductEdit";
import Profile from "../pages/Profile";
import Cart from "../pages/Cart";
import Orders from "../pages/Orders";
import OrderDetail from "../pages/OrderDetail";
import ProtectedRoute from "./ProtectedRoute";
import Shop from "../pages/Shop";
import SeedProducts from "../pages/SeedProducts"; 

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: "login", element: <Login /> },
      { path: "register", element: <Register /> },
      {
        element: <ProtectedRoute />,
        children: [
          { path: "profile", element: <Profile /> },
          { path: "products", element: <Products /> },
          { path: "products/:id", element: <ProductEdit /> },
          { path: "shop", element: <Shop /> },
          { path: "cart", element: <Cart /> },
          { path: "orders", element: <Orders /> },
          { path: "orders/:id", element: <OrderDetail /> },
          { path: "seed", element: <SeedProducts /> }, 
        ],
      },
    ],
  },
]);

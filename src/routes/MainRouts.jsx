import React, { lazy } from "react";
import { Route, Routes } from "react-router-dom";
import { useSelector } from "react-redux";
const Order = lazy(() => import("../pages/user/Order"));
const Home = lazy(() => import("../pages/Home"));
const Products = lazy(() => import("../pages/Products"));
const Login = lazy(() => import("../pages/Login"));
const Register = lazy(() => import("../pages/Register"));
const CreateProduct = lazy(() => import("../pages/admin/CreateProduct"));
const ProductDetails = lazy(() => import("../pages/admin/ProductDetails"));
const Profile = lazy(() => import("../pages/profile"));
const PageNotFound = lazy(() => import("../pages/pageNotFound"));
const AuthWrapper = lazy(() => import("./AuthWrapper"));
const Cart = lazy(() => import("../pages/user/Cart"));
const BuyNow = lazy(() => import("../pages/user/BuyNow"));

const MainRouts = () => {
  const user = useSelector((state) => state.userReducer.users);
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/products" element={<Products />} />
      <Route path="/login" element={user ? <Home /> : <Login />} />
      <Route path="/register" element={<Register />} />

      <Route
        path="/admin/create-product"
        element={
          <AuthWrapper>
            <CreateProduct />
          </AuthWrapper>
        }
      />
      <Route
        path="/admin/update-product/:id"
        element={
          <AuthWrapper>
            <ProductDetails />
          </AuthWrapper>
        }
      />
      <Route
        path="/profile"
        element={
          <AuthWrapper>
            <Profile />
          </AuthWrapper>
        }
      />
      <Route
        path="/cart"
        element={
          <AuthWrapper>
            <Cart />
          </AuthWrapper>
        }
      />
      <Route
        path="/buynow"
        element={
          <AuthWrapper>
            <BuyNow />
          </AuthWrapper>
        }
      />
      <Route
        path="/order"
        element={
          <AuthWrapper>
            <Order />
          </AuthWrapper>
        }
      />

      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
};

export default MainRouts;

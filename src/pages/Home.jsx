import React, { useEffect } from "react";
import { useSelector } from "react-redux";
import ProductCard from "../components/ProductCard";
import useInfiniteProduct from "../utils/useInfiniteProduct";

const Home = () => {
  const { products } = useInfiniteProduct();
  console.log("products: ", products);
  
  // const { products } = useSelector((state) => state.productReducer);
  // console.log(products);
  

  return (
    <div className="w-full h-auto bg-[#0f0f0f] text-white flex flex-col">
      <header className="bg-[#1f1f1f] p-6 shadow-lg sticky top-0 z-50">
        <h1 className="text-3xl font-bold text-center text-white">
          🛍️ Simple Skincare Store
        </h1>
        <p className="text-center text-gray-400 mt-2">
          Clean • Gentle • Effective
        </p>
      </header>

      <div className="flex-1 overflow-y-auto p-4">
        {products?.length > 0 ? (
          <div className="grid grid-cols-1  lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
        ) : products?.length === 0 ? (
          <p className="text-center py-20 text-gray-400">No products found.</p>
        ) : (
          <p className="text-center py-20 text-gray-400">Loading...</p>
        )}
      </div>
      <footer className="bg-[#1f1f1f] text-center text-gray-500 py-4 text-sm">
        © 2025 Care Your Skin. All rights reserved.
      </footer>
    </div>
  );
};

export default Home;

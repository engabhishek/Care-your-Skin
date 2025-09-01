import React, { lazy, Suspense, useEffect, useState } from "react";
const ProductCard = lazy(() => import("../components/ProductCard"));

import InfiniteScroll from "react-infinite-scroll-component";
import { useDispatch, useSelector } from "react-redux";
import useInfiniteProduct from "../utils/useInfiniteProduct";

const Products = () => {
  const {products, hasMore, fetchProduct} = useInfiniteProduct()
  return (
    <div className="min-h-screen flex flex-col bg-[#0f0f0f] text-white overflow-hidden">
      <div className="sticky top-0 bg-[#1f1f1f] p-6 shadow-md z-10">
        <h1 className="text-3xl font-bold text-center">🛍️ All Products</h1>
      </div>
      <div className="flex-1 overflow-y-auto p-4 hide-scrollbar">
        <InfiniteScroll
          dataLength={products.length}
          next={fetchProduct}
          hasMore={hasMore}
          loader={<h4>Loading...</h4>}
          endMessage={
            <p style={{ textAlign: "center" }}>
              <b>Yay! You have seen it all</b>
            </p>
          }
        >
          <Suspense
            fallback={
              <p className="text-center py-20 text-gray-400">Loading.......</p>
            }
          >
            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <ProductCard key={product.id} {...product} />
              ))}
            </section>
          </Suspense>
        </InfiniteScroll>
      </div>

      <footer className="bg-[#1f1f1f] text-center text-gray-400 py-4 text-sm">
        © 2025 Care Your Skin. All rights reserved.
      </footer>
    </div>
  );
};

export default Products;

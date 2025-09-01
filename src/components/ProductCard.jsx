import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, Navigate } from "react-router-dom";
import { asyncUpdateUser } from "../Store/actions/UserAction";
import { toast } from "react-toastify";

const ProductCard = (product) => {
  const users = useSelector((state) => state.userReducer.users);
  const Products = useSelector((state) => state.productReducer.Products);
  const dispatch = useDispatch();

  const AddTocartHandeler = (product) => {
    const copyUser = { ...users, cart: [...(users?.cart || [])] };
    let cartItemIndex = copyUser.cart.findIndex(
      (c) => c?.product.id === product.id
    );

    if (cartItemIndex === -1) {
      copyUser.cart.push({
        product,
        quantity: 1,
        TotalAmount: product.price,
      });
    } else {
      const updatedQuantity = copyUser.cart[cartItemIndex].quantity + 1;
      copyUser.cart[cartItemIndex] = {
        ...copyUser.cart[cartItemIndex],
        quantity: updatedQuantity,
        TotalAmount: product.price * updatedQuantity,
      };
    }
    dispatch(asyncUpdateUser(copyUser.id, copyUser));
    toast.success("Item added succesfully in cart....");
  };

  return (
    <div className=" border m-10">
      <div className="flex flex-col justify-center items-center">
        <h1 className="pb-10 pt-4 px-8 text-xl text-gray-400">
          {product.title}
        </h1>
        <img className="w-[20vh] rounded-full" src={product.image} alt="" />
      </div>
      <div className="w-full flex justify-between p-8 ">
        <p className="text-red-500">Price: {product.price}</p>
        <p>
          Category: <span className="text-blue-300 ">{product.category}</span>
        </p>
      </div>
      <div className="px-8 md:px-4 py-4 border m-8 text-start">
        <h1 className="text-xl py-4 text-white font-bold">Description: </h1>
        <p className="px-8 md:px-1 py-4">{product.description}</p>
      </div>
      <div className="flex justify-between items-center mx-8">
        <Link
          to={`/admin/update-product/${product.id}`}
          className="text-end px-4 py-8 "
        >
          <p className="text-blue-500">More Info....</p>
        </Link>
        <button
          onClick={() => AddTocartHandeler(product)}
          className="border px-2 py-2 rounded-xl font-bold hover:scale-105"
        >
          Add to cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;

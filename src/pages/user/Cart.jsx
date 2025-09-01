import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { asyncUpdateUser } from "../../Store/actions/UserAction";
import { Link } from "react-router-dom";

const Cart = () => {
  const dispatch = useDispatch();
  const users = useSelector((state) => state.userReducer.users);

  const IncreasQuantityHandeler = (c, index) => {
    const copyUser = { ...users, cart: [...users.cart] };

    const productPrice = c.product.price;
    const updatedQuantity = copyUser.cart[index].quantity + 1;
    const updateTotalAmount = copyUser.cart[index].TotalAmount + productPrice;

    copyUser.cart[index] = {
      ...copyUser.cart[index],
      quantity: updatedQuantity,
      TotalAmount: updateTotalAmount,
    };

    dispatch(asyncUpdateUser(copyUser.id, copyUser));
  };

  const DecreasQuantityHandeler = (c, index) => {
    const copyUser = { ...users, cart: [...users.cart] };

    if (copyUser.cart[index].quantity <= 1) {
      return;
    }
    const productPrice = c.product.price;
    const updatedQuantity = copyUser.cart[index].quantity - 1;
    const updateTotalAmount = copyUser.cart[index].TotalAmount - productPrice;

    copyUser.cart[index] = {
      ...copyUser.cart[index],
      quantity: updatedQuantity,
      TotalAmount: updateTotalAmount,
    };

    dispatch(asyncUpdateUser(copyUser.id, copyUser));
  };

  const RemoveItemHandler = (index) => {
    const copyUser = { ...users, cart: [...users.cart] };
    copyUser.cart.splice(index, 1);
    dispatch(asyncUpdateUser(copyUser.id, copyUser));
  };

  const cartItem = users?.cart?.map((c, index) => {
    return (
      <div
        key={c.product.id}
        className="w-full flex flex-col md:flex-row items-center md:items-start justify-between border rounded-xl p-4 md:p-8 my-4 shadow-lg gap-6 md:gap-0"
      >
        <div className="flex flex-col items-center md:items-start w-full md:w-1/3">
          <img
            className="w-32 h-32 md:w-40 md:h-40 rounded-xl object-cover"
            src={c.product.image}
            alt={c.product.title}
          />
          <p className="mt-4 text-lg md:text-xl font-semibold">
            <span className="text-red-500 font-semibold">Price:</span>{" "}
            {c.product.price.toLocaleString("en-In")}
          </p>
        </div>

        <div className="flex flex-col w-full md:w-2/3 gap-4 md:gap-6 text-center md:text-left">
          <h1 className="text-lg md:text-2xl text-red-400 font-bold underline underline-offset-8">
            {c.product.title}
          </h1>
          <p className="text-sm md:text-lg text-gray-700">
            {c.product.description}
          </p>

          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="flex gap-4 border rounded-lg px-4 py-2 items-center">
              <button
                onClick={() => DecreasQuantityHandeler(c, index)}
                className="border px-2 font-bold  hover:scale-110 transition-transform"
              >
                -
              </button>
              <h1 className="text-base md:text-lg">
                <span className="text-yellow-400">Quantity:</span>{" "}
                <span className="font-extrabold">{c.quantity}</span>
              </h1>
              <button
                onClick={() => IncreasQuantityHandeler(c, index)}
                className="border px-2 font-bold hover:scale-110 transition-transform"
              >
                +
              </button>
            </div>

            <button
              onClick={() => RemoveItemHandler(index)}
              className="text-sm md:text-lg font-bold border px-4 py-2 rounded-lg hover:scale-105 transition-transform bg-red-600"
            >
              Remove
            </button>
          </div>

          <div className="text-right text-sm md:text-lg font-semibold">
            Total Amount: {c.TotalAmount.toLocaleString("en-IN")}
          </div>
        </div>
      </div>
    );
  });

  return (
    <div className="px-4 md:px-16">
      <div>
        {cartItem?.length > 0 ? (
          <div className="flex flex-col">
            {cartItem}{" "}
            <div className="w-full flex justify-center px-8 pb-10">
              <Link
                to="/buynow"
                className="w-full bg-red-500 rounded-xl py-2 text-xl font-bold text-center hover:scale-105 hover:border"
              >
                Buy Now
              </Link>
            </div>
          </div>
        ) : (
          <p>Your cart is empty.</p>
        )}
      </div>
    </div>
  );
};

export default Cart;

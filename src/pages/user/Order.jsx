import React from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const Order = () => {
  const users = useSelector((state) => state.userReducer.users);
  const orders = users?.order || [];
  const navigate = useNavigate();

  const cancelOrderHandler = () => {
    navigate("/");
  };

  return (
    <div className="m-8 px-4 md:px-16">
      {orders.length > 0 ? (
        orders.map((order, i) => (
          <div key={order.id || i} className="border-t border-red-400 py-8">
            <div className="flex justify-between text-gray-400">
              <h2 className="font-semibold">
                Order Id # <br />
                {order.id}
              </h2>
              <p className="text-end font-semibold">
                Order Date: <br /> {new Date(order.orderDate).toLocaleString()}
              </p>
            </div>

            <div className="mt-2 space-y-2">
              {order.products.map((item, j) => (
                <div key={j} className="flex items-center gap-4">
                  <img
                    src={item.product.image}
                    alt={item.product.title}
                    className="w-[20vh] h-[20vh] py-4 object-contain"
                  />
                  <div className="flex flex-col gap-4">
                    <p className="text-lg font-mono">{item.product.title}</p>
                    <p className="text-base md:text-lg">
                      <span className="text-yellow-400">Qty:</span>{" "}
                      <span className="font-extrabold text-gray-300 border-b px-2 rounded-2xl">
                        {item.quantity}
                      </span>
                    </p>
                    <p className="text-red-500 font-bold">
                      Price: ${" "}
                      <span className="text-white underline underline-offset-8">
                        {item.product.price}
                      </span>
                    </p>
                  </div>
                </div>
              ))}
              <p className="text-end font-bold text-gray-400">
                Status: {order.status}.....
              </p>
              <button
                onClick={cancelOrderHandler}
                className="w-full bg-red-600 text-white py-2 font-bold rounded-md hover:bg-blue-300 hover:scale-105 transition"
              >
                Cancel Order
              </button>
            </div>
          </div>
        ))
      ) : (
        <p>Your order list is empty.</p>
      )}
    </div>
  );
};

export default Order;
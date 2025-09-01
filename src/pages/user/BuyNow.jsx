import React from "react";
import { useForm } from "react-hook-form";
import { useSelector, useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { asyncUpdateUser } from "../../Store/actions/UserAction";

const BuyNow = () => {
  const { register, reset, handleSubmit } = useForm();
  const dispatch = useDispatch();
  const users = useSelector((state) => state.userReducer.users);

  const CreateHandler = (data) => {
  const copyUser = { ...users };
  copyUser.order = Array.isArray(copyUser.order) ? [...copyUser.order] : [];

  const newOrder = {
    id: Date.now(),
    products: (users.cart || []).map((item) => ({
      productId: item.productId,
      product: item.product, 
      quantity: item.quantity || 1,
    })),
    address: {
      firstName: data.FirstName,
      lastName: data.LastName,
      address: data.Address,
      phone: data.PhoneNo,
      pinCode: data.PinCode,
    },
    orderDate: new Date().toISOString(),
    status: "Pending",
  };

  copyUser.order.push(newOrder);
  copyUser.cart = [];

  dispatch(asyncUpdateUser(copyUser.id, copyUser));
  toast.success("Order placed successfully!");
  reset();
};


  return (
    <div className="max-w-xl mx-auto p-6 backdrop-blur-lg bg-white/5 border border-white/10 shadow-md rounded-xl mt-10">
      <h2 className="text-2xl font-bold mb-6 text-gray-400">Add Address</h2>
      <form onSubmit={handleSubmit(CreateHandler)} className="space-y-4">
        <div>
          <label className="block text-gray-300 font-medium">First Name</label>
          <input
            {...register("FirstName")}
            type="text"
            required
            className="w-full px-4 py-2 rounded-md bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400"
          />
        </div>
        <div>
          <label className="block text-gray-300 font-medium">Last Name</label>
          <input
            {...register("LastName")}
            type="text"
            required
            className="w-full px-4 py-2 rounded-md bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400"
          />
        </div>

        <div>
          <label className="block text-gray-300 font-medium">
            Permanent Address
          </label>
          <textarea
            {...register("Address")}
            rows={3}
            required
            className="w-full px-4 py-2 rounded-md bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400"
          ></textarea>
        </div>

        <div className="flex justify-between gap-8">
          <div>
            <label className="block text-gray-300 font-medium">Phone No.</label>
            <input
              {...register("PhoneNo")}
              type="number"
              required
              className="w-full px-4 py-2 rounded-md bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400"
            />
          </div>

          <div>
            <label className="block text-gray-300 font-medium">PinCode</label>
            <input
              {...register("PinCode")}
              type="number"
              required
              className="w-full px-4 py-2 rounded-md bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 font-bold rounded-md hover:bg-blue-300 hover:scale-105 transition"
        >
          Buy Now
        </button>
      </form>
    </div>
  );
};

export default BuyNow;

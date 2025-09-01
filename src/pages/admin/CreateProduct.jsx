import React, { useState } from "react";
import { nanoid } from "nanoid";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
// import { asyncRegisterUser } from "../../Store/actions/UserAction";
import { asyncCreateProduct } from "../../Store/actions/ProductAction";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const CreateProduct = () => {
  const { register, reset, handleSubmit } = useForm();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const CreateHandler = (product) => {
    product.id = nanoid();
    dispatch(asyncCreateProduct(product));
    navigate("/products");
    toast.success("product Successfully Created....");
  };

  return (
    <div className="max-w-xl mx-auto p-6 backdrop-blur-lg bg-white/5 border border-white/10 shadow-md rounded-xl mt-10">
      <h2 className="text-2xl font-bold mb-6 text-gray-400">Create Product</h2>
      <form onSubmit={handleSubmit(CreateHandler)} className="space-y-4">
        <div>
          <label className="block text-gray-300 font-medium">
            Product Name
          </label>
          <input
            {...register("title")}
            type="text"
            required
            className="w-full px-4 py-2 rounded-md bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400"
          />
        </div>

        <div>
          <label className="block text-gray-300 font-medium">Description</label>
          <textarea
            {...register("description")}
            type="text"
            rows={3}
            required
            className="w-full px-4 py-2 rounded-md bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400"
          ></textarea>
        </div>

        <div>
          <label className="block text-gray-300 font-medium">Price (₹)</label>
          <input
            {...register("price")}
            type="number"
            required
            className="w-full px-4 py-2 rounded-md bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400"
          />
        </div>

        <div>
          <label className="block text-gray-300 font-medium">Category</label>
          <select
            {...register("category")}
            name="category"
            required
            className="w-full px-4 py-2 rounded-md bg-white/10 border border-white/20 text-gray-300 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-200"
          >
            <option value="">Select category</option>
            <option value="electronics">Electronics</option>
            <option value="fashion">Fashion</option>
            <option value="grocery">Grocery</option>
            <option value="books">Books</option>
          </select>
        </div>

        <div>
          <label className="block text-gray-300 font-medium">Image URL</label>
          <input
            {...register("image")}
            type="url"
            name="imageUrl"
            className="w-full px-4 py-2 rounded-md bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-300 transition"
        >
          Create Product
        </button>
      </form>
    </div>
  );
};

export default CreateProduct;

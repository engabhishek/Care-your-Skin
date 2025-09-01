import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import {
  asyncDeleteProduct,
  asyncUpdateProduct,
  asyncLoadProduct,
} from "../../Store/actions/ProductAction";
import { toast } from "react-toastify";

const ProductDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const products = useSelector((state) => state.productReducer?.Products);
  const users = useSelector((state) => state.userReducer?.users);

  useEffect(() => {
    if (!products || products.length === 0) {
      dispatch(asyncLoadProduct());
    }
  }, [products, dispatch]);

  const product = products?.find((product) => product.id == id);

  const { register, reset, handleSubmit } = useForm();

  useEffect(() => {
    if (product) {
      reset({
        title: product.title,
        price: product.price,
        category: product.category,
        description: product.description,
        image: product.image,
      });
    }
  }, [product, reset]);

  const UpdateHandler = (updatedProduct) => {
    dispatch(asyncUpdateProduct(id, updatedProduct));
    navigate("/products");
    toast.success("Updated Successfully...");
  };

  const DeleteHandler = () => {
    dispatch(asyncDeleteProduct(id));
    navigate("/products");
    toast.warn("Deleted Successfully");
  };

  return product ? (
    <div className="w-full sm:px-36 overflow-x-auto">
      <div className="border flex flex-col justify-center items-center gap-10 rounded-2xl px-20">
        <h1 className="py-8 md:text-lg lg:text-2xl font-bold underline underline-offset-8">
          {product.title}
        </h1>
        <img
          className="w-[20vh] md:w-[30vh] rounded-full"
          src={product.image}
          alt={product.title}
        />
        <div className="w-full flex flex-col md:flex-row justify-between py-10">
          <p className="text-xl font-bold">
            Price: <span className="text-lg text-red-300">{product.price}</span>
          </p>
          <p className="text-xl font-bold">
            Category:{" "}
            <span className="text-lg text-red-300">{product.category}</span>
          </p>
        </div>
        <div className="w-full flex flex-col items-start">
          <h1 className="text-xl font-bold">Description:</h1>
          <p className="text-lg px-4 py-4 font-mono text-start">
            {product.description}
          </p>
        </div>
      </div>
      <hr className="my-4" />
      {users && users?.isAdmin && (
        <div className="max-w-xl mx-auto p-6 backdrop-blur-lg bg-white/5 border border-white/10 shadow-md rounded-xl mt-10">
          <h2 className="text-2xl font-bold mb-6 text-gray-400">
            Update Product
          </h2>
          <form onSubmit={handleSubmit(UpdateHandler)} className="space-y-4">
            <div className="flex flex-col items-start">
              <label className="block text-gray-300 font-medium">
                Product Name
              </label>
              <input
                {...register("title")}
                type="text"
                required
                className="w-full px-4 py-2 rounded-md bg-white/10 border border-white/20 text-white"
              />
            </div>

            <div>
              <label className="block text-gray-300 font-medium">
                Description
              </label>
              <textarea
                {...register("description")}
                rows={3}
                required
                className="w-full px-4 py-2 rounded-md bg-white/10 border border-white/20 text-white"
              ></textarea>
            </div>

            <div>
              <label className="block text-gray-300 font-medium">
                Price (₹)
              </label>
              <input
                {...register("price")}
                type="number"
                required
                className="w-full px-4 py-2 rounded-md bg-white/10 border border-white/20 text-white"
              />
            </div>

            <div>
              <label className="block text-gray-300 font-medium">
                Category
              </label>
              <select
                {...register("category")}
                required
                className="w-full px-4 py-2 rounded-md bg-white/10 border border-white/20 text-white"
              >
                <option value="">Select category</option>
                <option value="electronics">Electronics</option>
                <option value="fashion">Fashion</option>
                <option value="grocery">Grocery</option>
                <option value="books">Books</option>
                <option value="Beauty Products">Beauty Products</option>
              </select>
            </div>

            <div>
              <label className="block text-gray-300 font-medium">
                Image URL
              </label>
              <input
                {...register("image")}
                type="url"
                className="w-full px-4 py-2 rounded-md bg-white/10 border border-white/20 text-white"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-300"
            >
              Update Product
            </button>
            <button
              onClick={DeleteHandler}
              type="button"
              className="w-full my-4 bg-red-600 text-white py-2 rounded-md hover:bg-red-400"
            >
              Delete Product
            </button>
          </form>
        </div>
      )}
    </div>
  ) : (
    <h1 className="text-center text-white">Product not found...</h1>
  );
};

export default ProductDetails;

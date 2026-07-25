import React, { useContext } from "react";
import CartProduct from "./CartProduct";
import {
  FaShoppingBag,
  FaTimes,
  FaMinus,
  FaPlus,
  FaTrash,
  FaArrowRight,
} from "react-icons/fa";
import { MyStore } from "../context/MyContext";
import { toast } from "react-toastify";
import cartProduct from "./CartProduct";
import { useNavigate } from "react-router";

const CartPage = () => {
  let { cartItems, setIsCartOpen, setCartItems } = useContext(MyStore);
  let navigate = useNavigate();
  return (
    <div className="h-full flex flex-col justify-between w-full sm:w-106 bg-[#111111] text-white shadow-2xl">
      <div className="flex items-center justify-between h-20 bg-green-600 border-b border-gray-600 px-7 py-7">
        <div className="flex items-center gap-4">
          <FaShoppingBag className="text-xl text-[#baff00]" />

          <h5 className="text-2xl font-font1 font-semibold">Cart</h5>

          <span className="rounded-full bg-[#273000] px-3 py-1 text-sm font-semibold text-[#baff00]">
            {cartItems.length} items
          </span>
        </div>

        <button
          onClick={() => {
            setIsCartOpen(false);
          }}
          className="text-xl cursor-pointer text-gray-400 transition hover:text-white"
        >
          <FaTimes />
        </button>
      </div>

      {cartItems.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-6 h-full bg-black">
          <div className="flex flex-col items-center">
            <h1 className="font-font1 text-white font-bold">Cart is empty</h1>
            <p className="text-[#4D4D4D] font-semibold">
              Go shop something cool!
            </p>
          </div>
          <button
            onClick={() => {
              setIsCartOpen(false);
              navigate("/main/products");
            }}
            className="px-6 py-3 font-bold bg-[#C8F400] text-black rounded-2xl cursor-pointer"
          >
            Browse Products
          </button>
        </div>
      ) : (
        <div>
          <div className="h-114 flex flex-col">
            {cartItems.map((elem) => {
              return <CartProduct key={elem.id} product={elem} />;
            })}
          </div>


          <div className="flex h-50 flex-col">
            <div className="mt-auto flex flex-col bg-black border-t h-full border-gray-600 p-7">
              <div className="mb-6 flex items-center justify-between">
                <span className="text-gray-400">Total</span>

                <span className="text-2xl font-font1 font-bold">$34.99</span>
              </div>

              <button
                onClick={() => {
                  toast.success("Order placed! 🎉");
                  setCartItems([])
                  localStorage.removeItem("cartItems")
                  setIsCartOpen(false);
                }}
                className="flex w-full cursor-pointer items-center justify-center gap-3 rounded-2xl bg-[#baff00] py-3 text-lg font-semibold text-black font-font1 transition hover:bg-[#c8ff33]"
              >
                Checkout
                <FaArrowRight />
              </button>

              <button
                onClick={() => {
                  setCartItems([]);
                  localStorage.removeItem("cartItems");
                }}
                className="mt-6 w-full text-sm text-gray-600 transition hover:text-gray-400"
              >
                Clear cart
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;

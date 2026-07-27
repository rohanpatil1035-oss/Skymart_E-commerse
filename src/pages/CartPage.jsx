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
import { useNavigate } from "react-router";

const CartPage = () => {
  let { cartItems, setIsCartOpen, setCartItems } = useContext(MyStore);
  let navigate = useNavigate();

  return (
    <div className="h-dvh max-h-dvh flex flex-col w-full sm:w-96 md:w-106 bg-[#111111] text-white shadow-2xl overflow-hidden">
      {/* Header - fixed height, never shrinks */}
      <div className="shrink-0 flex items-center justify-between h-16 sm:h-20 bg-green-600 border-b border-gray-600 px-4 sm:px-7 py-4 sm:py-7">
        <div className="flex items-center gap-2 sm:gap-4 min-w-0">
          <FaShoppingBag className="text-lg sm:text-xl text-[#baff00] shrink-0" />

          <h5 className="text-lg sm:text-2xl font-font1 font-semibold truncate">
            Cart
          </h5>

          <span className="rounded-full bg-[#273000] px-2 sm:px-3 py-1 text-xs sm:text-sm font-semibold text-[#baff00] whitespace-nowrap">
            {cartItems.length} items
          </span>
        </div>

        <button
          onClick={() => {
            setIsCartOpen(false);
          }}
          className="text-xl cursor-pointer text-gray-400 transition hover:text-white shrink-0 ml-2"
        >
          <FaTimes />
        </button>
      </div>

      {cartItems.length === 0 ? (
        <div className="flex-1 min-h-0 flex flex-col items-center justify-center gap-4 sm:gap-6 bg-black px-4 text-center">
          <div className="flex flex-col items-center">
            <h1 className="font-font1 text-white font-bold text-lg sm:text-xl">
              Cart is empty
            </h1>
            <p className="text-[#4D4D4D] font-semibold text-sm sm:text-base">
              Go shop something cool!
            </p>
          </div>
          <button
            onClick={() => {
              setIsCartOpen(false);
              navigate("/main/products");
            }}
            className="px-5 sm:px-6 py-2.5 sm:py-3 font-bold bg-[#C8F400] text-black rounded-2xl cursor-pointer text-sm sm:text-base"
          >
            Browse Products
          </button>
        </div>
      ) : (
        <>
          {/* Scrollable product list - takes remaining space, scrolls internally */}
          <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain flex flex-col">
            {cartItems.map((elem) => {
              return <CartProduct key={elem.id} product={elem} />;
            })}
          </div>

          {/* Checkout footer - fixed height, never shrinks, always visible */}
          <div className="shrink-0 flex flex-col bg-black border-t border-gray-600 p-4 sm:p-7">
            <div className="mb-4 sm:mb-6 flex items-center justify-between">
              <span className="text-gray-400 text-sm sm:text-base">
                Total
              </span>

              <span className="text-xl sm:text-2xl font-font1 font-bold">
                $34.99
              </span>
            </div>

            <button
              onClick={() => {
                toast.success("Order placed! 🎉");
                setCartItems([]);
                localStorage.removeItem("cartItems");
                setIsCartOpen(false);
              }}
              className="flex w-full cursor-pointer items-center justify-center gap-2 sm:gap-3 rounded-2xl bg-[#baff00] py-2.5 sm:py-3 text-base sm:text-lg font-semibold text-black font-font1 transition hover:bg-[#c8ff33]"
            >
              Checkout
              <FaArrowRight />
            </button>

            <button
              onClick={() => {
                setCartItems([]);
                localStorage.removeItem("cartItems");
              }}
              className="mt-4 sm:mt-6 w-full text-xs sm:text-sm text-gray-600 transition hover:text-gray-400"
            >
              Clear cart
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default CartPage;
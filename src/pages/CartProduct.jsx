import React, { useContext, useEffect } from "react";
import {
  FaShoppingBag,
  FaTimes,
  FaMinus,
  FaPlus,
  FaTrash,
  FaArrowRight,
} from "react-icons/fa";
import { MyStore } from "../context/MyContext";

const CartProduct = ({ product }) => {
  let { setCartItems, cartItems } = useContext(MyStore);

  useEffect(() => {
    if (product.quantity === 0) {
      setCartItems((prev) => prev.filter((elem) => elem.id !== product.id));
    }
  }, [product.quantity, product.id, setCartItems]);

  return (
    <div className="p-3 sm:p-4">
      <div className="rounded-[18px] sm:rounded-[22px] border border-gray-400 p-2.5 sm:p-3">
        <div className="flex gap-3 sm:gap-5">
          {/* Product Image */}
          <div className="flex h-[70px] w-[70px] sm:h-[85px] sm:w-[85px] shrink-0 items-center justify-center rounded-2xl bg-white">
            <img
              src={product.images[0]}
              alt={product.title}
              className="h-[56px] w-[56px] sm:h-[70px] sm:w-[70px] object-contain"
            />
          </div>

          {/* Product Details */}
          <div className="flex flex-1 min-w-0 flex-col">
            <h3 className="text-sm sm:text-base font-medium text-gray-300 truncate">
              {product.title}
            </h3>

            <p className="mt-1 sm:mt-2 text-lg sm:text-xl font-bold text-[#baff00]">
              ${(product.price * product.quantity).toFixed(2)}
            </p>

            <p className="text-xs sm:text-sm text-gray-500">
              ${product.price} each
            </p>

            {/* Quantity + Delete */}
            <div className="mt-2 sm:mt-3 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 sm:gap-4">
                <button
                  onClick={() => {
                    setCartItems(
                      cartItems.map((ele) =>
                        ele.id === product.id
                          ? { ...ele, quantity: ele.quantity - 1 }
                          : ele
                      )
                    );
                  }}
                  className="flex cursor-pointer h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-lg border border-gray-700 text-gray-400 transition hover:border-[#baff00] hover:text-[#baff00]"
                >
                  <FaMinus className="text-xs" />
                </button>

                <span className="font-semibold text-sm sm:text-base w-4 text-center">
                  {product.quantity}
                </span>

                <button
                  onClick={() => {
                    setCartItems(
                      cartItems.map((ele) =>
                        ele.id === product.id
                          ? { ...ele, quantity: ele.quantity + 1 }
                          : ele
                      )
                    );
                  }}
                  className="flex h-7 w-7 sm:h-8 sm:w-8 cursor-pointer items-center justify-center rounded-lg border border-gray-700 text-gray-400 transition hover:border-[#baff00] hover:text-[#baff00]"
                >
                  <FaPlus className="text-xs" />
                </button>
              </div>

              <button
                onClick={() => {
                  setCartItems(cartItems.filter((elem) => elem.id !== product.id));
                }}
                className="text-red-500 cursor-pointer transition hover:text-red-400 shrink-0"
              >
                <FaTrash className="text-sm sm:text-base" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartProduct;
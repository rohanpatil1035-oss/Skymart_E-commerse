import React, { useContext } from "react";
import {
  FaShoppingBag,
  FaTimes,
  FaMinus,
  FaPlus,
  FaTrash,
  FaArrowRight,
} from "react-icons/fa";
import { MyStore } from "../context/MyContext";
const cartProduct = ({product}) => {
    let {setCartItems,cartItems} = useContext(MyStore)
    if(product.quantity===0) setCartItems(cartItems.filter((elem)=>elem.id!==product.id))
  return (
    <div className="p-4">
        <div className="rounded-[22px] border border-gray-400 p-3">
          <div className="flex gap-5">
            {/* Product Image */}
            <div className="flex h-[85px] w-[85px] shrink-0 items-center justify-center rounded-2xl bg-white">
              <img
                src={product.images[0]}
                alt={product.title}
                className="h-[70px] w-[70px] object-contain"
              />
            </div>

            {/* Product Details */}
            <div className="flex flex-1 flex-col">
              <h3 className="text-base font-medium text-gray-300">
                {product.title}
              </h3>

              <p className="mt-2 text-xl font-bold text-[#baff00]">${(product.price)*(product.quantity)}</p>

              <p className="text-sm text-gray-500">${product.price} each</p>

              {/* Quantity + Delete */}
              <div className="mt-3 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <button onClick={()=>{
                    setCartItems(cartItems.map((ele)=>{
                        return ele.id===product.id?{...ele,quantity:ele.quantity-1}:ele
                    }))
                  }} className="flex cursor-pointer h-8 w-8 items-center justify-center rounded-lg border border-gray-700 text-gray-400 transition hover:border-[#baff00] hover:text-[#baff00]">
                    <FaMinus className="text-xs" />
                  </button>

                  <span className="font-semibold">{product.quantity}</span>

                  <button onClick={()=>{
                    setCartItems(cartItems.map((ele)=>{
                        return ele.id===product.id?{...ele,quantity:ele.quantity+1}:ele
                    }))
                  }} className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-gray-700 text-gray-400 transition hover:border-[#baff00] hover:text-[#baff00]">
                    <FaPlus className="text-xs" />
                  </button>
                </div>

                <button onClick={()=>{
                    setCartItems(cartItems.filter((elem)=>elem.id!==product.id))
                }} className="text-red-500 cursor-pointer transition hover:text-red-400">
                  <FaTrash />
                </button>
              </div>
            </div>
          </div>
        </div>
    </div>
  );
};

export default cartProduct;

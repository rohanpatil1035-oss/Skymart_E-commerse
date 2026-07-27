import React, { useContext } from "react";
import { Star, ShoppingCart } from "lucide-react";
import { useNavigate } from "react-router";
import { MyStore } from "../context/MyContext";

const ProductCard = ({ product }) => {
  let navigate = useNavigate();
  let { cartItems, setCartItems, isCartOpen, setIsCartOpen } =
    useContext(MyStore);
  return (
    <div className="bg-[#121212] border border-zinc-700 rounded-2xl sm:rounded-[30px] overflow-hidden hover:-translate-y-1 hover:border-[#C8F400]/40 transition-all duration-300">
      {/* Image Section */}
      <div
        onClick={() => {
          navigate(`/main/products/${product.id}`);
        }}
        className="bg-[#F5F5F5] cursor-pointer h-40 sm:h-52 md:h-65 p-3 sm:p-4 md:p-5 relative"
      >
        {/* Category Badge */}
        <span className="absolute top-2 left-2 sm:top-4 sm:left-4 bg-[#6B6B6B] text-white text-[10px] sm:text-xs font-semibold px-2.5 sm:px-4 py-0.5 sm:py-1 rounded-full truncate max-w-[calc(100%-1rem)]">
          {product.category}
        </span>

        {/* Product Image */}
        <div className="flex justify-center transform hover:scale-110 transition-transform duration-300 ease-in-out items-center h-full">
          <img
            src={product.images[0]}
            alt={product.title}
            className="h-20 w-28 sm:h-28 sm:w-40 md:h-35 md:w-50 object-contain"
          />
        </div>
      </div>

      {/* Content */}
      <div className="p-3 sm:p-4 md:p-6">
        <p className="text-gray-500 text-xs sm:text-sm tracking-wide truncate">
          {product.category.name}
        </p>

        <p className="text-sm sm:text-base font-font2 text-[#DBDBDB] mt-2 sm:mt-3 line-clamp-2 min-h-[2.5em]">
          {product.title}
        </p>

        {/* Rating */}
        <div className="flex items-center mt-2 sm:mt-4">
          {[...Array(5)].map((_, index) => (
            <Star
              key={index}
              size={10}
              className="fill-yellow-400 text-yellow-400"
            />
          ))}

          <span className="text-gray-500 text-xs sm:text-sm ml-1">(120)</span>
        </div>

        <div className="border-t border-zinc-700 my-3 sm:my-4 md:my-5"></div>

        <div className="flex justify-between items-center gap-2">
          <h4 className="font-font1 font-black text-[#C8F400] text-sm sm:text-base shrink-0">
            ${product.price}
          </h4>

          {cartItems.find((elem) => elem.id === product.id) ? (
            <button className="px-2.5 sm:px-3 py-1 bg-[#132B1C] text-[#4ADE80] border border-[#174B2A] rounded-2xl text-xs sm:text-sm whitespace-nowrap">
              Added
            </button>
          ) : (
            <button
              onClick={() => {
                let arr = [...cartItems, { ...product, quantity: 1 }];
                setCartItems(arr);
                localStorage.setItem("cartItems", JSON.stringify(arr));
                setIsCartOpen(true);
              }}
              className="bg-[#C8F400] cursor-pointer hover:bg-lime-400 transition px-2.5 sm:px-3 py-1 rounded-2xl flex items-center gap-1.5 sm:gap-2 text-black text-xs sm:text-sm whitespace-nowrap"
            >
              <ShoppingCart size={16} />
              Add
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
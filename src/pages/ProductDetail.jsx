import React, { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import {
  FaStar,
  FaHeart,
  FaShoppingCart,
  FaTruck,
  FaShieldAlt,
  FaUndo,
  FaCheck,
  FaMinus,
  FaPlus,
  FaArrowLeft,
  FaArrowRight,
} from "react-icons/fa";
import axios from "axios";
import LoadingPage from "./LoadingPage";
import { MyStore } from "../context/MyContext";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const {
    setCartItems,
    cartItems,
    setIsCartOpen,
    productsData = [],
  } = useContext(MyStore);

  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);
  const [selectedImage, setSelectedImage] = useState(0);

  const getProduct = async () => {
    try {
      setIsLoading(true);
      setSelectedImage(0);

      const res = await axios.get(
        `https://api.escuelajs.co/api/v1/products/${id}`
      );

      setProduct(res.data);
    } catch (error) {
      console.log("Product fetch error:", error);
      setProduct(null);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getProduct();
  }, [id]);

  const isInCart = cartItems?.find(
    (item) => String(item.id) === String(id)
  );

  useEffect(() => {
    if (isInCart) {
      setQuantity(isInCart.quantity || 1);
    } else {
      setQuantity(1);
    }
  }, [isInCart]);

  if (isLoading) {
    return <LoadingPage />;
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-[#0d0d0d] text-white flex flex-col items-center justify-center px-5">
        <h1 className="text-3xl font-bold mb-4 text-center">
          Product not found
        </h1>

        <button
          onClick={() => navigate(-1)}
          className="px-6 py-3 bg-[#baff00] text-black rounded-xl font-semibold hover:bg-lime-400 transition"
        >
          Go Back
        </button>
      </div>
    );
  }

  const images = product.images || [];
  const categoryName = product.category?.name || "Product";
  const rating = 4.5;
  const reviews = 85;

  const relatedProducts = productsData
    .filter(
      (item) =>
        item?.category?.name === product?.category?.name &&
        String(item.id) !== String(product.id)
    )
    .slice(0, 5)
    .map((item) => ({
      ...item,
      reviews: 120,
    }));

  const updateCartQuantity = (newQuantity) => {
    if (newQuantity < 1) return;

    const updatedCart = cartItems.map((item) =>
      String(item.id) === String(product.id)
        ? {
            ...item,
            quantity: newQuantity,
          }
        : item
    );

    setCartItems(updatedCart);

    localStorage.setItem(
      "cartItems",
      JSON.stringify(updatedCart)
    );
  };

  const addToCart = () => {
    const existingProduct = cartItems.find(
      (item) => String(item.id) === String(product.id)
    );

    let updatedCart;

    if (existingProduct) {
      updatedCart = cartItems.map((item) =>
        String(item.id) === String(product.id)
          ? {
              ...item,
              quantity: (item.quantity || 1) + quantity,
            }
          : item
      );
    } else {
      updatedCart = [
        ...cartItems,
        {
          ...product,
          quantity,
        },
      ];
    }

    setCartItems(updatedCart);

    localStorage.setItem(
      "cartItems",
      JSON.stringify(updatedCart)
    );

    setIsCartOpen(true);
  };

  const addRelatedProduct = (e, item) => {
    e.stopPropagation();

    const existingProduct = cartItems.find(
      (ele) => String(ele.id) === String(item.id)
    );

    let updatedCart;

    if (existingProduct) {
      updatedCart = cartItems.map((ele) =>
        String(ele.id) === String(item.id)
          ? {
              ...ele,
              quantity: (ele.quantity || 1) + 1,
            }
          : ele
      );
    } else {
      updatedCart = [
        ...cartItems,
        {
          ...item,
          quantity: 1,
        },
      ];
    }

    setCartItems(updatedCart);

    localStorage.setItem(
      "cartItems",
      JSON.stringify(updatedCart)
    );
  };

  return (
    <div className="min-h-screen bg-[#0d0d0d] text-white px-5 md:px-10 lg:px-16 py-8">
      <div className="max-w-[1200px] mx-auto mb-8">
        <div className="flex items-center gap-2 text-sm text-gray-500 flex-wrap">
          <FaArrowLeft size={12} />

          <button
            onClick={() => navigate("/main/products")}
            className="hover:text-gray-300 transition"
          >
            Products
          </button>

          <span>/</span>

          <span>{categoryName}</span>

          <span>/</span>

          <span className="text-gray-400 truncate max-w-[250px]">
            {product.title}
          </span>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div>
          <div className="bg-white rounded-[24px] p-8 md:p-12 flex items-center justify-center h-[420px] md:h-[510px]">
            {images.length > 0 ? (
              <img
                src={images[selectedImage]}
                alt={product.title}
                className="w-full h-full object-contain"
              />
            ) : (
              <div className="text-gray-500">
                No Image Available
              </div>
            )}
          </div>

          {images.length > 0 && (
            <div className="flex gap-3 mt-4 overflow-x-auto pb-2">
              {images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`w-20 h-20 flex-shrink-0 bg-white rounded-xl p-2 border-2 transition ${
                    selectedImage === index
                      ? "border-[#baff00]"
                      : "border-transparent"
                  }`}
                >
                  <img
                    src={image}
                    alt={`${product.title}-${index}`}
                    className="w-full h-full object-contain"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col">
          <div className="mb-5">
            <span className="inline-block px-3 py-1 rounded-full border border-[#aaff00]/40 bg-[#aaff00]/10 text-[#baff00] text-xs font-semibold">
              {categoryName}
            </span>
          </div>

          <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-5">
            {product.title}
          </h1>

          <div className="flex items-center gap-3 mb-6">
            <div className="flex gap-1 text-yellow-400">
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar className="text-gray-700" />
            </div>

            <span className="font-semibold text-gray-300">
              {rating}
            </span>

            <span className="text-gray-600">
              ({reviews} reviews)
            </span>
          </div>

          <div className="border-y border-[#333] py-5 mb-6">
            <h2 className="text-3xl md:text-4xl font-bold text-[#baff00]">
              ${Number(product.price).toFixed(2)}
            </h2>
          </div>

          <p className="text-gray-500 leading-7 mb-6">
            {product.description}
          </p>

          {isInCart ? (
            <div>
              <div className="border border-gray-500 rounded-2xl h-16 px-4 flex items-center justify-between mb-5">
                <span className="text-gray-400 text-sm">
                  Quantity:
                </span>

                <div className="flex items-center gap-5">
                  <button
                    onClick={() =>
                      updateCartQuantity(quantity - 1)
                    }
                    disabled={quantity <= 1}
                    className="w-8 h-8 rounded-full border border-[#292929] flex items-center justify-center hover:bg-[#222] transition disabled:opacity-30"
                  >
                    <FaMinus size={11} />
                  </button>

                  <span className="font-bold">
                    {quantity}
                  </span>

                  <button
                    onClick={() =>
                      updateCartQuantity(quantity + 1)
                    }
                    className="w-8 h-8 rounded-full border border-[#292929] flex items-center justify-center hover:bg-[#222] transition"
                  >
                    <FaPlus size={11} />
                  </button>
                </div>
              </div>

              <div className="flex gap-3 mb-5">
                <button
                  onClick={() => setIsCartOpen(true)}
                  className="flex-1 h-14 rounded-2xl bg-[#07351e] border border-[#0b6b3b] text-green-400 font-semibold flex items-center justify-center gap-3 hover:bg-[#0a4529] transition"
                >
                  <FaCheck size={14} />
                  Added to Cart
                </button>

                <button
                  onClick={() =>
                    setIsFavorite((prev) => !prev)
                  }
                  className={`w-14 h-14 rounded-2xl border flex items-center justify-center transition ${
                    isFavorite
                      ? "border-red-500 text-red-500"
                      : "border-[#292929] text-gray-500 hover:text-white"
                  }`}
                >
                  <FaHeart />
                </button>
              </div>
            </div>
          ) : (
            <button
              onClick={addToCart}
              className="bg-[#C8F400] cursor-pointer h-16 px-4 flex items-center justify-center font-semibold mb-5 hover:bg-lime-400 transition py-3 rounded-2xl gap-2 text-black"
            >
              <FaShoppingCart size={18} />
              Add to Cart
            </button>
          )}

          <button
            onClick={() => setIsCartOpen(true)}
            className="w-full h-12 cursor-pointer rounded-2xl border border-[#292929] text-gray-400 hover:text-white hover:bg-[#151515] transition mb-6"
          >
            View Cart →
          </button>

          <div className="grid grid-cols-3 gap-3">
            <div className="border border-gray-500 rounded-2xl py-5 px-2 text-center">
              <FaTruck className="text-[#baff00] mx-auto mb-3" />

              <h4 className="text-xs font-semibold text-gray-400">
                Free Delivery
              </h4>

              <p className="text-[10px] text-gray-600 mt-1">
                On orders $50+
              </p>
            </div>

            <div className="border border-gray-500 rounded-2xl py-5 px-2 text-center">
              <FaShieldAlt className="text-[#baff00] mx-auto mb-3" />

              <h4 className="text-xs font-semibold text-gray-400">
                Secure Pay
              </h4>

              <p className="text-[10px] text-gray-600 mt-1">
                256-bit SSL
              </p>
            </div>

            <div className="border border-gray-500 rounded-2xl py-5 px-2 text-center">
              <FaUndo className="text-[#baff00] mx-auto mb-3" />

              <h4 className="text-xs font-semibold text-gray-400">
                Easy Returns
              </h4>

              <p className="text-[10px] text-gray-600 mt-1">
                30-day policy
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto mt-11 grid grid-cols-2 gap-4">
        <button
          onClick={() => {
            const previousId = Number(id) - 1;

            if (previousId > 0) {
              navigate(`/main/products/${previousId}`);
            }
          }}
          className="h-12 rounded-2xl bg-[#242424] border border-[#333] text-gray-300 hover:bg-[#303030] transition flex items-center justify-center gap-2"
        >
          <FaArrowLeft size={12} />
          Previous
        </button>

        <button
          onClick={() => {
            const nextId = Number(id) + 1;
            navigate(`/main/products/${nextId}`);
          }}
          className="h-12 rounded-2xl bg-[#baff00] text-black font-semibold hover:bg-[#c8ff32] transition flex items-center justify-center gap-2"
        >
          Next
          <FaArrowRight size={12} />
        </button>
      </div>

      {relatedProducts.length > 0 && (
        <div className="max-w-[1100px] mx-auto mt-20">
          <div className="flex items-center justify-between mb-7">
            <h2 className="text-2xl font-bold">
              Related Products
            </h2>

            <span className="text-sm text-gray-600">
              {categoryName}
            </span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {relatedProducts.map((item) => {
              const itemInCart = cartItems.find(
                (ele) =>
                  String(ele.id) === String(item.id)
              );

              return (
                <div
                  key={item.id}
                  onClick={() =>
                    navigate(`/main/products/${item.id}`)
                  }
                  className="bg-[#111] border border-[#292929] rounded-2xl overflow-hidden hover:border-[#555] transition cursor-pointer"
                >
                  <div className="bg-white h-[180px] p-4 relative">
                    <span className="absolute top-3 left-3 z-10 bg-gray-500 text-white px-2 py-1 rounded-full text-[9px]">
                      {item.category?.name || "Product"}
                    </span>

                    {item.images?.[0] ? (
                      <img
                        src={item.images[0]}
                        alt={item.title}
                        className="w-full h-full object-contain"
                      />
                    ) : (
                      <div className="h-full flex items-center justify-center text-gray-400 text-sm">
                        No Image
                      </div>
                    )}
                  </div>

                  <div className="p-4">
                    <p className="text-[10px] text-gray-600 mb-2">
                      {item.category?.name || "Product"}
                    </p>

                    <h3 className="text-sm font-semibold leading-5 h-10 overflow-hidden">
                      {item.title}
                    </h3>

                    <div className="flex items-center gap-2 mt-3">
                      <div className="flex text-yellow-400 text-[10px]">
                        <FaStar />
                        <FaStar />
                        <FaStar />
                        <FaStar />
                        <FaStar />
                      </div>

                      <span className="text-[9px] text-gray-600">
                        ({item.reviews})
                      </span>
                    </div>

                    <div className="border-t border-gray-700 mt-3 pt-3 flex items-center justify-between gap-2">
                      <span className="text-lg font-bold text-[#baff00]">
                        ${Number(item.price).toFixed(2)}
                      </span>

                      {itemInCart ? (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setIsCartOpen(true);
                          }}
                          className="bg-[#132B1C] text-[#5ed98b] border border-[#153E24] rounded-full px-3 py-2 text-xs font-semibold flex items-center gap-2 transition hover:bg-[#193b27]"
                        >
                          <FaCheck size={10} />
                          Added
                        </button>
                      ) : (
                        <button
                          onClick={(e) =>
                            addRelatedProduct(e, item)
                          }
                          className="bg-[#baff00] text-black rounded-full px-3 py-2 text-xs font-semibold flex items-center gap-2 hover:bg-[#c8ff32] transition"
                        >
                          <FaShoppingCart size={11} />
                          Add
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <footer className="border-t border-[#333] mt-28 pt-8 pb-4 text-center">
        <h2 className="text-[#baff00] text-lg font-semibold">
          SkyMart
        </h2>

        <p className="text-xs text-gray-600 mt-2">
          © 2025 SkyMart • Built with React + Redux + TanStack Query
        </p>
      </footer>
    </div>
  );
};

export default ProductDetail;
import React, { useContext, useEffect, useState } from "react";
import { Search, ChevronDown } from "lucide-react";
import axios from "axios";
import ProductCard from "../components/ProductCard";
import LoadingPage from "./LoadingPage";
import { MyStore } from "../context/MyContext";

const ShopingPage = () => {
  const { productsData, setProductsData } = useContext(MyStore);

  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Categories");
  const [sort, setSort] = useState("Featured");

  const getData = async () => {
    try {
      const res = await axios.get(
        "https://api.escuelajs.co/api/v1/products"
      );

      setProductsData(res.data);
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  const filteredProducts = productsData
    .filter((product) => {
      const productTitle = product.title?.toLowerCase() || "";
      const searchText = search.toLowerCase();

      return productTitle.includes(searchText);
    })
    .filter((product) => {
      if (category === "All Categories") {
        return true;
      }

      return (
        product.category?.name?.toLowerCase() ===
        category.toLowerCase()
      );
    })
    .sort((a, b) => {
      if (sort === "Price: Low to High") {
        return Number(a.price) - Number(b.price);
      }

      if (sort === "Price: High to Low") {
        return Number(b.price) - Number(a.price);
      }

      if (sort === "Newest") {
        return Number(b.id) - Number(a.id);
      }

      return 0;
    });

  if (isLoading) {
    return <LoadingPage />;
  }

  return (
    <div className="bg-[#0A0A0A] flex justify-center">
      <div className="min-h-screen w-350 bg-[#0B0B0B] text-white flex flex-col">

        <div className="flex-1 px-12 py-10">

          <div className="mb-10">
            <h1 className="text-5xl font-bold tracking-tight">
              All Products
            </h1>

            <p className="text-gray-500 mt-3 text-lg">
              {filteredProducts.length} products found
            </p>
          </div>

          <div className="border border-zinc-600 rounded-3xl p-5 flex flex-wrap items-center gap-4 mb-12">

            <div className="flex-1 min-w-[350px]">
              <div className="flex items-center gap-3 bg-[#1A1A1A] border border-zinc-700 rounded-2xl px-5 h-14">

                <Search
                  className="text-gray-500"
                  size={20}
                />

                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search products..."
                  className="flex-1 bg-transparent outline-none placeholder:text-gray-500"
                />

              </div>
            </div>

            <div className="relative">

              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="appearance-none bg-[#1A1A1A] border border-zinc-700 rounded-2xl px-6 pr-12 h-14 min-w-[210px] outline-none cursor-pointer"
              >
                <option>All Categories</option>
                <option>Electronics</option>
                <option>Jewelery</option>
                <option>Men's Clothing</option>
                <option>Women's Clothing</option>
              </select>

              <ChevronDown
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none"
                size={18}
              />

            </div>

            <div className="relative">

              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="appearance-none bg-[#1A1A1A] border border-zinc-700 rounded-2xl px-6 pr-12 h-14 min-w-[190px] outline-none cursor-pointer"
              >
                <option>Featured</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Newest</option>
              </select>

              <ChevronDown
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none"
                size={18}
              />

            </div>

          </div>

          {filteredProducts.length > 0 ? (

            <div className="grid grid-cols-5 gap-4">

              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                />
              ))}

            </div>

          ) : (

            <div className="min-h-[400px] flex flex-col items-center justify-center">

              <Search
                size={50}
                className="text-gray-700 mb-5"
              />

              <h2 className="text-2xl font-semibold text-gray-300">
                No products found
              </h2>

              <p className="text-gray-600 mt-2">
                Try changing your search or filters.
              </p>

              <button
                onClick={() => {
                  setSearch("");
                  setCategory("All Categories");
                  setSort("Featured");
                }}
                className="mt-6 px-6 py-3 rounded-xl bg-[#C8F400] text-black font-semibold hover:bg-lime-400 transition"
              >
                Clear Filters
              </button>

            </div>

          )}

        </div>

        <footer className="border-t border-zinc-700 mt-16">

          <div className="py-14 flex flex-col items-center">

            <h2 className="text-4xl font-bold">
              Sky<span className="text-[#C8F400]">Mart</span>
            </h2>

            <p className="text-gray-500 mt-4 text-center">
              © 2026 SkyMart • Built with React + Redux + TanStack Query
            </p>

          </div>

        </footer>

      </div>
    </div>
  );
};

export default ShopingPage;
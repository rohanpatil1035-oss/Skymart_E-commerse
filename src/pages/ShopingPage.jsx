import React, { useContext, useEffect, useState } from "react";
import { Search, ChevronDown } from "lucide-react";
import axios from "axios";
import ProductCard from "../components/ProductCard";
import LoadingPage from "./LoadingPage";
import { MyStore } from "../context/MyContext";
import { useSearchParams } from "react-router";

const ShopingPage = () => {
  const { productsData, setProductsData } = useContext(MyStore);
  const [searchParams] = useSearchParams();

  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Categories");
  const [sort, setSort] = useState("Featured");

  const getData = async () => {
    try {
      if (productsData.length > 0) {
        setIsLoading(false);
        return;
      }

      const res = await axios.get("https://dummyjson.com/products?limit=0");

      setProductsData(res.data.products);
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  useEffect(() => {
    const categoryFromUrl = searchParams.get("category");
    if (categoryFromUrl) {
      setCategory(categoryFromUrl);
    }
  }, [searchParams]);

  const categories = [
    ...new Set(
      productsData.map((product) => product.category)
    ),
  ];

  const filteredProducts = productsData
    .filter((product) => {
      const title = product.title?.toLowerCase() || "";
      const description =
        product.description?.toLowerCase() || "";
      const searchText = search.toLowerCase();

      return (
        title.includes(searchText) ||
        description.includes(searchText)
      );
    })
    .filter((product) => {
      if (category === "All Categories") {
        return true;
      }

      return product.category === category;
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

  const formatCategory = (categoryName) => {
    return categoryName
      .split("-")
      .map(
        (word) =>
          word.charAt(0).toUpperCase() + word.slice(1)
      )
      .join(" ");
  };

  if (isLoading) {
    return <LoadingPage />;
  }

  return (
    <div className="bg-[#0A0A0A] flex justify-center">
      <div className="min-h-screen w-full max-w-[1400px] bg-[#0B0B0B] text-white flex flex-col">

        <div className="flex-1 px-4 sm:px-6 md:px-8 lg:px-12 py-6 sm:py-8 md:py-10">

          <div className="mb-6 sm:mb-8 md:mb-10">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
              All Products
            </h1>

            <p className="text-gray-500 mt-2 sm:mt-3 text-base sm:text-lg">
              {filteredProducts.length} products found
            </p>
          </div>

          <div className="border border-zinc-600 rounded-2xl sm:rounded-3xl p-4 sm:p-5 flex flex-col md:flex-row md:flex-wrap items-stretch md:items-center gap-3 sm:gap-4 mb-8 sm:mb-10 md:mb-12">

            <div className="flex-1 md:min-w-[250px]">
              <div className="flex items-center gap-3 bg-[#1A1A1A] border border-zinc-700 rounded-2xl px-4 sm:px-5 h-12 sm:h-14">

                <Search
                  className="text-gray-500 shrink-0"
                  size={20}
                />

                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search products..."
                  className="flex-1 min-w-0 bg-transparent outline-none placeholder:text-gray-500 text-sm sm:text-base"
                />

              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">

              <div className="relative flex-1 sm:flex-none">

                <select
                  value={category}
                  onChange={(e) =>
                    setCategory(e.target.value)
                  }
                  className="w-full appearance-none bg-[#1A1A1A] border border-zinc-700 rounded-2xl px-4 sm:px-6 pr-10 sm:pr-12 h-12 sm:h-14 sm:min-w-[200px] md:min-w-[230px] outline-none cursor-pointer text-sm sm:text-base"
                >
                  <option value="All Categories">
                    All Categories
                  </option>

                  {categories.map((item) => (
                    <option key={item} value={item}>
                      {formatCategory(item)}
                    </option>
                  ))}
                </select>

                <ChevronDown
                  className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none"
                  size={18}
                />

              </div>

              <div className="relative flex-1 sm:flex-none">

                <select
                  value={sort}
                  onChange={(e) =>
                    setSort(e.target.value)
                  }
                  className="w-full appearance-none bg-[#1A1A1A] border border-zinc-700 rounded-2xl px-4 sm:px-6 pr-10 sm:pr-12 h-12 sm:h-14 sm:min-w-[190px] md:min-w-[210px] outline-none cursor-pointer text-sm sm:text-base"
                >
                  <option value="Featured">
                    Featured
                  </option>

                  <option value="Price: Low to High">
                    Price: Low to High
                  </option>

                  <option value="Price: High to Low">
                    Price: High to Low
                  </option>

                  <option value="Newest">
                    Newest
                  </option>
                </select>

                <ChevronDown
                  className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none"
                  size={18}
                />

              </div>

            </div>

          </div>

          {filteredProducts.length > 0 ? (

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">

              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                />
              ))}

            </div>

          ) : (

            <div className="min-h-[300px] sm:min-h-[400px] flex flex-col items-center justify-center px-4 text-center">

              <Search
                size={50}
                className="text-gray-700 mb-5"
              />

              <h2 className="text-xl sm:text-2xl font-semibold text-gray-300">
                No products found
              </h2>

              <p className="text-gray-600 mt-2 text-sm sm:text-base">
                Try changing your search or filters.
              </p>

              <button
                onClick={() => {
                  setSearch("");
                  setCategory("All Categories");
                  setSort("Featured");
                }}
                className="mt-6 px-6 py-3 rounded-xl bg-[#C8F400] text-black font-semibold hover:bg-lime-400 transition text-sm sm:text-base"
              >
                Clear Filters
              </button>

            </div>

          )}

        </div>

        <footer className="border-t border-zinc-700 mt-10 sm:mt-16">

          <div className="py-10 sm:py-14 flex flex-col items-center px-4">

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">
              Sky<span className="text-[#C8F400]">
                Mart
              </span>
            </h2>

            <p className="text-gray-500 mt-3 sm:mt-4 text-center text-xs sm:text-sm md:text-base">
              © 2026 SkyMart • Built with React + Redux + TanStack Query
            </p>

          </div>

        </footer>

      </div>
    </div>
  );
};

export default ShopingPage;
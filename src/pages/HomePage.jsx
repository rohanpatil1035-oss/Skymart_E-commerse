import React, { useContext, useEffect, useState } from "react";
import { MyStore } from "../context/MyContext";
import axios from "axios";
import {
  Zap,
  ShoppingBag,
  TrendingUp,
  Star,
  Grid,
  ArrowRight,
  ShoppingCart,
  Truck,
  ShieldCheck,
  Tag,
} from "lucide-react";
import { useNavigate } from "react-router";

const HomePage = () => {
  let { loggedUser, cartItems, productsData, setProductsData } =
    useContext(MyStore);
  let navigate = useNavigate();

  const [categories, setCategories] = useState([]);
  const [categoriesLoading, setCategoriesLoading] = useState(true);

  useEffect(() => {
    const getCategories = async () => {
      try {
        // slug matches product.category exactly, name is the display label
        const res = await axios.get(
          "https://dummyjson.com/products/categories",
        );
        setCategories(res.data);
      } catch (error) {
        console.log(error);
      } finally {
        setCategoriesLoading(false);
      }
    };

    getCategories();

    // Warm the shared product cache too, so counts are accurate and
    // ShopingPage doesn't need to refetch when the user navigates there
    if (productsData.length === 0) {
      axios
        .get("https://dummyjson.com/products?limit=0")
        .then((res) => setProductsData(res.data.products))
        .catch((err) => console.log(err));
    }
  }, []);

  const stats = [
    {
      icon: <ShoppingBag className="w-5 h-5 text-[#D4FF00]" />,
      label: "Cart Items",
      value: cartItems.length,
      sub: "In your bag",
    },
    {
      icon: <TrendingUp className="w-5 h-5 text-[#D4FF00]" />,
      label: "Cart Value",
      value: `$${cartItems
        .reduce((total, item) => total + item.price * (item.quantity || 1), 0)
        .toFixed(2)}`,
      sub: "Ready to checkout",
    },
    {
      icon: <Star className="w-5 h-5 text-[#D4FF00]" />,
      label: "Top Products",
      value: "50",
      sub: "Highly rated",
    },
    {
      icon: <Grid className="w-5 h-5 text-[#D4FF00]" />,
      label: "Categories",
      value: categories.length || "—",
      sub: "To explore",
    },
  ];

  const topRated = [
    {
      name: "Gaming Laptop",
      price: "$599.99",
      image:
        "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=100&h=100&fit=crop",
    },
    {
      name: "Ergonomic Chair",
      price: "$199.99",
      image:
        "https://images.unsplash.com/photo-1505797149-43b0ad7664a3?w=100&h=100&fit=crop",
    },
    {
      name: "Ultra-Wide Monitor",
      price: "$349.99",
      image:
        "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=100&h=100&fit=crop",
    },
  ];

  const newArrivals = [
    {
      name: "Studio Headphones",
      price: "$99.99",
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100&h=100&fit=crop",
    },
    {
      name: "Mechanical Keyboard",
      price: "$299.99",
      image:
        "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=100&h=100&fit=crop",
    },
    {
      name: "Premium T-Shirt",
      price: "$24.99",
      image:
        "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=100&h=100&fit=crop",
    },
  ];

  const features = [
    {
      icon: <Zap className="w-6 h-6 text-[#D4FF00]" />,
      title: "Fast Delivery",
      desc: "Same-day on select items",
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-[#D4FF00]" />,
      title: "Secure Payments",
      desc: "100% encrypted checkout",
    },
    {
      icon: <Tag className="w-6 h-6 text-[#D4FF00]" />,
      title: "Best Prices",
      desc: "Price-match guarantee",
    },
  ];

  // How many products belong to a given category slug (only meaningful once productsData is loaded)
  const countInCategory = (slug) =>
    productsData.filter((p) => p.category === slug).length;

  const goToCategory = (slug) => {
    navigate(`/main/products?category=${encodeURIComponent(slug)}`);
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white font-sans selection:bg-[#D4FF00] selection:text-black">
      {/* Hero Section */}
      <section className="px-4 sm:px-6 md:px-8 pt-8 md:pt-12 pb-12 md:pb-20">
        <div className="max-w-7xl mx-auto p-6 sm:p-8 md:p-12 rounded-[24px] sm:rounded-[32px] md:rounded-[48px] bg-white/[0.02] border border-white/10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#D4FF00]/5 to-transparent pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row justify-between gap-8 lg:gap-12">
            <div className="max-w-xl">
              <p className="text-[#D4FF00] font-semibold tracking-widest text-xs mb-3 md:mb-4 uppercase">
                Good Morning 👋
              </p>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 leading-tight">
                Welcome back,
                <br />
                <span className="text-[#D4FF00]">{loggedUser.name}!</span>
              </h1>
              <p className="text-gray-400 text-base md:text-lg mb-6 md:mb-8 leading-relaxed">
                Discover today's picks — hand-curated products across
                electronics, fashion, and more.
              </p>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
                <button
                  onClick={() => {
                    navigate("/main/products");
                  }}
                  className="bg-[#D4FF00] cursor-pointer hover:bg-[#b8de00] text-black font-bold py-3.5 md:py-4 px-6 md:px-8 rounded-2xl flex items-center justify-center gap-2 transition-all hover:scale-105 text-sm md:text-base"
                >
                  Shop Now <ArrowRight className="w-5 h-5" />
                </button>
                <button
                  onClick={() => {
                    navigate("/main/products");
                  }}
                  className="bg-white/5 border cursor-pointer border-white/10 hover:bg-white/10 text-white font-bold py-3.5 md:py-4 px-6 md:px-8 rounded-2xl transition-all text-sm md:text-base"
                >
                  View All Products
                </button>
              </div>
            </div>

            <div className="flex flex-row lg:flex-col gap-4 shrink-0">
              <div className="flex-1 lg:flex-none bg-[#D4FF00]/10 border border-[#D4FF00]/20 p-5 md:p-6 rounded-3xl">
                <div className="text-2xl md:text-3xl font-bold text-[#D4FF00]">
                  20+
                </div>
                <div className="text-xs md:text-sm text-gray-500 uppercase tracking-wider">
                  Products Available
                </div>
              </div>
              <div className="flex-1 lg:flex-none bg-white/5 border border-white/10 p-5 md:p-6 rounded-3xl">
                <div className="text-2xl md:text-3xl font-bold text-white">
                  Free
                </div>
                <div className="text-xs md:text-sm text-gray-500 uppercase tracking-wider">
                  Delivery on ₹999+
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Stats Grid */}
        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mt-6 md:mt-8">
          {stats.map((stat, i) => (
            <div
              key={i}
              className="p-4 sm:p-6 rounded-2xl sm:rounded-3xl bg-white/5 border border-white/10 flex items-center gap-3 sm:gap-4 hover:bg-white/10 transition-all"
            >
              <div className="p-2.5 sm:p-3 bg-white/5 rounded-xl sm:rounded-2xl shrink-0">
                {stat.icon}
              </div>
              <div className="min-w-0">
                <div className="text-xl sm:text-2xl font-bold truncate">
                  {stat.value}
                </div>
                <div className="text-xs font-semibold text-white/80 truncate">
                  {stat.label}
                </div>
                <div className="text-[10px] text-gray-500 uppercase tracking-tighter truncate">
                  {stat.sub}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Shop by Category */}
      <section className="px-4 sm:px-6 md:px-8 py-10 md:py-16">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-6 md:mb-8 px-1 sm:px-4">
            <h2 className="text-2xl sm:text-3xl font-bold">Shop by Category</h2>
            <button
              onClick={() => {
                navigate("/main/products");
              }}
              className="text-[#D4FF00] cursor-pointer font-semibold flex items-center gap-1 sm:gap-2 hover:underline text-sm sm:text-base whitespace-nowrap"
            >
              View All <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
            {categoriesLoading
              ? // Simple skeletons while categories load
                Array.from({ length: 8 }).map((_, i) => (
                  <div
                    key={i}
                    className="p-5 sm:p-6 md:p-8 rounded-2xl sm:rounded-[32px] bg-white/5 border border-white/10 animate-pulse h-[120px] sm:h-[150px]"
                  />
                ))
              : categories.slice(0, 8).map((cat) => (
                  <button
                    key={cat.slug}
                    onClick={() => goToCategory(cat.slug)}
                    className="p-5 sm:p-6 md:p-8 rounded-2xl sm:rounded-[32px] bg-white/5 border border-white/10 hover:bg-white/10 hover:border-[#D4FF00]/30 transition-all text-center group cursor-pointer"
                  >
                    <div className="text-3xl sm:text-4xl mb-3 sm:mb-4 group-hover:scale-110 transition-transform">
                      📦
                    </div>
                    <h3 className="text-base sm:text-lg font-bold mb-1 truncate">
                      {cat.name}
                    </h3>
                    <p className="text-gray-500 text-xs sm:text-sm">
                      {productsData.length > 0
                        ? `${countInCategory(cat.slug)} items`
                        : "Explore"}
                    </p>
                  </button>
                ))}
          </div>
        </div>
      </section>

      {/* Lists Section */}
      <section className="px-4 sm:px-6 md:px-8 py-10 md:py-16">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-6 md:gap-8">
          {/* Top Rated */}
          <div className="p-6 sm:p-8 md:p-10 rounded-[24px] sm:rounded-[32px] md:rounded-[40px] bg-white/[0.01] border border-white/10">
            <div className="flex items-center justify-between mb-6 md:mb-8">
              <h2 className="text-xl sm:text-2xl font-bold flex items-center gap-2 sm:gap-3">
                <Star className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-400 fill-yellow-400" />{" "}
                Top Rated
              </h2>
              <button onClick={()=>navigate('/main/products')} className="cursor-pointer text-[#D4FF00] text-xs sm:text-sm font-semibold flex items-center gap-1 hover:underline whitespace-nowrap">
                See all <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-3 sm:space-y-4">
              {topRated.map((p, i) => (
                <div
                  key={i}
                  className="p-3 sm:p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between hover:bg-white/10 transition-colors group"
                >
                  <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                    <img
                      src={p.image}
                      alt={p.name}
                      className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl object-cover grayscale group-hover:grayscale-0 transition-all shrink-0"
                    />
                    <div className="min-w-0">
                      <div className="font-bold text-sm sm:text-base truncate">
                        {p.name}
                      </div>
                      <div className="text-[#D4FF00] font-semibold text-sm sm:text-base">
                        {p.price}
                      </div>
                    </div>
                  </div>
                  <button className="p-2.5 sm:p-3 bg-white/5 rounded-xl text-[#D4FF00] hover:bg-[#D4FF00] hover:text-black transition-all shrink-0">
                    <ShoppingCart className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* New Arrivals */}
          <div className="p-6 sm:p-8 md:p-10 rounded-[24px] sm:rounded-[32px] md:rounded-[40px] bg-white/[0.01] border border-white/10">
            <div className="flex items-center justify-between mb-6 md:mb-8">
              <h2 className="text-xl sm:text-2xl font-bold flex items-center gap-2 sm:gap-3">
                <Zap className="w-5 h-5 sm:w-6 sm:h-6 text-[#D4FF00]" /> New
                Arrivals
              </h2>
              <button onClick={()=>navigate('/main/products')} className="cursor-pointer text-[#D4FF00] text-xs sm:text-sm font-semibold flex items-center gap-1 hover:underline whitespace-nowrap">
                See all <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-3 sm:space-y-4">
              {newArrivals.map((p, i) => (
                <div
                  key={i}
                  className="p-3 sm:p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between hover:bg-white/10 transition-colors group"
                >
                  <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                    <img
                      src={p.image}
                      alt={p.name}
                      className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl object-cover grayscale group-hover:grayscale-0 transition-all shrink-0"
                    />
                    <div className="min-w-0">
                      <div className="font-bold text-sm sm:text-base truncate">
                        {p.name}
                      </div>
                      <div className="text-[#D4FF00] font-semibold text-sm sm:text-base">
                        {p.price}
                      </div>
                    </div>
                  </div>
                  <button className="p-2.5 sm:p-3 bg-white/5 rounded-xl text-[#D4FF00] hover:bg-[#D4FF00] hover:text-black transition-all shrink-0">
                    <ShoppingCart className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Feature Banners */}
      <section className="px-4 sm:px-6 md:px-8 py-10 md:py-16">
        <div className="max-w-7xl mx-auto grid sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
          {features.map((f, i) => (
            <div
              key={i}
              className="p-6 sm:p-8 rounded-3xl border border-white/10 bg-white/[0.02] flex items-start gap-4"
            >
              <div className="p-2.5 sm:p-3 bg-[#D4FF00]/10 rounded-2xl shrink-0">
                {f.icon}
              </div>
              <div>
                <h3 className="font-bold text-base sm:text-lg">{f.title}</h3>
                <p className="text-gray-500 text-xs sm:text-sm">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-8 sm:py-12 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col items-center gap-4">
          <div className="text-[#D4FF00] font-bold text-lg sm:text-xl">
            SkyMart
          </div>
          <p className="text-gray-600 text-xs sm:text-sm text-center">
            © 2025 SkyMart • Built with React
          </p>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;

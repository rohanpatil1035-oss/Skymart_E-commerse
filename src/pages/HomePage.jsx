import React, { useContext } from "react";
import { MyStore } from "../context/MyContext";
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
  let { loggedUser,cartItems } = useContext(MyStore);
  let navigate = useNavigate();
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
      value: "$0.00",
      sub: "Ready to checkout",
    },
    {
      icon: <Star className="w-5 h-5 text-[#D4FF00]" />,
      label: "Top Products",
      value: "5",
      sub: "Highly rated",
    },
    {
      icon: <Grid className="w-5 h-5 text-[#D4FF00]" />,
      label: "Categories",
      value: "6",
      sub: "To explore",
    },
  ];

  const categories = [
    { name: "Electronics", count: 17, icon: "💻" },
    { name: "Clothing", count: 2, icon: "📦" },
    { name: "Furniture", count: 3, icon: "📦" },
    { name: "Home", count: 14, icon: "📦" },
    { name: "Sports", count: 8, icon: "📦" },
    { name: "Accessories", count: 6, icon: "📦" },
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

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white font-sans selection:bg-[#D4FF00] selection:text-black">
      {/* Hero Section */}
      <section className="px-8 pt-12 pb-20">
        <div className="max-w-7xl mx-auto p-12 rounded-[48px] bg-white/[0.02] border border-white/10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#D4FF00]/5 to-transparent pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row justify-between gap-12">
            <div className="max-w-xl">
              <p className="text-[#D4FF00] font-semibold tracking-widest text-xs mb-4 uppercase">
                Good Morning 👋
              </p>
              <h1 className="text-6xl font-bold mb-6 leading-tight">
                Welcome back,
                <br />
                <span className="text-[#D4FF00]">{loggedUser.name}!</span>
              </h1>
              <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                Discover today's picks — hand-curated products across
                electronics, fashion, and more.
              </p>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => {
                    navigate("/main/products");
                  }}
                  className="bg-[#D4FF00] cursor-pointer hover:bg-[#b8de00] text-black font-bold py-4 px-8 rounded-2xl flex items-center gap-2 transition-all hover:scale-105"
                >
                  Shop Now <ArrowRight className="w-5 h-5" />
                </button>
                <button
                  onClick={() => {
                    navigate("/main/products");
                  }}
                  className="bg-white/5 border cursor-pointer border-white/10 hover:bg-white/10 text-white font-bold py-4 px-8 rounded-2xl transition-all"
                >
                  View All Products
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <div className="bg-[#D4FF00]/10 border border-[#D4FF00]/20 p-6 rounded-3xl">
                <div className="text-3xl font-bold text-[#D4FF00]">20+</div>
                <div className="text-sm text-gray-500 uppercase tracking-wider">
                  Products Available
                </div>
              </div>
              <div className="bg-white/5 border border-white/10 p-6 rounded-3xl">
                <div className="text-3xl font-bold text-white">Free</div>
                <div className="text-sm text-gray-500 uppercase tracking-wider">
                  Delivery on ₹999+
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Stats Grid */}
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
          {stats.map((stat, i) => (
            <div
              key={i}
              className="p-6 rounded-3xl bg-white/5 border border-white/10 flex items-center gap-4 hover:bg-white/10 transition-all"
            >
              <div className="p-3 bg-white/5 rounded-2xl">{stat.icon}</div>
              <div>
                <div className="text-2xl font-bold">{stat.value}</div>
                <div className="text-xs font-semibold text-white/80">
                  {stat.label}
                </div>
                <div className="text-[10px] text-gray-500 uppercase tracking-tighter">
                  {stat.sub}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Shop by Category */}
      <section className="px-8 py-16">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8 px-4">
            <h2 className="text-3xl font-bold">Shop by Category</h2>
            <button onClick={()=>{
              navigate('/main/products')
            }} className="text-[#D4FF00] cursor-pointer font-semibold flex items-center gap-2 hover:underline">
              View All <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {categories.map((cat, i) => (
              <div
                key={i}
                className="p-8 rounded-[32px] bg-white/5 border border-white/10 hover:bg-white/10 hover:border-[#D4FF00]/30 transition-all text-center group cursor-pointer"
              >
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">
                  {cat.icon}
                </div>
                <h3 className="text-lg font-bold mb-1">{cat.name}</h3>
                <p className="text-gray-500 text-sm">{cat.count} items</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lists Section */}
      <section className="px-8 py-16">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-8">
          {/* Top Rated */}
          <div className="p-10 rounded-[40px] bg-white/[0.01] border border-white/10">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold flex items-center gap-3">
                <Star className="w-6 h-6 text-yellow-400 fill-yellow-400" /> Top
                Rated
              </h2>
              <button className="text-[#D4FF00] text-sm font-semibold flex items-center gap-1 hover:underline">
                See all <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-4">
              {topRated.map((p, i) => (
                <div
                  key={i}
                  className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between hover:bg-white/10 transition-colors group"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={p.image}
                      alt={p.name}
                      className="w-12 h-12 rounded-xl object-cover grayscale group-hover:grayscale-0 transition-all"
                    />
                    <div>
                      <div className="font-bold">{p.name}</div>
                      <div className="text-[#D4FF00] font-semibold">
                        {p.price}
                      </div>
                    </div>
                  </div>
                  <button className="p-3 bg-white/5 rounded-xl text-[#D4FF00] hover:bg-[#D4FF00] hover:text-black transition-all">
                    <ShoppingCart className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* New Arrivals */}
          <div className="p-10 rounded-[40px] bg-white/[0.01] border border-white/10">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold flex items-center gap-3">
                <Zap className="w-6 h-6 text-[#D4FF00]" /> New Arrivals
              </h2>
              <button className="text-[#D4FF00] text-sm font-semibold flex items-center gap-1 hover:underline">
                See all <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-4">
              {newArrivals.map((p, i) => (
                <div
                  key={i}
                  className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between hover:bg-white/10 transition-colors group"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={p.image}
                      alt={p.name}
                      className="w-12 h-12 rounded-xl object-cover grayscale group-hover:grayscale-0 transition-all"
                    />
                    <div>
                      <div className="font-bold">{p.name}</div>
                      <div className="text-[#D4FF00] font-semibold">
                        {p.price}
                      </div>
                    </div>
                  </div>
                  <button className="p-3 bg-white/5 rounded-xl text-[#D4FF00] hover:bg-[#D4FF00] hover:text-black transition-all">
                    <ShoppingCart className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Feature Banners */}
      <section className="px-8 py-16">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <div
              key={i}
              className="p-8 rounded-3xl border border-white/10 bg-white/[0.02] flex items-start gap-4"
            >
              <div className="p-3 bg-[#D4FF00]/10 rounded-2xl">{f.icon}</div>
              <div>
                <h3 className="font-bold text-lg">{f.title}</h3>
                <p className="text-gray-500 text-sm">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-12 px-8">
        <div className="max-w-7xl mx-auto flex flex-col items-center gap-4">
          <div className="text-[#D4FF00] font-bold text-xl">SkyMart</div>
          <p className="text-gray-600 text-sm text-center">
            © 2025 SkyMart • Built with React + Redux + TanStack Query
          </p>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;

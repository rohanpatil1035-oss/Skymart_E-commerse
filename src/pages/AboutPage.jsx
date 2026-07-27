import React, { useContext } from "react";
import {
  Zap,
  ShoppingBag,
  Users,
  Star,
  Truck,
  Shield,
  FastForward,
  Heart,
  Award,
  ArrowRight,
} from "lucide-react";
import { Navigate, Outlet, useNavigate } from "react-router";

const About = () => {
  let navigate = useNavigate()
  const stats = [
    {
      icon: <ShoppingBag className="w-5 h-5 text-[#D4FF00]" />,
      value: "20K+",
      label: "Products",
    },
    {
      icon: <Users className="w-5 h-5 text-[#D4FF00]" />,
      value: "50K+",
      label: "Happy Customers",
    },
    {
      icon: <Star className="w-5 h-5 text-[#D4FF00]" />,
      value: "4.9",
      label: "Avg. Rating",
    },
    {
      icon: <Truck className="w-5 h-5 text-[#D4FF00]" />,
      value: "99%",
      label: "On-time Delivery",
    },
  ];

  const values = [
    {
      icon: <Shield className="w-5 h-5 text-[#D4FF00]" />,
      title: "Trust",
      description:
        "Every product is verified for quality and authenticity before listing on our marketplace.",
    },
    {
      icon: <FastForward className="w-5 h-5 text-[#D4FF00]" />,
      title: "Speed",
      description:
        "We obsess over delivery times so your orders arrive exactly when promised, if not sooner.",
    },
    {
      icon: <Heart className="w-5 h-5 text-[#D4FF00]" />,
      title: "Community",
      description:
        "Built around real customer feedback, not just business metrics. We listen to our users.",
    },
    {
      icon: <Award className="w-5 h-5 text-[#D4FF00]" />,
      title: "Quality",
      description:
        "We curate the best — no filler, no junk, just great products that last and provide value.",
    },
  ];

  const team = [
    {
      name: "Aryan Shah",
      role: "Founder & CEO",
      color: "bg-[#D4FF00]",
      text: "black",
    },
    {
      name: "Priya Mehta",
      role: "Head of Product",
      color: "bg-blue-500",
      text: "white",
    },
    {
      name: "Rohan Verma",
      role: "Lead Engineer",
      color: "bg-purple-500",
      text: "white",
    },
    {
      name: "Sneha Kapoor",
      role: "Design Director",
      color: "bg-rose-500",
      text: "white",
    },
  ];

  return (
    <div>
      <Outlet/>
      <div className="min-h-screen bg-[#0A0A0A] text-white font-sans selection:bg-[#D4FF00] selection:text-black">
        {/* Hero Section */}
        <section className="pt-24 pb-16 px-8 text-center relative overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#D4FF00]/5 rounded-full blur-[120px]" />

          <div className="relative z-10">
            <div className="inline-flex items-center justify-center p-4 bg-[#D4FF00] rounded-3xl mb-8 shadow-[0_0_40px_rgba(212,255,0,0.2)]">
              <Zap className="w-10 h-10 text-black fill-black" />
            </div>

            <h1 className="text-6xl md:text-7xl font-bold tracking-tight mb-6">
              About <span className="text-[#D4FF00]">SkyMart</span>
            </h1>

            <p className="max-w-2xl mx-auto text-gray-400 text-lg leading-relaxed">
              SkyMart is a next-generation e-commerce platform built to make
              online shopping fast, fair, and enjoyable — for everyone.
            </p>
          </div>

          {/* Stats Grid */}
          <div className="max-w-6xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-4 mt-20">
            {stats.map((stat, i) => (
              <div
                key={i}
                className="p-8 rounded-[32px] bg-white/5 border border-white/10 backdrop-blur-xl hover:bg-white/10 transition-all group"
              >
                <div className="mb-4 flex justify-center">{stat.icon}</div>
                <div className="text-4xl font-bold mb-1 group-hover:scale-110 transition-transform duration-300">
                  {stat.value}
                </div>
                <div className="text-xs font-semibold text-gray-500 uppercase tracking-widest">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Our Story Section */}
        <section className="px-8 py-20">
          <div className="max-w-6xl mx-auto p-12 rounded-[48px] bg-white/[0.02] border border-white/10 relative overflow-hidden">
            <div className="relative z-10 grid lg:grid-cols-2 gap-12">
              <div>
                <h2 className="text-3xl font-bold mb-6">Our Story</h2>
                <p className="text-gray-400 leading-relaxed mb-6">
                  SkyMart started in 2022 as a small side project — two
                  engineers tired of bloated, slow e-commerce experiences. We
                  asked ourselves:{" "}
                  <span className="text-[#D4FF00] italic">
                    what if shopping online was actually enjoyable?
                  </span>
                </p>
              </div>
              <div className="flex flex-col justify-center">
                <p className="text-gray-400 leading-relaxed">
                  Three years later, SkyMart serves over 50,000 customers across
                  the country. We stock electronics, fashion, jewelry, and
                  everyday essentials — all at prices that don't require a
                  second mortgage.
                </p>
                <p className="text-gray-400 leading-relaxed mt-4">
                  We're still the same team at heart: obsessed with speed,
                  transparency, and making you feel good about every purchase
                  you make here.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="px-8 py-20 bg-white/[0.01]">
          <div className="max-w-6xl mx-auto text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">What We Stand For</h2>
          </div>

          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6">
            {values.map((value, i) => (
              <div
                key={i}
                className="p-10 rounded-[32px] bg-white/5 border border-white/10 flex items-start gap-6 hover:border-[#D4FF00]/30 transition-colors"
              >
                <div className="p-3 bg-[#D4FF00]/10 rounded-2xl">
                  {value.icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">{value.title}</h3>
                  <p className="text-gray-400 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Team Section */}
        <section className="px-8 py-32 text-center">
          <h2 className="text-4xl font-bold mb-20">Meet the Team</h2>

          <div className="max-w-6xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, i) => (
              <div key={i} className="flex flex-col items-center">
                <div
                  className={`w-32 h-32 rounded-full ${member.color} flex items-center justify-center text-4xl font-bold text-${member.text} mb-6 shadow-xl`}
                >
                  {member.name.charAt(0)}
                </div>
                <h3 className="text-xl font-bold">{member.name}</h3>
                <p className="text-gray-500 font-medium text-sm mt-1">
                  {member.role}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Final CTA */}
        <section className="px-8 pb-32">
          <div className="max-w-4xl mx-auto p-16 rounded-[48px] bg-gradient-to-b from-[#D4FF00]/10 to-transparent border border-[#D4FF00]/20 text-center">
            <h2 className="text-4xl font-bold mb-6">Ready to shop?</h2>
            <p className="text-gray-400 mb-10 text-lg">
              Explore thousands of products at unbeatable prices. Fast shipping,
              guaranteed quality.
            </p>
            <button onClick={()=>{
              navigate('/main/products')
            }} className="bg-[#D4FF00] hover:bg-[#b8de00] text-black font-bold py-5 px-10 rounded-2xl flex items-center justify-center gap-3 mx-auto transition-all hover:scale-105 active:scale-95 group">
              Browse Products{" "}
              <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-white/5 py-12 px-8">
          <div className="max-w-6xl mx-auto flex flex-col md:row justify-between items-center gap-8">
            <div>
              <div className="text-2xl font-bold mb-2">SkyMart</div>
              <p className="text-gray-600 text-sm">
                © 2025 SkyMart • Built with React + Redux + TanStack Query
              </p>
            </div>
            <div className="flex gap-8 text-sm text-gray-400">
              <p className="hover:text-white transition-colors">
                Privacy Policy
              </p>
              <p className="hover:text-white transition-colors">
                Terms of Service
              </p>
              <p onClick={()=>{
                navigate('/main/contact')
                
              }} className="hover:text-white transition-colors">
                Contact
              </p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default About;

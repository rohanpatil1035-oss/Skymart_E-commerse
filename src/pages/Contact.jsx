import React from "react";
import {
  Zap,
  Mail,
  Phone,
  MapPin,
  Clock,
  User,
  MessageSquare,
  Send,
} from "lucide-react";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";

const Contact = () => {
  let navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // wire up to your form handler / API call here
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white font-sans">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        {/* Header */}
        <div className="flex items-center justify-center gap-2 mb-6">
          <div className="bg-[#D4FF00] p-2 rounded-xl">
            <Zap className="w-5 h-5 text-black fill-black" />
          </div>
          <span className="text-xl sm:text-2xl font-font1 font-bold tracking-tight">
            Sky<span className="text-[#D4FF00]">Mart</span>
          </span>
        </div>

        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <p className="text-[#C8F400] font-semibold tracking-widest font-font2 text-[13px] sm:text-[14px] mb-4 uppercase">
            Get In Touch
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F7F7F7] leading-tight mb-4">
            We'd love to hear
            <br className="hidden sm:block" /> from <span className="text-[#C8F400]">you.</span>
          </h1>
          <p className="text-[#707070] text-[15px] sm:text-[16.3px] tracking-wide">
            Questions, feedback, or just want to say hi? Our team usually
            replies within a few hours.
          </p>
        </div>

        {/* Content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-8">
          {/* Left - Contact info */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            {[
              {
                icon: Mail,
                label: "Email us",
                value: "support@skymart.com",
              },
              {
                icon: Phone,
                label: "Call us",
                value: "+1 (555) 234-8890",
              },
              {
                icon: MapPin,
                label: "Visit us",
                value: "148 Commerce St, Austin, TX",
              },
              {
                icon: Clock,
                label: "Support hours",
                value: "Mon–Fri, 9am – 6pm CST",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="flex items-start gap-4 p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl"
              >
                <div className="bg-[#1D1D1D] border border-[#343434] p-2.5 rounded-xl shrink-0">
                  <item.icon className="w-4.5 h-4.5 text-[#D4FF00]" />
                </div>
                <div>
                  <p className="text-[13px] font-semibold tracking-wide text-[#6B6C6A] uppercase mb-1">
                    {item.label}
                  </p>
                  <p className="text-[15px] text-[#F7F7F7] font-medium">
                    {item.value}
                  </p>
                </div>
              </div>
            ))}

            {/* Stats to echo the hero band on Login */}
            <div className="grid grid-cols-3 gap-3 mt-2">
              {[
                { label: "Avg. reply", value: "<3h" },
                { label: "Support team", value: "24/7" },
                { label: "Satisfaction", value: "4.9★" },
              ].map((stat, i) => (
                <div
                  key={i}
                  className="border border-white/10 bg-white/5 rounded-2xl px-3 py-3.5 text-center"
                >
                  <div className="text-[18px] font-bold text-[#C8F400]">
                    {stat.value}
                  </div>
                  <div className="text-[12px] font-sans font-semibold tracking-tighter text-[#6B6C6A]">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Contact form */}
          <div className="lg:col-span-3 relative overflow-hidden p-6 sm:p-8 rounded-4xl bg-[#111111] border border-[#292929]">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#D4FF00]/5 blur-[120px] pointer-events-none" />

            <div className="relative z-10">
              <div className="mb-7">
                <h2 className="text-xl sm:text-2xl font-bold mb-1">
                  Send a message
                </h2>
                <p className="text-gray-500 text-sm sm:text-[15px]">
                  Fill out the form and we'll get back to you shortly
                </p>
              </div>

              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                    <input
                      type="text"
                      placeholder="Full name"
                      className="w-full bg-[#1D1D1D] border border-[#343434] rounded-2xl py-2.5 pl-12 pr-4 outline-none focus:border-[#C8F400]/50 transition-colors placeholder:text-[#616161]"
                    />
                  </div>

                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                    <input
                      type="email"
                      placeholder="Email address"
                      className="w-full bg-[#1D1D1D] border border-[#343434] rounded-2xl py-2.5 pl-12 pr-4 outline-none focus:border-[#C8F400]/50 transition-colors placeholder:text-[#616161]"
                    />
                  </div>
                </div>

                <div className="relative">
                  <MessageSquare className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                  <input
                    type="text"
                    placeholder="Subject"
                    className="w-full bg-[#1D1D1D] border border-[#343434] rounded-2xl py-2.5 pl-12 pr-4 outline-none focus:border-[#C8F400]/50 transition-colors placeholder:text-[#616161]"
                  />
                </div>

                <div className="relative">
                  <textarea
                    placeholder="How can we help?"
                    rows={5}
                    className="w-full bg-[#1D1D1D] border border-[#343434] rounded-2xl py-3 px-4 outline-none focus:border-[#C8F400]/50 transition-colors placeholder:text-[#616161] resize-none"
                  />
                </div>

                <button onClick={()=>{
                    toast.success("message sent successfully")
                    
                }}
                  type="submit"
                  className="w-full cursor-pointer bg-[#D4FF00] hover:bg-[#b8de00] text-black font-bold py-3 rounded-2xl flex items-center justify-center gap-2 transition-all group mt-1"
                >
                  Send message{" "}
                  <Send className="w-4.5 h-4.5 group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
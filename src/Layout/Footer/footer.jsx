import React from "react";
import { Instagram, Facebook, Youtube } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-[#0f1111] text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-20 py-10">

        
        <div className="flex flex-col lg:flex-row justify-between gap-6">

          
          <div className="flex items-center gap-3 text-white">
            <span className="text-xl font-semibold">3legant.</span>
            <span className="hidden sm:inline-block text-gray-500">|</span>
            <span className="text-sm text-gray-400">
              Gift & Decoration Store
            </span>
          </div>

          
          <nav className="flex flex-wrap gap-6 text-sm">
            {["Home", "Shop", "Product", "Blog", "Contact Us"].map(
              (item, index) => (
                <a
                  key={index}
                  href="#"
                  className="hover:text-white transition"
                >
                  {item}
                </a>
              )
            )}
          </nav>
        </div>

      
        <div className="border-t border-gray-800 my-6" />

       
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs">

          {/* Left text */}
          <div className="flex flex-wrap items-center gap-4">
            <span>© 2023 3legant. All rights reserved</span>
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Use</a>
          </div>

          {/* Social icons */}
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-white">
              <Instagram size={16} />
            </a>
            <a href="#" className="hover:text-white">
              <Facebook size={16} />
            </a>
            <a href="#" className="hover:text-white">
              <Youtube size={16} />
            </a>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;

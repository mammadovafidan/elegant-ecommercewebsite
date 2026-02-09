import React, { useState, useEffect } from "react";
import { TicketPercent, X, Search, User, ShoppingBag, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom"

const Header = () => {
  const [showBanner, setShowBanner] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const user = localStorage.getItem("user");
    setIsLoggedIn(!!user);
  }, []);

  const handleUserClick = () => {
    if (isLoggedIn) {
      localStoarge.removeItem("user");
      setIsLoggedIn(false);
      navigate("/");
    } else {
      navigate("/login");
    }
  }

  return (
    <header className="w-full">
      {/* BANNER  */}

      {showBanner && (
        <div className="w-full bg-gray-100 text-gray-900 text-sm">
          <div className="max-w-360 mx-auto px-4 py-2 flex items-center justify-center relative">
            <div className="flex items-center gap-2 flex-wrap justify-center text-center">
              <TicketPercent size={16} />
              <span className="font-medium">
                30% off storewide — Limited time!
              </span>
              <a
                href="#"
                className="text-blue-600 font-semibold hover:underline whitespace-nowrap"
              >
                Shop Now →
              </a>
            </div>

            <button
              onClick={() => setShowBanner(false)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-600 hover:text-black"
              aria-label="Close banner"
            >
              <X size={16} />
            </button>
          </div>
        </div>
      )}

      {/*  MAIN HEADER  */}
      <div className="w-full bg-white">
        <div
          className="
            max-w-360
            h-15
            mx-auto
            px-40
            flex
            items-center
            justify-between
          "
        >
          {/* Logo */}
          <div className="text-xl font-bold">
            3legant.
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex gap-8 text-sm font-medium">
            <a href="#" className="text-gray-600 hover:text-black">
              Home
            </a>
            <a href="#" className="text-gray-600 hover:text-black">
              Shop
            </a>
            <a href="#" className="text-gray-600 hover:text-black">
              Product
            </a>
            <a href="#" className="text-gray-600 hover:text-black">
              Contact Us
            </a>
          </nav>

          {/* Icons */}
          <div className="flex items-center gap-4">
            <Search size={20} className="cursor-pointer" />

            <button onClick={handleUserClick}>
              {isLoggedIn ? (
                <LogOut size={20} />
              ) : (
                <User size={20} />
              )}

            </button >

            <div className="relative cursor-pointer">
              <ShoppingBag size={20} />
              <span className="absolute -top-2 -right-2 bg-black text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">
                0
              </span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

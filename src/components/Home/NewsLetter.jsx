import React, { useState } from "react";
import { Mail } from "lucide-react";

const NewsletterSection = () => {
  const [email, setEmail] = useState("");

  return (
    <section className="mt-20">
     
      <div className="grid grid-cols-1 grid-rows-1 w-full h-80 md:h-[360px] overflow-hidden">
        
     
        <img 
          src="/newsletterback.png" 
          alt="Background" 
          className="col-start-1 row-start-1 w-full h-full object-cover"
        />

        <div className="col-start-1 row-start-1 flex flex-col items-center justify-center text-center px-4 self-center justify-self-center">
          <h2 className="text-2xl md:text-4xl font-semibold mb-2 text-black">
            Join Our Newsletter
          </h2>
          <p className="text-gray-600 mb-8 text-sm md:text-base">
            Sign up for deals, new products and promotions
          </p>

          <form className="w-full max-w-md">
            <div className="flex items-center gap-3 border-b border-gray-400 py-2 focus-within:border-black transition-colors">
              <Mail className="text-gray-400 shrink-0" size={20} />
              <input
                type="email"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 bg-transparent outline-none text-sm"
              />
              <button type="submit" className="text-sm font-medium text-gray-500 hover:text-black cursor-pointer">
                Signup
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default NewsletterSection;


import { MoveRight } from "lucide-react";
import React from "react";
import { Link } from "react-router-dom";

const BannerGrid = () => {
  return (
    <section className="mt-12 px-4 sm:px-6 lg:px-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* LEFT - Living Room */}
        <div className="bg-[#F5F5F5] p-6 flex flex-col justify-between">
          <div>
            <h5 className="text-xl sm:text-2xl font-medium">Living Room</h5>
            <Link
              to="/shop"
              className="inline-flex items-center gap-1 text-sm font-medium mt-2 border-b border-black w-fit"
            >
              Shop Now   <MoveRight size={16} strokeWidth={1.5}/>
            </Link>
          </div>

          <div className="flex justify-center mt-6">
            <img
              src="/living-room.png"
              alt="chair"
              className="w-3/5 object-contain"
            />
          </div>
        </div>

        {/* RIGHT */}
        <div className="grid grid-rows-2 gap-6">

          {/* Bedroom */}
          <div className="bg-[#F5F5F5] p-6 flex justify-between items-center">
            <div>
              <h5 className="text-xl sm:text-2xl font-medium">Bedroom</h5>
              <Link
                to="/shop"
                className="inline-flex items-center gap-1 text-sm font-medium mt-2 border-b border-black w-fit"
              >
                Shop Now  <MoveRight size={16} strokeWidth={1.5} />
              </Link>
            </div>

            <img
              src="/bedroom.png"
              alt="drawer"
              className="w-2/5 object-contain"
            />
          </div>

          {/* Kitchen */}
          <div className="bg-[#F5F5F5] p-6 flex justify-between items-center">
            <div>
              <h5 className="text-xl sm:text-2xl font-medium">Kitchen</h5>
              <Link
                to="/shop"
                className="inline-flex items-center gap-1 text-sm font-medium mt-2 border-b border-black w-fit"
              >
                Shop Now  <MoveRight size={16} strokeWidth={1.5}  />
              </Link>
            </div>

            <img
              src="/kitchen.png"
              alt="toaster"
              className="w-2/5 object-contain"
            />
          </div>

        </div>
      </div>
    </section>
  );
};

export default BannerGrid;


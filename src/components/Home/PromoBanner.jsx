import { MoveRight } from "lucide-react";
import React from "react";

const PromoBanner = () => {
    return (
        <section className="mt-16 px-4 sm:px-6 lg:px-20">
            <div className="max-w-7xl mx-auto bg-[#F5F5F5] grid grid-cols-1 md:grid-cols-2">

                {/* Image */}
                <div className="w-full h-full">
                    <img
                        src="/promo-sofa.png"
                        alt="Promo sofa"
                        className="w-full h-full object-cover"
                    />
                </div>

                {/* Content */}
                <div className="p-8 sm:p-12 flex flex-col justify-center gap-4">
                    <span className="text-sm text-blue-600 font-medium">
                        SALE UP TO 35% OFF
                    </span>

                    <h2 className="text-2xl sm:text-3xl font-semibold">
                        HUNDREDS of <br /> New lower prices!
                    </h2>

                    <p className="text-gray-600 text-sm sm:text-base">
                        It's more affordable than ever to give every
                        room in your home a stylish makeover
                    </p>

                    <button className="flex items-center gap-1 w-fit border-b border-black font-medium text-sm">
                        Shop Now
                        <MoveRight size={16} strokeWidth={1.5} />
                    </button>

                </div>

            </div>
        </section>
    );
};

export default PromoBanner;

import React, { useState } from "react";

const images = [
  "/heroimage.png",
  "/sofa.jpg",
];

const HeroSection = () => {
  const [current, setCurrent] = useState(0);

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="w-full px-4 sm:px-6 lg:px-20">

      <div className="relative w-full h-[50vh] sm:h-[60vh] md:h-[75vh] overflow-hidden">
        <img
          src={images[current]}
          alt="Hero"
          className="w-full h-full object-cover transition-all duration-500"
        />

        <button
          onClick={prevSlide}
          className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2
             w-10 h-10 sm:w-12 sm:h-12
             bg-white/80 hover:bg-white
             rounded-full text-xl
             flex items-center justify-center"
        >
          ‹
        </button>

        <button
          onClick={nextSlide}
          className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2
             w-10 h-10 sm:w-12 sm:h-12
             bg-white/80 hover:bg-white
             rounded-full text-xl
             flex items-center justify-center"
        >
          ›
        </button>

      </div>


      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 md:py-14 grid md:grid-cols-2 gap-6 md:gap-8">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
          Simply Unique.<br />Simply Better.
        </h1>

        <p className="text-gray-600 text-base sm:text-lg">
          Elegant is a gift & decorations store based in HCMC, Vietnam.
          Est since 2019.
        </p>
      </div>
    </section>
  );
};

export default HeroSection;

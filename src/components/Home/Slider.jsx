import React, { useState, useEffect } from "react";
import { Heart, ChevronLeft, ChevronRight, MoveRight } from "lucide-react";
import { FaStar } from "react-icons/fa";

const products = [
  {
    id: 1,
    name: "Loveseat Sofa",
    price: "$199.00",
    oldPrice: "$400.00",
    image: "/sofa.png",
    rating: 5,
  },
  {
    id: 2,
    name: "Table Lamp",
    price: "$24.99",
    image: "/lamp.png",
    rating: 4,
  },
  {
    id: 3,
    name: "Beige Table Lamp",
    price: "$24.99",
    image: "/beige-lamp.png",
    rating: 5,
  },
  {
    id: 4,
    name: "Bamboo Basket",
    price: "$24.99",
    image: "/basket.png",
    rating: 5,
  },
  {
    id: 5,
    name: "Toasted",
    price: "$224.99",
    image: "/toaster-slider.png",
    rating: 4,
  },
];

const Slider = () => {
  const [index, setIndex] = useState(0);

  const itemsPerView = 4;

  const maxIndex = products.length - itemsPerView;

  const nextSlide = () => {
    setIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setIndex((prev) => (prev === 0 ? maxIndex : prev - 1));
  };


  useEffect(() => {
    const timer = setInterval(nextSlide, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="mt-16 px-4 sm:px-6 lg:px-20">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl sm:text-3xl font-semibold">
            New <br /> Arrivals
          </h2>

          <a className="flex items-center gap-1 w-fit border-b border-black font-medium text-sm">
           More Products <MoveRight size={16} strokeWidth={1.5} />
          </a>
        </div>

        {/* Slider wrapper */}
        <div className="relative overflow-hidden">

          {/* Track */}
          <div
            className="flex transition-transform duration-500"
            style={{ transform: `translateX(-${index * 260}px)` }}
          >
            {products.map((product) => (
              <div
                key={product.id}
                className="group min-w-65 mr-4"
              >
                {/* Image container */}
                <div className="relative bg-[#F5F5F5] h-70 flex flex-col justify-between">

                  {/* Badges */}
                  <div className="absolute top-3 left-3 flex flex-col gap-1">
                    <span className="bg-white text-xs px-2 py-1 font-medium">
                      NEW
                    </span>
                    <span className="bg-green-500 text-white text-xs px-2 py-1">
                      -50%
                    </span>
                  </div>

                  {/* Wishlist */}
                  <button className="absolute top-3 right-3 bg-white p-1 rounded-full">
                    <Heart size={16} />
                  </button>

                  {/* Image */}
                  <div className="flex-1 flex items-center justify-center px-4">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="max-h-40 object-contain"
                    />
                  </div>

                  {/* Add to cart */}
                  <button
                    className="
                      w-full bg-black text-white text-sm py-2
                      opacity-100 sm:opacity-0
                      sm:group-hover:opacity-100
                      transition-opacity
                    "
                  >
                    Add to cart
                  </button>
                </div>

                {/* Info */}
                <div className="mt-3">
                  <div className="flex text-xs mb-1">
                    {Array.from({ length: product.rating }).map((_, i) => (
                      <FaStar key={i} />
                    ))}
                  </div>

                  <h4 className="text-sm font-medium">
                    {product.name}
                  </h4>

                  <div className="flex gap-2 text-sm mt-1">
                    <span className="font-semibold">{product.price}</span>
                    {product.oldPrice && (
                      <span className="line-through text-gray-400">
                        {product.oldPrice}
                      </span>
                    )}
                  </div>
                </div>

              </div>
            ))}
          </div>

          {/* Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 bg-white p-2 rounded-full shadow"
          >
            <ChevronLeft />
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 bg-white p-2 rounded-full shadow"
          >
            <ChevronRight />
          </button>

        </div>
      </div>
    </section>
  );
};

export default Slider;

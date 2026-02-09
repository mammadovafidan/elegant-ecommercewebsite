import React from "react";
import { MoveRight } from "lucide-react";

const articles = [
  {
    id: 1,
    title: "7 ways to decor your home",
    image: "/blog-1.png",
  },
  {
    id: 2,
    title: "Kitchen organization",
    image: "/blog-2.png",
  },
  {
    id: 3,
    title: "Decor your bedroom",
    image: "/blog-3.png",
  },
];

const BlogSection = () => {
  return (
    <section className="mt-20 px-4 sm:px-6 lg:px-20">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl sm:text-3xl font-semibold">
            Articles
          </h2>

          <button className="flex items-center gap-1 text-sm font-medium border-b border-black cursor-pointer">
            More Articles
            <MoveRight size={16} strokeWidth={1.5} />
          </button>
        </div>

        {/* Articles grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article) => (
            <div key={article.id} className="flex flex-col gap-4">

              {/* Image */}
              <div className="w-full h-64 overflow-hidden">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Content */}
              <h4 className="font-medium text-base">
                {article.title}
              </h4>

              <button className="flex items-center gap-1 text-sm w-fit border-b border-black cursor-pointer">
                Read More
                <MoveRight size={14} strokeWidth={1.5} />
              </button>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default BlogSection;

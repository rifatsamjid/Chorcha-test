import React, { useState } from "react";

const Products = () => {
  const product = {
    id: 1,
    name: "Oversized T-Shirt",
    rating: 4.6,
    description:
      "This premium oversized t-shirt is crafted from 100% high-quality cotton to ensure maximum comfort, breathability, and long-lasting durability. The fabric is soft on the skin and suitable for all-day wear in any season. It features a modern oversized fit that gives you a trendy streetwear look while maintaining a relaxed and comfortable feel. The color remains fresh even after multiple washes thanks to the advanced color-lock technology. Perfect for casual outings, daily wear, traveling, or lounging. Pair it easily with jeans, cargos, or shorts for a stylish yet effortless outfit.",
    price: 590,
    colors: ["Black", "White", "Gray"],
    sizes: ["S", "M", "L", "XL"],
    variants: ["Regular Fit", "Oversized Fit"],
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab",
  };

  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [selectedVariant, setSelectedVariant] = useState(product.variants[0]);
  const [showMore, setShowMore] = useState(false);

  return (
    <div className="max-w-7xl mx-auto mt-10 px-4">
     <div className="flex flex-col md:flex-col lg:flex-row ">
         <div className="bg-white shadow-lg rounded-2xl overflow-hidden flex flex-col md:flex-row gap-6 p-6">
        {/* Product Image */}
        <div className="w-full md:w-1/2">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-[350px] object-cover rounded-xl"
          />
        </div>

        {/* Product Details */}
        <div className="w-full md:w-1/2 space-y-4">
          <h1 className="text-2xl font-bold">{product.name}</h1>
          <div className="flex items-center gap-3">
            <span className="text-yellow-500">⭐</span>
            <span className="text-gray-">{product.rating}/5(459 Reviews)</span>
          </div>

          <p className="text-gray-600 text-sm leading-relaxed">
            {showMore
              ? product.description
              : product.description.slice(0, 150) + "..."}

            <button
              onClick={() => setShowMore(!showMore)}
              className="ml-2 text-black font-semibold underline hover:text-gray-700"
            >
              {showMore ? "See Less" : "See More"}
            </button>
          </p>

          {/* Variant Selector */}
          <div>
            <p className="font-semibold mb-2">Variant:</p>
            <div className="flex gap-3 flex-wrap">
              {product.variants.map((variant, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedVariant(variant)}
                  className={`px-4 py-1 rounded-full border transition ${
                    selectedVariant === variant
                      ? "bg-black text-white"
                      : "hover:bg-black hover:text-white"
                  }`}
                >
                  {variant}
                </button>
              ))}
            </div>
          </div>

          {/* Color Selector */}
          <div>
            <p className="font-semibold mb-2">Color:</p>
            <div className="flex gap-3 flex-wrap">
              {product.colors.map((color, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedColor(color)}
                  className={`px-4 py-1 rounded-full border transition ${
                    selectedColor === color
                      ? "bg-black text-white"
                      : "hover:bg-black hover:text-white"
                  }`}
                >
                  {color}
                </button>
              ))}
            </div>
          </div>

          {/* Size Selector */}
          <div>
            <p className="font-semibold mb-2">
              <span>Size:</span>
              <span className="border-b-1 text-sm ml-40 my-0 py-0 font-normal border-gray-400">
                See Size chart{" "}
              </span>
            </p>
            <div className="flex gap-3 flex-wrap">
              {product.sizes.map((size, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedSize(size)}
                  className={`px-4 py-1 rounded-full border transition ${
                    selectedSize === size
                      ? "bg-black text-white"
                      : "hover:bg-black hover:text-white"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Selected Summary */}
          <div className="text-sm text-gray-600">
            Selected:{" "}
            <span className="font-semibold">
              {selectedVariant}, {selectedColor}, {selectedSize}
            </span>
          </div>

          <div className="flex">
            <div className="text-xl text font-bold">৳ {product.price}</div>
            
              {" "}
              <del className="text-sm mt-2">
                <span>$600</span>
              </del>
            
          </div>

          {/* Add To Cart Button */}
          <div className="flex justify-around">
            <button className="mt-6 bg-black text-white px-6 py-3 rounded-full hover:bg-gray-800 transition">
              Add to Cart
            </button>
            <button className="mt-6 bg-black text-white px-6 py-3 rounded-full hover:bg-gray-800 transition">
              Buy Now
            </button>
          </div>
        </div>
        <div className="bg-gray-100 p-8 rounded-2xl">
        <div className="font-medium">
            <h1 className="text-gray-400">Delivery information</h1>
            <div className="mt-4">
                <h2>Delivery Fee</h2>
                <p className="text-gray-400">70tk</p>
            </div>
            
            <div className="mt-5  mb-5">
                <h2>Estimate Time: 0-3 days</h2>
                <p className="text-gray-400">Fee Applies</p>
            </div>
            <div className="mb-5">
                Cash on Delivery Available
            </div>
        </div>
        <div className="border-b-1 border-gray-300"></div>
        <div className="mt-9">
            <h1 className="text-gray-400">Policy & warranty</h1>
            <div className="mt-5">
                <h1>No Question Warranty</h1>
                <p className="text-gray-400">7 Days</p>
            </div>
            <div className=" mt-5">
                <h1>Insurance</h1>
                <p className="text-gray-400">6 months</p>
            </div>
        </div>
      </div>
      </div>
      
     </div>
    </div>
  );
};

export default Products;

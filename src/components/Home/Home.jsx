import React from "react";
import Navbar from "../Navbar/Navbar";
import Products from "../Products/Products";

const Home = () => {
  return (
    <div>
      <div
        className="max-w-7xl mx-auto bg-black text-white p-4 sm:p-5 rounded-2xl mt-2 
                flex flex-col gap-4 md:flex-row md:justify-between md:items-center"
      >
        {/* Left Section */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8">
          <h1 className="font-bold text-xl sm:text-2xl">ChorCha Merch</h1>

          <input
            type="text"
            placeholder="Search Products"
            className="border border-gray-400 text-white md:block lg:block hidden px-4 py-2 rounded-3xl w-full sm:w-64 "
          />
        </div>

        {/* Right Section */}
        <div className="flex items-center justify-between sm:justify-end gap-4 sm:gap-9">
          {/* Cart Box */}
          <div className="flex items-center gap-4 bg-gray-600 px-4 py-2 rounded-3xl">
            <h1 className="text-sm sm:text-base">CART</h1>

            <div className="border-l border-gray-400 pl-3 text-sm sm:text-base">
              $ <span>590</span>
            </div>
          </div>

          {/* Login Button */}
          <button className="bg-white text-black px-5 py-2 rounded-3xl text-sm sm:text-base hover:bg-gray-200 transition">
            Login
          </button>
        </div>
      </div>

      <Navbar />
      <Products />
    </div>
  );
};

export default Home;

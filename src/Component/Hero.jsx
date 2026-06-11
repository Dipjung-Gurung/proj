import React from "react";
import { assets } from "../assets/frontend_assets/assets";

const Hero = () => {
  return (
    <div className="flex flex-col sm:flex-row border border-gray-400">

      <div className="w-full sm:w-1/2 flex items-center justify-center py-6 sm:py-0">
        <div className="text-[#414141]">

          <div className="flex items-center gap-2">
            <p className="w-6 md:w-11 h-[2px] bg-[#414141]"></p>
            <p className="font-medium text-xs md:text-sm">
              OUR BEST SELLERS
            </p>
          </div>

          <h1 className="text-3xl sm:py-3 lg:text-5xl leading-relaxed prata-regular">
            Latest Arrival
          </h1>

          <div className="flex items-center gap-2">
            <p className="w-8 md:w-11 h-[1px] bg-[#414141]"></p>
            <p className="font-semibold text-sm md:text-base">
              SHOP NOW
            </p>
          </div>

        </div>
      </div>

      <div className="w-full sm:w-2/3">
        <img
          src={assets.hero_img}
          alt="Hero"
          className="w-full h-full object-contain"
        />
      </div>

    </div>
  );
};

export default Hero;
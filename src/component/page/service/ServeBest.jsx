import React from "react";
import { FaPlay, FaChevronRight } from "react-icons/fa";

const ServeBest = () => {
  return (
    <div className="flex flex-col items-center justify-center mt-7 p-3 bg-secondaryTwo-0 rounded-lg shadow-lg">
      {/* Left Image Section */}
      <div className="relative  p-">
        <img
          src="/video-image.jpg" // Replace this with the actual image path
          alt="Team Working"
          className="rounded-lg object-cover w-full h-full"
        />
        {/* Play button overlay */}
        <div className="absolute inset-0 flex items-center justify-center">
          <button className="bg-gradient-to-r from-blue-500 to-purple-500 p-4 rounded-full text-white shadow-lg hover:scale-110 transition-transform duration-300">
            <FaPlay size={30} />
          </button>
        </div>
      </div>

      {/* Right Content Section */}
      <div>
        <h2 className="text-2xl py-3 font-head text-center font-bold mb-">We serve the best work</h2>
        <p className="text-secondaryOne-0  text-base font-body tracking-wider text-justify mb-6">
          At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores.
        </p>

        {/* Bullet Points */}
        <ul className="space-y-4 mb-5 font-body tracking-wider">
          <li className="flex items-center">
          <FaChevronRight className="text-accentOne-0 p-1 h-6 w-6 rounded-full  border-2 border-accentOne-0 mr-2" />
          <span className="text-secondaryOne-0 font-medium">
              Use the latest diagnostic equipment.
            </span>
          </li>
          <li className="flex items-center">
            <FaChevronRight className="text-accentOne-0 p-1 h-6 w-6 rounded-full  border-2 border-accentOne-0 mr-2" />
            <span className="text-secondaryOne-0 font-medium">
              Automotive services for our clients.
            </span>
          </li>
          <li className="flex items-center">
          <FaChevronRight className="text-accentOne-0 p-1 h-6 w-6 rounded-full  border-2 border-accentOne-0 mr-2" />
          <span className="text-secondaryOne-0 font-medium">
              Quick dedicated support team.
            </span>
          </li>
        </ul>
      </div>
      </div>
    
  );
};

export default ServeBest;

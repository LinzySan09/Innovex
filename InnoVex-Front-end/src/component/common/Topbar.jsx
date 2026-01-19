import React from "react";
import { FaFacebookF, FaTwitter, FaYoutube, FaPhone, FaEnvelope } from "react-icons/fa"; // Import the phone and email icons

const TopBar = () => {
  return (
    <div className="bg-gradient-to-r to-primaryTwo-0 from-primaryOne-0 px-20 text-white p-2 h-[7vh] lg:block hidden">
      <div className=" flex justify-between items-center">
        {/* Contact Info with Icons and Animations */}
        <div className="text-sm flex space-x-6">
          {/* Phone Info */}
          <a
            href="tel:+12345678901"
            className="flex items-center space-x-1  hover:text-accentOne-0  duration-300"
          >
            <FaPhone className="text-lg animate-bounce" />
            <span>+1 234 567 8901</span>
          </a>

          {/* Email Info */}
          <a
            href="mailto:info@yourdomain.com"
            className="flex items-center space-x-2 hover:text-primaryTwo-0 tracking-wider duration-300"
          >
            <FaEnvelope className="text-lg  animate-pulse" />
            <span >info@yourdomain.com</span>
          </a>

      
         
        </div>

        {/* Social Media Icons */}
        <div className="flex space-x-4">
          <div className="border-2 border-white rounded-full p-1 hover:bg-primaryOne-0 hover:text-white transition duration-300">
            <a
              href="https://www.facebook.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaFacebookF className="text-white text-lg " />
            </a>
          </div>
          <div className="border-2 border-white rounded-full p-1 hover:bg-primaryOne-0 hover:text-white transition duration-300">
            <a
              href="https://www.twitter.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaTwitter className="text-white text-lg " />
            </a>
          </div>
          <div className="border-2 border-white rounded-full p-1 hover:bg-primaryOne-0 hover:text-white transition duration-300">
            <a
              href="https://www.youtube.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaYoutube className="text-white text-lg " />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopBar;

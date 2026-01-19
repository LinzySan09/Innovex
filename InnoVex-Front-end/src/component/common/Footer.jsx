import React from "react";
import { Link } from "react-router-dom";
import {
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaLinkedin,
  FaYoutube,
  FaEnvelope,
  FaPhone,
  FaCalendarAlt,
  FaTags,
} from "react-icons/fa";
import { FaRegPaperPlane } from "react-icons/fa6";
import { LiaNewspaperSolid } from "react-icons/lia";
import Footer1 from "/service1.jpg";
import Footer2 from "/service2.jpg";
import Footer3 from "/service3.jpg";

const Footer = () => {
  return (
    <>
      <div className="bg-gradient-to-tl from-primaryOne-0  to-primaryTwo-0 font-body  py-8  md:">
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-5 md:gap-20 px-10 py- md:px-20">
          <div>
            <div className="flex gap-2">
              <FaEnvelope className="text-white text-2xl  mt-1 " />
              <h1 class="text-2xl font-bold font-head  text-white">About Us</h1>
            </div>
            <hr class="my-2 border-t-1 border-gray-300" />
            <p className="py-2 text-base text-white font-body tracking-wider text-justify">
              Our platform thrives on the principles of agility and
              collaboration. We provide a robust synopsis of current events and
              high-level overviews, fostering an environment where corporate
              strategy and innovative thinking converge. We are dedicated to
              growing a diverse and empowered team.
            </p>
            <div className="py-4 font-body ">
              <a
                href="mailto:info@yourdomain.com"
                className="flex   gap-2 items-center cursor-pointer"
              >
                <FaEnvelope className="text-white" />
                <span className="text-white text-base">
                  {" "}
                  info@yourdomain.com
                </span>
              </a>
              <a
                href="tel:+12345678901"
                className="flex gap-2 py-2 items-center  cursor-pointer"
              >
                <FaPhone className="text-white" />
                <span className="text-white text-base"> +1 234 567 8901</span>
              </a>
            </div>
            <hr class="my-2 border-t-1 border-gray-300 " />
            <div className="flex items-center  space-x-4 hover:text-white text-2xl py-2">
              <FaFacebook className="cursor-pointer  text-white hover:text-white" />
              <FaTwitter className="cursor-pointer text-white hover:text-white" />
              <FaInstagram className="cursor-pointer text-white hover:text-white" />
              <FaLinkedin className="cursor-pointer text-white hover:text-white" />
              <FaYoutube className="cursor-pointer text-white text-3xl  hover:text-white" />
            </div>
          </div>

          <div>
            <div className="flex gap-3">
              <FaRegPaperPlane className="text-white  text-2xl  mt-1 " />
              <h1 class="text-2xl font-bold font-head text-white">
                Latest Blog
              </h1>
            </div>
            <hr class="my-2 border-t-1 border-gray-300" />
            <div className="flex flex-col lg:flex-col font-body  py-3">
              <div className="flex flex-col md:flex-row gap-3 ">
                <img
                  src={Footer1}
                  alt="Image 1"
                  className="h-[100px] md:w-1/2 lg:w-full object-cover"
                />
                <div className="text-gray-100">
                  <p className="flex items-center gap-1 cursor-pointer  text-white">
                    <FaCalendarAlt className="text-xs" />
                    <span className="text-xs mt-1">March 9, 2017</span>
                  </p>
                  <p className="text-md mt-1 font-body  font-bold text-white tracking-wide hover:text-white cursor-pointer">
                    Delicious dinner party salads recipes
                  </p>
                </div>
              </div>
              <div className="flex flex-col font-body md:flex-row gap-3 py-3">
                <img
                  src={Footer2}
                  alt="Image 1"
                  className="h-[100px] md:w-1/2 lg:w-full object-cover "
                />
                <div className="text-gray-100 ">
                  <p className="flex items-center gap-1  tracking-wide cursor-pointer text-white">
                    <FaCalendarAlt className=" text-xs " />
                    <span className="text-xs mt-1">March 9, 2017</span>
                  </p>
                  <p className="text-md mt-1 font-body tracking-wide   font-bold  cursor-pointer ">
                    Delicious dinner party salads recipes
                  </p>
                </div>
              </div>
              <div className="flex flex-col font-body md:flex-row gap-3 ">
                <img
                  src={Footer3}
                  alt="Image 1"
                  className="h-[100px] md:w-1/2 lg:w-full object-cover"
                />
                <div className="text-gray-100">
                  <p className="flex items-center gap-1 cursor-pointer  text-white">
                    <FaCalendarAlt className=" text-xs " />
                    <span className="text-xs mt-1">March 9, 2017</span>
                  </p>
                  <p className="text-md font-body  mt-1  font-bold tracking-wide cursor-pointer ">
                    Delicious dinner party salads recipes
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <div className="flex gap-2 items-center">
              <LiaNewspaperSolid className="text-white text-4xl   " />
              <h1 class="text-2xl font-bold font-head  text-white mt-1">
                News Letter
              </h1>
            </div>
            <hr class="my-2 border-t-1 border-gray-300 py-2" />
            <div className="flex flex-col sm:flex-row gap-2 w-full">
              <input
                type="text"
                name="email"
                placeholder="Enter Your Email Address"
                className="bg-white w-full border  focus:border-white font-body focus:outline-none px-4 py-3 text-sm rounded"
                id="emailInput"
              />
              <button className=" font-body p-2 bg-accentOne-0 text-white rounded hover:bg-white hover:text-accentOne-0">
                SUBSCRIBE
              </button>
            </div>
            <div className="flex flex-col py-10">
              <div className="flex gap-3 items-center">
                <FaTags className="text-3xl text-white" />
                <h1 class="text-2xl font-bold  font-head text-white">
                  Services
                </h1>
              </div>
              <hr class="my-2 border-t-1 border-gray-300 py-2" />
              <div className="flex flex-col w-full font-head sm:flex-row gap-y-5 sm:gap-20  md:gap-48 lg:gap-20">
                <div className="flex gap-3 flex-col space-y-2  font-ariel text-white text-xs">
                  <LinkContainer to="/service/servicedetail" text="Logo Design" />
                  <LinkContainer to="/service/servicedetail" text="Web Design" />
                  <LinkContainer to="/service/servicedetail" text="Mobile Apps" />
                  <LinkContainer to="/service/servicedetail" text="Digital Marketing" />
                </div>
                <div className="flex gap-3 flex-col space-y-2 font-ariel text-white text-xs">
                  <LinkContainer to="/service/servicedetail" text="Data Analytics" />
                  <LinkContainer to="/service/servicedetail" text="Automation" />
                  <LinkContainer to="/service/servicedetail" text="Photography" />
                  <LinkContainer to="/service/servicedetail" text="Graphic Design" />
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Footer Bottom */}
        <div className="h-4 font-body  text-xs flex justify-center items-center bg-primary border-t border-t-white mt-4">
          {" "}
          <p className="font-head mt-7 tracking-wider text-white">
            &copy; 2024{" "}
            <a
            className="font-semibold cursor-pointer"
            href="mailto:info@logisticspro.com"
            onClick={(e) => {
              e.preventDefault();
              window.location.href = "https://whyglobalservices.com/"; // Corrected URL
            }}
          >
            {" "}
            Powered By WHY Global Services
          </a>

            . All Rights Reserved.
          </p>
        </div>
      </div>
    </>
  );
};
const LinkContainer = ({ to, text }) => (
  <div className="relative group">
    <div className="absolute bottom-0 left-0 h-0.5 w-1 px-3 py-0 my-2 bg-white transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
    <Link
      to={to}
      className="hover:text-white  pl-4 group-hover:pl-10 transition-all duration-300"
    >
      {text}
    </Link>
  </div>
);

export default Footer;

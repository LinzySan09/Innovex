import React from "react";
import { useNavigate } from "react-router-dom";

const AboutUsSection = () => {
  const navigate = useNavigate();
  const handleClick = () => {
    navigate("/about")
  } 
   return (
    <div className="flex flex-col lg:flex-row py-10 gap-5 lg:px-16">
      {/* Left Section with Images */}
      <div className="relative flex-1 h-full flex flex-col justify-center items-center">
        {/* First Image - Top Center */}
        <div className="w-32 h-32  border-2 p-3  rounded-full animate-zoomIn hidden lg:block flex items-center justify-center   lg:mr-32 lg:mb-10 animate-zoom ">
          <img
            src="/h1-about-img-2.png" // Replace with your image path
            alt="Circle 2"
            className="w-full h-full rounded-full "
          />
        </div>

        {/* Second Row - Larger Images Positioned for Larger Screens */}
        <div className="relative w-full flex justify-center items-center">
          <div className="w-52 h-52 hidden lg:block animate-zoomIn flex border-2 p-3 rounded-full  items-center justify-center lg:absolute lg:left-10 lg:top-2 animate-zoom ">
            <img
              src="/h1-about-img-3.png" // Replace with your image path
              alt="Circle 3"
              className="w-full h-full rounded-full"
            />
          </div>
        
        </div>

        {/* Third Image - Bottom Right Aligned; */}
        <div className="w-28 h-28 hidden animate-zoomIn lg:block border-2 p-3 rounded-full flex  items-center justify-center mt- lg:absolute lg:top-72 lg:right- animate-zoom ">
          <img
            src="/h1-about-img-4.png" // Replace with your image path
            alt="Circle 4"
            className="w-full h-full rounded-full"
          />
        </div>
        <div className="w-72 h-72  border-2 animate-zoomIn p-3 rounded-full  flex items-center justify-center lg:absolute lg:right-2 lg:top-0 animate-zoom ">
            <img
              src="/h1-about-img-1.png" // Replace with your image path
              alt="Circle 1"
              className="w-full h-full rounded-full"
            />
          </div>
      </div>

      {/* Right Section */}
      <div className="flex-1 flex flex-col justify-center px-4">
        <h1 className="text-xl font-head mb-2 bg-gradient-to-r from-primaryOne-0 to-primaryTwo-0 inline-block text-transparent bg-clip-text">
          About Us
        </h1>
        <h2 className="lg:text-4xl text-2xl font-bold font-head mb-4">
          Making Your Business{" "}
          <span className="bg-gradient-to-r from-primaryOne-0 to-primaryTwo-0 inline-block text-transparent bg-clip-text">
            More Unique
          </span>
        </h2>
        <p className="font-body text-justify text-secondaryOne-0 text-base tracking-wider mb-3">
          There are many variations of passages of Lorem Ipsum available, but
          the majority have suffered alteration in some form, by injected
          humour, or randomised words which don't look even slightly believable.
        </p>
        <p className="font-body text-justify text-secondaryOne-0 text-base tracking-wider mb-5">
          There are many variations of passages of Lorem Ipsum available, but
          the majority have suffered alteration in some form, by injected
          humour, or randomised words which don't look even slightly believable.
          There are many variations of passages of Lorem Ipsum available, but
          the majority have suffered alteration in some form, by injected
          humour, or randomised words which don't look even slightly believable.
        </p>

        <div>
        <div className=" lg:py-4">
          <a
            href=""
            className="bg-gradient-to-r from-accentOne-0 to-primaryTwo-0 text-white lg:px-6 lg:py-3 md:px-4 py-3 px-4 rounded-md hover:from-primaryTwo-0 hover:to-accentOne-0 transition duration-300 hover:border-clip-border"
          onClick={handleClick}
          >
            Know More
          </a>
        </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUsSection;

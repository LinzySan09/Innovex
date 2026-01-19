import React, { useState, useRef } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// Placeholder images
const clientImages = [
  "/client-1.png", "/client-2.jpeg", "/client-3.jpeg", "/client-1.png", "/client-2.jpeg", "/client-3.jpeg","/client-1.png", "/client-2.jpeg", "/client-3.jpeg",
];

const ClientSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0); // State to track the current slide index
  const sliderRef = useRef(null); // Reference to access slider programmatically

  // Slider settings
  const settings = {
    dots: false,
    infinite: true,
    speed: 300,
    slidesToShow: 7,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    cssEase: "linear",
    arrows: true,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
          arrows: false,
        },
      },
    ],
    beforeChange: (oldIndex, newIndex) => setCurrentIndex(newIndex), // Track current index
  };

  // Handle custom dot click
  const handleDotClick = (index) => {
    setCurrentIndex(index);
    sliderRef.current.slickGoTo(index); // Programmatically go to the clicked slide
  };

  return (
    <div className="lg:px-20  px-4 py-10 mt-9 bg-secondaryTwo-0 lg:block md:hidden sm:block">
        <div className=" flex flex-col px-10 justify-center items-center">
        <h1 className="bg-gradient-to-r text-xl font-head py-2 from-primaryOne-0 to-primaryTwo-0  text-transparent  bg-clip-text"> Our Clients</h1> 
        <h2 className=" lg:text-4xl text-2xl  font-bold font-head mb-4">
      
        Partnering With   <span className="bg-gradient-to-r  from-primaryOne-0 to-primaryTwo-0  text-transparent  bg-clip-text"> Industry Leaders</span> 
        </h2>
       
        </div>
      <div className="max-w-8xl mx-auto">
        <Slider ref={sliderRef} {...settings}>
          {clientImages.map((image, index) => (
            <div key={index} className="p-4">
              <div className="bg-white rounded-lg shadow-lg transition-transform duration-300 hover:scale-105">
                <img
                  src={image}
                  alt={`Client ${index + 1}`}
                  className="lg:w-56 lg:h-36 w-60 h-32 mb-4 rounded"
                />
              </div>
            </div>
          ))}
        </Slider>

        {/* Custom Pagination Dots */}
        <div className="flex justify-center mt-4">
          {clientImages.slice(0, 6).map((_, index) => (
            <span
              key={index}
              className={`h-1 w-8 mx-1 rounded-full cursor-pointer transition duration-300 ${
                index === currentIndex
                  ? "bg-gradient-to-r from-primaryOne-0 to-primaryTwo-0"
                  : "bg-gray-300"
              }`}
              onClick={() => handleDotClick(index)}
            ></span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ClientSection;

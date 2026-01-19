import React, { useState, useRef } from "react";
import Slider from "react-slick"; // Import Slick Slider
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// Import your images here
import serviceImage1 from "/service1.jpg";
import serviceImage2 from "/service2.jpg";
import serviceImage3 from "/service1.jpg";
import serviceImage4 from "/service2.jpg";
import serviceImage5 from "/service1.jpg";
import { Navigate, useNavigate } from "react-router-dom";

// ServiceSection Component
const ServiceSection = () => {

  const [currentIndex, setCurrentIndex] = useState(0);
  const sliderRef = useRef(null);
const navigate = useNavigate();
  const handleClick =()=> {
    navigate ("/service")
  }

  const handleChange = () =>{
    navigate("/service/servicedetail")
  }

  const services = [
    {
      id: 1,
      title: "Software Development",
      description:
        "It is a long established fact that a reader will be distracted.",
      image: serviceImage1,
    },
    {
      id: 2,
      title: "Cloud Solutions",
      description:
        "A detailed approach to modern logo design, ensuring brand impact.",
      image: serviceImage2,
    },
    {
      id: 3,
      title: "Cybersecurity",
      description:
        "Creating visually compelling and user-friendly web experiences.",
      image: serviceImage3,
    },
    {
      id: 4,
      title: "Data Analytics",
      description:
        "Setting up online stores with seamless shopping experiences.",
      image: serviceImage4,
    },
    {
      id: 5,
      title: "Managed IT Services",
      description:
        "Boost your business visibility with tailored marketing strategies.",
      image: serviceImage5,
    },
    {
      id: 6,
      title: "Web & Mobile App Development",
      description:
        "Boost your business visibility with tailored marketing strategies.",
      image: serviceImage5,
    },
  ];

  const sliderSettings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 2, // Show 2 slides by default
    slidesToScroll: 1,
    arrows: false,
    autoplay: true,
    autoplaySpeed: 3000,
    beforeChange: (current, next) => setCurrentIndex(next),
    responsive: [
      {
        breakpoint: 1024, // Large screens and above
        settings: {
          slidesToShow: 2, // Show 2 slides on large screens
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 768, // Medium screens
        settings: {
          slidesToShow: 2, // Show 2 slides on medium screens
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 640, // Small screens
        settings: {
          slidesToShow: 1, // Show 1 slide on small screens
          slidesToScroll: 1,
        },
      },
    ],
  };

  const handleDotClick = (index) => {
    setCurrentIndex(index);
    sliderRef.current.slickGoTo(index);
  };

  return (
    <div className="flex flex-col lg:flex-row justify-between items-center py-10 px- lg:px-16 bg-secondaryTwo-0">
      {/* Left Side */}
      <div className="w-full lg:w-1/2 px-4 lg:px- text-left mb-10 lg:mb-0">
        <h2 className="text-lg md:text-xl font-head mb-3 bg-gradient-to-r from-primaryOne-0 to-primaryTwo-0 inline-block text-transparent bg-clip-text">
          Our Services
        </h2>
        <h1 className="text-2xl md:text-4xl font-head font-bold text-gray-900">
          We Want To Give You <span className="bg-gradient-to-r from-primaryOne-0 to-primaryTwo-0 inline-block text-transparent bg-clip-text">
           
            Our Best Services
          </span>
        </h1>
        <p className="text-secondaryOne-0 text-justify font-body text-base md:text-base tracking-wider mt-4">
          It has survived not only five centuries, but also the leap into
          electronic typesetting, remaining essentially unchanged. It has
          survived not only five centuries, but also the leap into electronic
          typesetting, remaining essentially unchanged. It has survived not
          only five centuries, but also the leap into electronic typesetting.
        </p>
        <div className="py-8">
        <div className="">
          <a
            href=""
            className="bg-gradient-to-r from-accentOne-0 to-primaryTwo-0 text-white lg:px-6 lg:py-3 md:px-4 py-3 px-6 rounded-md hover:from-primaryTwo-0 hover:to-accentOne-0 transition duration-300"
          
          onClick={handleClick}>
           Know More
          </a>
        </div>
        </div>
      </div>

      {/* Right Side - Slick Slider */}
      <div className="w-full lg:w-1/2">
        <Slider ref={sliderRef} {...sliderSettings}>
          {services.map((service, index) => (
            <div key={service.id}>
              <div className="relative w-[90%] h-[60%] mx-auto group rounded-lg overflow-hidden shadow-lg">
                <img
                  src={service.image}
                  alt={service.title}
                  className="object-cover w-full h-full transition-transform duration-500 ease-in-out transform group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-60 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute bottom-0 left-0 p-6 text-white">
                  <h3 className="text-xl md:text-2xl font-bold">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm md:text-base">
                    {service.description}
                  </p>
                  <button onClick={handleChange} className="mt-4 bg-accentOne-0 text-white px-4 py-2 rounded-lg">
                    Get Started
                  </button>
                </div>
              </div>
            </div>
          ))}
        </Slider>

        {/* Custom Pagination Dots */}
        <div className="flex justify-center mt-4 ">
          {services.slice(0, 6).map((_, index) => (
            <span
              key={index}
              className={`h-1 w-8 mx-1  rounded-full cursor-pointer transition duration-300 ${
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

export default ServiceSection;
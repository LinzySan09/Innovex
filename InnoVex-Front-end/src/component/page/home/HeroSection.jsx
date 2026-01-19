import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';


const slides = [
  {
    image: 'url(/slider1.jpg)',
    heading: 'Innovex Software Solutions',
    subheading: 'Innovate, Integrate, Elevate',
    paragraph: "At Innovex, we deliver innovative software solutions tailored to your needs. Let's build the future together.At Innovex, we deliver innovative software solutions tailored to your needs. ",
    buttonText: 'Get Free Consultation',
  },
  {
    image: 'url(/slider2.jpg)',
    heading: 'Leading the Tech Revolution',
    subheading: 'Transforming Ideas into Reality',
    paragraph: "At Innovex, we deliver innovative software solutions tailored to your needs. Let's build the future together.At Innovex, we deliver innovative software solutions tailored to your need.",
    buttonText: 'Learn More',
  },
  {
    image: 'url(/slider3.jpg)',
    heading: 'Your Vision, Our Mission',
    subheading: 'Building a Brighter Tomorrow',
    paragraph: "Let's partner to build innovative solutions that drive growth and success for your business.At Innovex, we deliver innovative software solutions tailored to your needs.",
    buttonText: 'Get Started',
  },
];

const HeroSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
const navigate= useNavigate();
  const handleContactClick = () => {
    navigate ("/contact")
    
    }
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % slides.length);
    }, 3000); // Change slide every 3 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative h-[82vh] overflow-hidden">
      <div
        key={currentIndex}
        className={`relative bg-no-repeat bg-cover w-full h-full transition-all duration-700 ease-in-out`}
        style={{
          backgroundImage: slides[currentIndex].image,
          backgroundSize: 'cover', // Ensure full width and height cover
          backgroundPosition: 'center',
          animation: window.innerWidth >= 1024 ? 'zoomImage 3s ease-in-out forwards' : 'none', // Apply animation only on larger devices
        }}
      >
        {/* Overlay */}
        <div className='bg-black opacity-65 absolute inset-0'></div>

        {/* Content */}
        <div className="absolute inset-0 px-4 lg:px-20 lg:space-y-8 space-y-2 flex flex-col items-center justify-center text-white">
          <h4 className="text-lg lg:text-xl font-semibold font-head ">{slides[currentIndex].heading}</h4>
          <h1 className="text-3xl lg:text-[60px] text-center font-head font-bold">
            {/* Split the subheading into two parts */}
            <span className="text-white">{slides[currentIndex].subheading.split(' ')[0]} </span>
            <span className="bg-gradient-to-r  from-primaryOne-0 via-accentOne-0 to-primaryTwo-0 bg-clip-text text-transparent">
              {slides[currentIndex].subheading.split(' ').slice(1).join(' ')}
            </span>
          </h1>
          <p className="text-sm lg:text-lg text-center py-3 lg:w-2/3 lg:px-32 tracking-wide font-body">
            {slides[currentIndex].paragraph}
          </p>
          <div>
            <a href="" onClick={handleContactClick} className="bg-gradient-to-r from-primaryOne-0 to-primaryTwo-0 px-8 py-3 font-body rounded-lg transition duration-300">
              {slides[currentIndex].buttonText}
            </a>
          </div>
        </div>

        {/* Navigation Dots */}
        <div className="absolute bottom-8 right-5 flex space-x-2">
          {slides.map((_, index) => (
            <span
              key={index}
              className={`h-4 w-4 rounded-full bg-gray-300 cursor-pointer transition duration-300 ${
                index === currentIndex ? 'bg-gradient-to-r from-primaryOne-0 to-primaryTwo-0' : ''
              }`}
              onClick={() => setCurrentIndex(index)}
            ></span>
          ))}
        </div>
      </div>

      {/* CSS for zoom effect */}
      <style jsx>{`
        @keyframes zoomImage {
          0% {
            background-size: 100%;
          }
          100% {
            background-size: 110%; /* Zoom in */
          }
        }

        @media (max-width: 1024px) {
          /* Disable zoom effect for small devices */
          div[style*="zoomImage"] {
            animation: none;
          }

          /* Center-align content for small screens */
          .text-center {
            text-align: center;
          }
        }
      `}</style>
    </div>
  );
};

export default HeroSection;

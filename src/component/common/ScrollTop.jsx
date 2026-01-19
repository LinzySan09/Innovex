import React, { useState, useEffect } from 'react';
import { FaArrowUp } from 'react-icons/fa';

const ScrollToTopButton = () => {
  const [scrollPercentage, setScrollPercentage] = useState(0);
  const [isHalfway, setIsHalfway] = useState(false); // New state to show button after half scroll

  const handleScroll = () => {
    const scrollTop = window.pageYOffset;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrolled = (scrollTop / docHeight) * 100;
    setScrollPercentage(scrolled);

    // Show button when scrolled halfway (50%)
    setIsHalfway(scrolled > 10);
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <>
      {isHalfway && ( // Conditionally render the button after halfway scroll
        <div className="fixed bottom-4 right-4">
          <button
            onClick={scrollToTop}
            className="p-1 bg-white rounded-full focus:outline-none"
            aria-label="Scroll to top"
          >
            <div className="relative w-12 h-12 flex justify-center items-center">
              {/* Outer circular progress ring */}
              <div className="absolute inset-0 flex items-center justify-center">
                <svg
                  className="w-full h-full"
                  viewBox="0 0 36 36"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <circle
                    cx="18"
                    cy="18"
                    r="16"
                    fill="none"
                    stroke="#E5E5E5" // Light gray background circle
                    strokeWidth="2"
                  />
                  <circle
                    cx="18"
                    cy="18"
                    r="16"
                    fill="none"
                    stroke="#10B981" // Green color for the progress circle
                    strokeWidth="2"
                    strokeDasharray="100" // This controls the progress stroke length
                    strokeDashoffset={100 - scrollPercentage} // Dynamic based on scroll
                  />
                </svg>
              </div>

              {/* Arrow icon */}
              <span
                className="text-[#1E3A8A]"
              >
                <FaArrowUp />
              </span>
            </div>
          </button>
        </div>
      )}
    </>
  );
};

export default ScrollToTopButton;

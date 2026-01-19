import React, { useState } from "react";
import Modal from "react-modal";
import CountUp from "react-countup";
import { IoCloseSharp } from "react-icons/io5";


const CompanyActivities = () => {


  
  const [isOpen, setIsOpen] = useState(false);

  const openModal = () => {
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
  };

  return (
    <div className="lg:py-12 py-6 px- bg-gray-100 font-body">
      {/* Title Section */}
      <div className="text-center px-4  lg:mb-8 mb-5">
        <h5 className="bg-clip-text bg-gradient-to-r from-primaryOne-0 to-primaryTwo-0 text-transparent text-xl mb-2 font-head">Our Video</h5>
        <h2 className="lg:text-4xl font-head text-2xl font-bold text-gray-800">
          Our Company <span className="bg-clip-text bg-gradient-to-r from-primaryOne-0 to-primaryTwo-0 text-transparent"> Activities</span> 
        </h2>
        <p className="mt-4 text-secondaryOne-0 max-w-xl font-body t mx-auto text-base tracking-wide">
        Get the most of reduction in your teams operating costs for the whole
          product which creates amazing UI/UX experiences.
        </p>
      </div>

      {/* Video Section */}
      <div className="relative flex justify-center items-center lg:w-2/4  py- mx-auto">
  {/* Image with Black Opacity Overlay */}
  <div className="relative lg:w-full  lg:h-96 ">
    <img
      src="/blog-img-1.jpg"
      alt="Company Activities Video"
      className="w-full h-full rounded-lg object-cover shadow-lg"
    />
    <div className="absolute inset-0 bg-black bg-opacity-50 rounded-lg"></div>
  </div>
        <button
          className="absolute flex justify-center items-center w-16 h-16 rounded-full bg-gradient-to-r from-primaryOne-0 to-primaryTwo-0 text-white border-0  transition-all duration-300 ease-in-out button hover:scale-120 focus:scale-120"
          onClick={openModal}
        >
          {/* Play Button SVG */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-12 w-12"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M14.752 11.168l-6.504-3.752A1 1 0 007 8.252v7.496a1 1 0 001.248.944l6.504-3.752a1 1 0 000-1.776z"
            />
          </svg>
        </button>
      </div>

      {/* Video Modal */}
      <Modal
        isOpen={isOpen}
        onRequestClose={closeModal}
        className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center"
      >
        <div className="relative bg-white rounded-lg p-5 ">
          <button
            onClick={closeModal}
            className="absolute top-2 right-2 z-50 text-gray-600 hover:text-gray-800"
          >
            <IoCloseSharp/>
          </button>
          <iframe
            width="800"
            height="450"
            src="https://www.youtube.com/embed/video-id"
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
      </Modal>

      {/* Statistics Section with Counters */}
      <div className="lg:flex  justify-center lg:-mt-7">
        <div className="bg-gradient-to-b to-primaryTwo-0 from-primaryOne-0 text-white  lg:py-20 py-5 lg:w-[1000px]  rounded-lg shadow-lg">
          <div className=" grid lg:grid-cols-4 grid-cols-2 lg:gap-8 p- md:gap-y-7 text-center">
            <div className=" mb-4 md:mb-0">
              <h3 className="lg:text-4xl text-2xl font-bold">
                <CountUp end={450} duration={3} />+
              </h3>
              <p className="lg:text-lg text-md">Happy Customers</p>
            </div>
            <div className=" mb-4 md:mb-0">
              <h3 className="lg:text-4xl text-2xl font-bold">
                <CountUp end={500} duration={3} />+
              </h3>
              <p className="lg:text-lg text-md">Projects Completed</p>
            </div>
            <div className=" mb-4 md:mb-0">
              <h3 className="lg:text-4xl text-2xl font-bold">
                <CountUp end={150} duration={3} />+
              </h3>
              <p className="lg:text-lg text-md">Team Members</p>
            </div>
            <div className=" mb-4 md:mb-0">
              <h3 className="lg:text-4xl text-2xl font-bold">
                <CountUp end={130} duration={3} />+
              </h3>
              <p className="lg:text-lg text-md ">Awards Winner</p>
            </div>
          </div>
        </div>
      </div>











   










    </div>
  );
};

export default CompanyActivities;

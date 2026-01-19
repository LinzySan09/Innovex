import React from "react";
import {
  FaLaptopCode,
  FaMobileAlt,
  FaBullhorn,
  FaPalette,
  FaChartBar,
  FaCogs,
  FaCameraRetro,
} from "react-icons/fa"; // Importing icons
import { FaChevronRight } from "react-icons/fa"; // Importing right arrow icon
import { useNavigate } from "react-router-dom"; // Import useHistory for navigation


const services = [
  {
    name: "Logo Design",
    description:
      "Crafting visually stunning logos that represent your brand's identity and mission.Crafting visually stunning logos that represent your brand's identity and mission.",
    icon: <FaLaptopCode />,
  },
  {
    name: "Web Design",
    description:
      "Building responsive, modern websites that engage visitors and elevate ,Crafting visually stunning logos that represent your brand's identity and mission. .",
    icon: <FaLaptopCode />,
  },
  {
    name: "Mobile Apps",
    description:
      "Creating intuitive and feature-rich mobile applications for various platforms,Crafting visually stunning logos that represent your brand's identity and mission..",
    icon: <FaMobileAlt />,
  },
  {
    name: "Digital Marketing",
    description:
      "Strategizing digital marketing campaigns that maximize your online reach and engagement,Crafting visually stunning logos that represent your brand's identity and mission",
    icon: <FaBullhorn />,
  },
  {
    name: "Graphic Design",
    description:
      "Designing eye-catching graphics that communicate your brand’s message effectively,Crafting visually stunning logos that represent your brand's identity and mission",
    icon: <FaPalette />,
  },
  {
    name: "Data Analytics",
    description:
      "Providing actionable insights through advanced data analytics for better decision-making,Crafting visually stunning logos that represent your brand's identity and mission",
    icon: <FaChartBar />,
  },
  {
    name: "Automation",
    description:
      "Implementing cutting-edge automation solutions to enhance business efficiency,Crafting visually stunning logos that represent your brand's identity and mission..",
    icon: <FaCogs />,
  },
  {
    name: "Photography",
    description:
      "Capturing stunning visual content that resonates with your brand and audience,Crafting visually stunning logos that represent your brand's identity and mission..",
    icon: <FaCameraRetro />,
  },
];

const Service = () => {
  const navigate = useNavigate();

  const handleCardClick = () => {
    navigate('/service/servicedetail'); // Replace '/desired-path' with the actual path you want to navigate to
  };
    
  return (
    <div className="py-16 bg-gray-50">
     

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 gap-y-16 py-3 px-6 lg:px-20">
        {services.map((service, index) => (
          <div
            key={index}
            className="relative group cursor-pointer bg-white p-8 rounded-lg shadow-lg transition-all duration-300 ease-in-out hover:shadow-2xl hover:scale-105 transform hover:-translate-y-3"
            onClick={ handleCardClick} >
            {/* Icon container */}
            <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 bg-gray-500 group-hover:bg-gradient-to-r from-primaryTwo-0 to-primaryOne-0 rounded-full p-4 group-hover:p-2 shadow-lg transition-transform duration-300 group-hover:scale-125">
              {/* Icon with hover effect */}
              <div className="text-white  w-14 h-14 flex items-center justify-center text-3xl transition-transform duration-300 transform group-hover:rotate-[360deg]">
                {service.icon}
              </div>
            </div>

            {/* Service Name */}
            <h3 className="text-xl font-head mb-2 bg-gradient-to-r from-primaryOne-0 to-primaryTwo-0 inline-block text-transparent bg-clip-text font-semibold mt-12 bg- group-hover:text-primaryOne-0 transition-colors duration-300">
              {service.name}
            </h3>
          

            {/* Description */}
            <p className="text-gray-600 text-lef text-justify font-body text-base tracking-wide mt-4 leading-relaxed">
              {service.description}
            </p>

            {/* Subtle Gradient Border on hover */}
            <div className="absolute inset-0 border-2 border-transparent rounded-lg transition-all duration-300 group-hover:border-gradient-to-r from-primaryOne-0 to-primaryTwo-0 pointer-events-none"></div>

            {/* Read More Link */}
            <div className="mt-6 text-center">
              <a
                href="/service/servicedetail"
                className="flex items-center justify-center text-primaryOne-0 font-semibold transition-colors duration-300 group group-hover:text-primaryTwo-0"
              >
                Read More
                <FaChevronRight className="ml-2 text-xl transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Service;

import React from 'react';
import { FaCode, FaDatabase, FaLock, FaNetworkWired, FaCloud, FaMobileAlt, FaDev, FaDesktop, FaProjectDiagram } from 'react-icons/fa';
import { useNavigate } from "react-router-dom"; 
import CompanyCulture from './CompanyCulture';

const Joblist = () => {

    const specialisms = [
        {
            title: "Software Development",
            openPositions: "(25 open positions)",
            icon: <FaCode className="w-6 h-6" />, // Removed color from here
        },
        {
            title: "Data Science",
            openPositions: "(15 open positions)",
            icon: <FaDatabase className="w-6 h-6" />,
        },
        {
            title: "Cybersecurity",
            openPositions: "(10 open positions)",
            icon: <FaLock className="w-6 h-6" />,
        },
        {
            title: "Network Administration",
            openPositions: "(8 open positions)",
            icon: <FaNetworkWired className="w-6 h-6" />,
        },
        {
            title: "Cloud Computing",
            openPositions: "(12 open positions)",
            icon: <FaCloud className="w-6 h-6" />,
        },
        {
            title: "Mobile App Development",
            openPositions: "(6 open positions)",
            icon: <FaMobileAlt className="w-6 h-6" />,
        },
        {
            title: "DevOps Engineering",
            openPositions: "(5 open positions)",
            icon: <FaDev className="w-6 h-6" />,
        },
        {
            title: "Web Development",
            openPositions: "(18 open positions)",
            icon: <FaDesktop className="w-6 h-6" />,
        },
        {
            title: "UI/UX Design",
            openPositions: "(14 open positions)",
            icon: <FaProjectDiagram className="w-6 h-6" />,
        },
    ];

    const navigate = useNavigate();

    const handleCardClick = () => {
        navigate('/careers/jobdetails'); // Replace '/desired-path' with the actual path you want to navigate to
    };

    return (
        <>
       
        <div className='font-body lg:py-10 py-5 px-4'>
            <div className="text-center lg:mb-10 mb-5">
                <h1 className="text-3xl font-bold font-head">
                    Browse Jobs <span className='bg-gradient-to-r inset-0 from-primaryOne-0 to-primaryTwo-0 text-transparent bg-clip-text'>
                        By Specialisms
                    </span>
                </h1>
                <p className="text-secondaryOne-0 text-base tracking-wide mt-2">144 jobs live – 20 added today.</p>
            </div>

            <div className="grid grid-cols-1 cursor-pointer md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-6 mb-3 lg:px-20">
                {specialisms.map((specialism, index) => (
                    <div
                        key={index}
                        className="relative bg-white lg:p-8 p-6 rounded-lg flex items-center justify-between shadow-md overflow-hidden transition-shadow hover:shadow-lg group cursor-pointer"
                        onClick={handleCardClick}
                    >
                        <div className="flex items-center space-x-4 z-10 group-hover:text-white">
                            {/* Circle Icon */}
                            <div className="lg:w-16 w-12 h-12 lg:h-16 bg-green-100 text-primaryOne-0 group-hover:bg-white rounded-full flex items-center justify-center transition-colors duration-300 group-hover:bg-transparent group-hover:text-primaryOne-0">
                                {specialism.icon}
                            </div>

                            {/* Specialism Title and Open Positions */}
                            <div className="transition-colors duration-300">
                                <h3 className="text-lg font-head font-semibold">{specialism.title}</h3>
                                <p className="text-base font-body text-secondaryOne-0 group-hover:text-gray-200 tracking-wide">{specialism.openPositions}</p>
                            </div>
                        </div>

                        {/* Arrow Icon */}
                        <div className="transition-colors duration-300 group-hover:text-white z-10">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-5 w-5"
                                viewBox="0 0 24 24"
                                fill="currentColor"
                                stroke="currentColor"
                                strokeWidth="2"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                            </svg>
                        </div>

                        {/* Hover Effect Overlay */}
                        <span className="absolute inset-0 bg-primaryTwo-0 opacity-0 group-hover:opacity-100 transform translate-x-[-100%] group-hover:translate-x-0 duration-300 z-0" />
                    </div>
                ))}
            </div>
        </div>
        </>
    );
}

export default Joblist;

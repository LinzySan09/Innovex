import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";

const Case = () => {
  const [activeFilter, setActiveFilter] = useState("All");

  const portfolioItems = [
    {
      id: 1,
      title: "Paid Media Solution",
      category: "Business Consulting",
      image: "/blog-img-7.jpg",
      link: "/casestudies/cyber-security",
    },
    {
      id: 2,
      title: "IT Project Management",
      category: "UI Design",
      image: "/blog-img-2.jpg",
      link: "/casestudies/cyber-security",
    },
    {
      id: 3,
      title: "Cyber Security Management",
      category: "Business Consulting",
      image: "/blog-img-3.jpg",
      link: "/casestudies/cyber-security",
    },
    {
      id: 4,
      title: "Data Backup and Recovery",
      category: "Website Design",
      image: "/blog-img-5.jpg",
      link: "/casestudies/cyber-security",
    },
    {
      id: 5,
      title: "Paid Media Solution",
      category: "Business Consulting",
      image: "/service4.jpg",
      link: "/casestudies/cyber-security",
    },
    {
      id: 6,
      title: "IT Project Management",
      category: "UI Design",
      image: "/blog-img-9.jpg",
      link: "/casestudies/cyber-security",
    },
    {
      id: 7,
      title: "Cyber Security Management",
      category: "Business Consulting",
      image: "/blog-img-8.jpg",
      link: "/casestudies/cyber-security",
    },
    {
      id: 8,
      title: "Data Backup and Recovery",
      category: "Website Design",
      image: "/blog-img-1.jpg",
      link: "/casestudies/cyber-security",
    },
    {
      id: 9,
      title: "Data Backup and Recovery",
      category: "Website Design",
      image: "/service3.jpg",
      link: "/casestudies/cyber-security",
    },
  ];

  const filteredItems =
    activeFilter === "All"
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === activeFilter);

  return (
    <div className=" lg:px-20 px-4  md:px-10 font-body">
      {/* Section Header */}
      <section className="text-center mb-12">
        <div className="lg:mb-10">
          {/* <h4 className="text-xl bg-gradient-to-r from-primaryOne-0 to-primaryTwo-0 inline-block text-transparent bg-clip-text">
           Portfolios
          </h4> */}
          <h3 className="lg:text-4xl text-2xl mt-14 font-head font-bold text-black">
            Our Latest Work{" "}
            <span className="bg-gradient-to-r from-primaryOne-0 to-primaryTwo-0 inline-block text-transparent bg-clip-text">
              For Our Best Customer
            </span>
          </h3>
          <p className="text-base font-body tracking-wider lg:px-48 lg:mt-3 mt-2 lg:text-center text-justify text-secondaryOne-0">
            At the heart of our work lies a commitment to excellence,
            delivering innovative and sustainable solutions for every project.
            From concept to completion, we ensure each detail is crafted with
            precision and passion, transforming visions into reality.
          </p>
        </div>

        {/* Portfolio Filters */}
        <div className="flex-row lg:justify-center  font-head lg:text-lg  text-md lg:space-x-9 space-y-4 lg:mb-8 mb-5">
  <button
    onClick={() => setActiveFilter("All")}
    className={`${
      activeFilter === "All"
        ? "bg-gradient-to-r from-accentOne-0 to-primaryTwo-0 text-white shadow-lg"
        : "text-gray-800"
    } transition-all duration-300 ease-in-out transform hover:scale-105 hover:text-white hover:bg-accentOne-0 px-4 py-2 rounded-lg font-semibold`}
  >
    All
  </button>
  
  <button
    onClick={() => setActiveFilter("Business Consulting")}
    className={`${
      activeFilter === "Business Consulting"
      ? "bg-gradient-to-r from-accentOne-0 to-primaryTwo-0 text-white shadow-lg"
      : "text-gray-800"
  } transition-all duration-300 ease-in-out transform hover:scale-105 hover:text-white hover:bg-accentOne-0 px-4 py-2 rounded-lg font-semibold`}
>
    Business Consulting
  </button>
  
  <button
    onClick={() => setActiveFilter("UI Design")}
    className={`${
      activeFilter === "UI Design"
      ? "bg-gradient-to-r from-accentOne-0 to-primaryTwo-0 text-white shadow-lg"
      : "text-gray-800"
  } transition-all duration-300 ease-in-out transform hover:scale-105 hover:text-white hover:bg-accentOne-0 px-4 py-2 rounded-lg font-semibold`}
>
    UI Design
  </button>
  
  <button
    onClick={() => setActiveFilter("Website Design")}
    className={`${
      activeFilter === "Website Design"
      ? "bg-gradient-to-r from-accentOne-0 to-primaryTwo-0 text-white shadow-lg"
      : "text-gray-800"
  } transition-all duration-300 ease-in-out transform hover:scale-105 hover:text-white hover:bg-accentOne-0 px-4 py-2 rounded-lg font-semibold`}
>
    Website Design
  </button>
</div>


        {/* Portfolio Section */}
        <div className="grid grid-cols-1 md:grid-cols-2  font-body lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <Link to={item.link} className="relative block group" key={item.id}>
              {/* Image */}
              <div className="relative">
              <img
                src={item.image}
                alt={item.title}
                className="rounded-lg w-full h-80 object-cover transition-transform duration-300 group-hover:scale-105"
              />
              </div>
              <div className="bg-black bg-opacity-75 inset-0  transition-transform duration-500">
</div>

              {/* Content with Arrow */}
              <div className="absolute bottom-0 left-0 right-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="bg-black bg-opacity-60 w-full px-6 py-4 rounded-t-lg flex justify-between items-center transform translate-y-10 group-hover:translate-y-0 transition-transform duration-500">
                  <div className="flex flex-col">
                    <p className="text-md  text-left font-body tracking-wider  text-white">
                      {item.category}
                    </p>
                    <h3 className="text-xl font-head tracking-wide font-bold text-white">
                      {item.title}
                    </h3>
                  </div>
                  {/* Arrow with padding and bg-white */}
                  <div className="p-2 bg-white rounded-full">
                    <FaArrowRight className="text-black" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Case;

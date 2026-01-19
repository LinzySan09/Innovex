import React from "react";
import { FaLinkedin, FaTwitter, FaInstagram } from "react-icons/fa";
import { Timeline } from "antd";
import {
  FaTrophy,
  FaBriefcase,
  FaMobileAlt,
  FaGlobe,
  FaUsers,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import CompanyCulture from "../careers/CompanyCulture";

const teamMembers = [
  { name: "John Doe", position: "CEO", image: "/team1.jpg" },
  { name: "Jane Smith", position: "Lead Developer", image: "/team2.jpg" },
  { name: "Sara Wilson", position: "Project Manager", image: "/team3.jpg" },
  { name: "Mike Johnson", position: "Designer", image: "/team4.jpg" },
  { name: "Emily Davis", position: "Marketing", image: "/team5.jpg" },
  { name: "David Brown", position: "Data Analyst", image: "/team6.jpg" },
];

const achievements = [
  {
    year: "2015",
    title: "Founded",
    description:
      "Our journey began with a mission to provide innovative IT solutions.",
    icon: <FaBriefcase className="text-2xl text-indigo-600" />,
  },
  {
    year: "2017",
    title: "First Major Client",
    description:
      "We signed our first enterprise client, expanding our reach in the industry.",
    icon: <FaTrophy className="text-2xl text-indigo-600" />,
  },
  {
    year: "2018",
    title: "Launched Mobile Solutions",
    description:
      "Introduced mobile app development services to better serve client needs.",
    icon: <FaMobileAlt className="text-2xl text-indigo-600" />,
  },
  {
    year: "2020",
    title: "Global Expansion",
    description:
      "Opened new offices in Europe and Asia, marking our international presence.",
    icon: <FaGlobe className="text-2xl text-indigo-600" />,
  },
  {
    year: "2023",
    title: "100+ Clients",
    description: "Reached a milestone of over 100 satisfied clients worldwide.",
    icon: <FaUsers className="text-2xl text-indigo-600" />,
  },
];

const coreValues = [
  {
    title: "Innovation",
    description:
      "We foster a culture of innovation to drive progress and creativity in our solutions.",
  },
  {
    title: "Integrity",
    description:
      "We uphold the highest standards of integrity in all our actions.",
  },
  {
    title: "Collaboration",
    description: "Teamwork and collaboration are at the heart of our success.",
  },
  {
    title: "Customer Focus",
    description:
      "We prioritize our clients’ needs and strive to exceed their expectations.",
  },
  {
    title: "Excellence",
    description:
      "We are committed to delivering high-quality results in everything we do.",
  },
];

const companyCulture = [
  {
    title: "Continuous Learning",
    description:
      "We believe in lifelong learning, encouraging our team to grow and evolve.",
  },
  {
    title: "Diversity and Inclusion",
    description:
      "We embrace diversity and promote an inclusive environment for all.",
  },
  {
    title: "Work-Life Balance",
    description:
      "We value our employees’ well-being and support a healthy work-life balance.",
  },
  {
    title: "Open Communication",
    description:
      "We foster an environment where open communication is encouraged and valued.",
  },
  {
    title: "Empowerment",
    description:
      "We empower our team members to take initiative and make decisions.",
  },
];

const About = () => {
  const navigate = useNavigate();
  const handleClick = () => {
    navigate("/contact");
  };
  return (
    <>
      <section>
        <div className="relative  bg-secondaryTwo-0 lg:py-10 lg:mt-0 py-6 -mt-10 overflow-hidden">
          <section className="relative  mx-auto px-6 lg:px-20 z-10">
            {/* Split Screen Layout for History Section */}

            {/* Mission Section (Alternating Layout) */}
            <div className="lg:mt-2 grid grid-cols-1 lg:grid-cols-2 gap-16 w-full items-center font-body">
              {/* Mission Visual - Reversed for sm and md screens */}

              {/* Mission Content */}
              <div className=" order-2 lg:order-1  ">
                <h2 className="lg:text-xl mb-3  text-xl font-head  bg-gradient-to-t text-transparent from-primaryOne-0 to-primaryTwo-0 bg-clip-text">
                  Our Mission
                </h2>

                <p className="mt- mb-5 text- font-head  font-bold lg:text-4xl text-2xl ">
                  Building The {" "}
                  <span className="bg-gradient-to-t text-transparent from-primaryOne-0 to-primaryTwo-0 bg-clip-text">
                    Future Together
                  </span>
                </p>
                <p className="text-base  font-body text-justify tracking-wider text-secondaryOne-0 ">
                  At Innovex, Our mission is to empower businesses through
                  cutting-edge technology solutions that drive growth,
                  efficiency, and digital transformation. We provide innovative
                  tools designed to optimize operations and enhance
                  decision-making. By leveraging the latest technological
                  advancements, we help organizations adapt to changing market
                  demands. Our goal is to guide our clients on their digital
                  transformation journey, enabling them to seize new
                  opportunities for success. Together, we unlock the potential
                  of technology to create a more efficient and prosperous
                  future.
                </p>
                {/* <p className="text-base font-body text-justify tracking-wider text-secondaryOne-0 ">
                  We believe in a future where businesses leverage technology to
                  its fullest potential, driving innovation, improving
                  performance, and exceeding customer expectations. Our mission
                  is to be the catalyst for that future.
                </p> */}

                <div className="mt-6 ">
                  <a
                    href=""
                    className="inline-block bg-gradient-to-r from-accentOne-0 to-primaryTwo-0 text-white font-semibold px-8 py-3 rounded-md shadow-md transform transition hover:scale-105 hover:shadow-2xl"
                    onClick={handleClick}
                  >
                    Connect with Us
                  </a>
                </div>
              </div>
              <div className="relative  flex justify-center items-center h-96 lg:h-full lg:w-full  rounded-lg overflow-hidden shadow-xl transform hover:scale-105 transition-transform duration-500 order-1 lg:order-1">
                {/* Card Design */}
                <div className="custom-card">
                  <img
                    src="/blog-img-1.jpg"
                    alt="Our mission image"
                    className="object-cover w-full h-full"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Decorative Elements */}
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#c7ebf6] opacity-20 rounded-full transform translate-x-1/2 translate-y-1/2 blur-lg"></div>
          <div className="absolute top-0 right-0 w-48 h-48 bg-[#c7ebf6] opacity-20 rounded-full transform -translate-x-1/2 -translate-y-1/2 blur-xl"></div>
        </div>
      </section>

<CompanyCulture/>
      {/* Timeline */}
      <div className="py-12 bg-secondaryTwo-0 font-body">
        <section className="max-w-7xl mx-auto px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className=" text-xl font-head  font-bol lg:mb-4 mb-3 bg-gradient-to-t text-transparent from-primaryOne-0 to-primaryTwo-0 bg-clip-text ">
              Our Journey
            </h2>
            <p className="lg:mt-4  text- font-head  font-bold lg:text-4xl text-2xl ">
              Discover{" "}
              <span className="bg-gradient-to-t text-transparent from-primaryOne-0 to-primaryTwo-0 bg-clip-text">
                The Key Milestones
              </span>
            </p>
          </div>

          {/* Timeline */}
          <div className="relative">
            <div className="absolute left-1/2 h-full border-l border-gray-300"></div>
            {achievements.map((achievement, index) => (
              <div
                className={`flex items-start ${
                  index % 2 === 0
                    ? "lg:flex-row flex-col items-center justify-center mb-3"
                    : "lg:flex-row-reverse flex-col items-center justify-center mb-3"
                } my-8`}
              >
                <div className="z-10 w-14 h-14 flex items-center justify-center bg-gradient-to-br from-blue-400 to-purple-400 rounded-full shadow-lg transform transition-transform duration-300 hover:scale-110">
                  <span className="text-3xl text-white">
                    {achievement.icon}
                  </span>
                </div>
                <div className="relative transition-transform transform hover:scale-105 hover:shadow-2xl duration-300 transition-all rounded-lg border-2 border-gray-300 p-6 bg-white shadow-lg mx-4">
                  <h3 className="text- font-semibold text-secondaryOne-0 text-xl font-head hover:text-blue-600 transition-colors duration-300">
                    {achievement.year}- {achievement.title}
                  </h3>
                  <p className="mt-2 text-gray-700 tracking-wide text-lg">
                    {achievement.description}
                  </p>

                  {/* Decorative Water Flow Effect */}
                  <div className="absolute inset-0 rounded-lg overflow-hidden">
                    <div className="absolute top-0 left-0 right-0 bottom-0 bg-gradient-to-b from-transparent to- opacity-20"></div>
                    <div className="absolute top-0 left-0 right-0 bottom-0 bg-accentOne- rounded-lg bg-gradient-to-b from-transparent to-accentOne-0 hover:animate-pulse opacity-10"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div></div>

      <div className="py-10 bg-gray- font-body">
        <section className=" mx-auto px-6  md:px-8 lg:px-20">
          <div className="text-center lmb-12">
            <h2 className="text-xl  font-head   bg-gradient-to-t text-transparent from-primaryOne-0 to-primaryTwo-0 bg-clip-text">
              How We Work
            </h2>
            <h3 className="lg:text-4xl text-2xl  font-head font-bold mt-3">
              Meet Our{" "}
              <span className="bg-gradient-to-t text-transparent from-primaryOne-0 to-primaryTwo-0 bg-clip-text">
                Expert Team
              </span>
            </h3>
            <p className="mt-4 text-secondaryOne-0 max-w-xl font-body t mx-auto text-base tracking-wide">
              Our talented team brings diverse expertise, working together to
              drive innovation and success across various industries.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 lg:mt-5  gap-10">
            {teamMembers.map((member, index) => (
              <div
                key={index}
                className="relative group rounded-lg overflow-hidden shadow-lg bg-white"
              >
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-96 object-cover  rounded-lg transform transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute font-body tracking-wider inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="lg:w-72 lg:h-72 w-52 h-52 bg-gradient-to-r  from-primaryOne-0 to-primaryTwo-0 inset-0 opacity-75 rounded-full flex flex-col items-center justify-center text-white">
                    <h4 className="text-xl font-bold">{member.name}</h4>
                    <p className="text-base font-light">{member.position}</p>
                    <div className="flex tracking-widest space-x-5 bg-white bg-opacity-100 transition-opacity rounded-full p-3 mt-2">
                      <a href="#" className="text-indigo-400  duration-300">
                        <FaLinkedin className="text-xl" />
                      </a>
                      <a href="#" className="text-blue-400  duration-300">
                        <FaTwitter className="text-xl" />
                      </a>
                      <a href="#" className="text-pink-400  duration-300">
                        <FaInstagram className="text-xl" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
};

export default About;

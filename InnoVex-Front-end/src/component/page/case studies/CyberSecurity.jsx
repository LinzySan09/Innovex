import React from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import CtaSection from "../home/CtaSection";
import Banner from "../../common/Banner";

const CyberSecurity = () => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/contact");
  };

  return (
    <>
    <Banner/>
    <div className="px-4 lg:px-20 py-2 font-body">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primaryOne-0 to-primaryTwo-0 text-white py-14 px-6 rounded-lg shadow-lg">
        <h1 className="text-2xl lg:text-4xl font-head font-extrabold text-center mb-4">
          Cyber Security Management
        </h1>
        <p className="text-lg tracking-wide text-center lg:px-20 mb-4">
          We provide comprehensive cybersecurity solutions to protect your
          business from modern threats. Our team ensures your data and systems
          are secure, reliable, and compliant with the latest industry
          standards.
        </p>
        <img
          src="/blog-img-3.jpg"
          alt="Cyber Security"
          className="w-full h-64 md:h-80 lg:h-96 object-cover object-center rounded-lg mt-6"
        />
      </div>

      {/* Overview Section */}
      <div className="mt-12">
        <h2 className="text-2xl font-head font-bold text-gray-800">Overview</h2>
        <p className="mt-4 text-secondaryOne-0 tracking-wider text-justify text-base">
        In an era where data breaches and cyberattacks are increasingly
          common, cybersecurity has become a top priority for businesses of all
          sizes. One of the leading cybersecurity firms, TechShield Solutions,
          was hired by a large e-commerce company to revamp their cybersecurity
          infrastructure. The company had been facing an escalating number of
          cyber threats, including attempted breaches, phishing attacks, and
          malware infiltration. The objective of the project was to protect
          sensitive customer data, ensure regulatory compliance, and build a
          resilient defense system to prevent future attacks. This involved
          implementing cutting-edge security measures, monitoring solutions, and
          robust incident response protocols.        </p>
      </div>

      {/* Project Details Section */}
      <div className="py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Problems, Solutions, Results */}
          <div className="lg:col-span-2">
            {/* Problems Section */}
            <h2 className="text-2xl font-head font-bold text-gray-800">
              Problems
            </h2>
            <p className="mt-4 text-secondaryOne-0 tracking-wider text-justify text-base">
            Before partnering with TechShield Solutions, the e-commerce
              company was struggling with several critical security challenges.
              They had outdated firewalls and intrusion detection systems,
              leaving their network vulnerable to unauthorized access. Several
              high-profile phishing attacks had targeted their employees,
              leading to potential data leaks. Their cybersecurity monitoring
              was fragmented, with multiple tools but no centralized platform to
              detect and respond to threats in real time. The company also
              lacked a formal incident response plan, making it difficult to
              respond to security breaches quickly and efficiently.            </p>
              

            {/* Solutions Section */}
            <div className="lg:flex justify-between items-center bg-white py-8 mt-8 lg:mt-1">
              <div className="lg:w-[40%]">
                <h2 className="text-2xl font-head font-bold text-gray-800 mb-5">
                  Solutions
                </h2>
                <ul className="list-none cursor-pointer space-y-4">
                  {[
                    "Full business control",
                    "User dashboard & analytics",
                    "Regular update monitoring",
                    "Cutting-edge security protocols",
                    "Comprehensive threat detection",
                    "Incident response planning",
                  ].map((solution, index) => (
                    <li
                      key={index}
                      className="flex items-center space-x-4 group"
                    >
                      <span className="flex justify-center items-center w-4 h-4 bg-primaryOne-0 rounded-full text-primaryOne-0 text-xl shadow-md transition-transform transform group-hover:scale-110">
                        <i className="fas fa-check-circle"></i>
                      </span>
                      <p className="text-lg font-body text-secondaryOne-0 transition-transform duration-300 ease-in-out transform group-hover:translate-x-2">
                        {solution}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:w-[60%] px-6 mt-6 lg:mt-0">
                <img
                  src="/blog-img-5.jpg"
                  alt="Business Team"
                  className="w-full h-64 lg:h-80 rounded-lg shadow-lg"
                />
              </div>
            </div>

            {/* Results Section */}
            <div className="mt- bg-gradient-to-r from-gray-200 to-gray-100 p-8 rounded-lg shadow-inner">
              <h2 className="text-2xl font-head font-bold text-gray-800">
                Results
              </h2>
              <p className="mt-3 text-secondaryOne-0 tracking-wider text-justify text-base">
              Overall, the company’s cybersecurity posture is now
              significantly stronger, with improved resilience against both
              external and internal threats, enabling safe business operations
              in the digital marketplace.              </p>
            </div>
          </div>

          {/* Right Column - Project Information */}
          <div className="space-y-8">
            <button
              onClick={handleClick}
              className="bg-gradient-to-r from-primaryOne-0 to-primaryTwo-0 text-white w-full py-3 hover:bg-gradient-to-r hover:from-primaryTwo-0 hover:to-primaryOne-0 rounded-xl font-head font-bold animate-shake"
            >
              Need This Project?
            </button>

            <div className="bg-secondaryTwo-0 p-6 rounded-lg shadow-md">
              <h2 className="text-2xl font-bold text-gray-800 font-head mb-6">
                Project Information
              </h2>

              <div className="mb-4">
                <h3 className="text-primaryOne-0 font-head font-semibold">
                  Project Name:
                </h3>
                <p className="text-secondaryOne-0 py-1 font-body">
                  Cyber Security Management Landing Page
                </p>
              </div>

              <div className="mb-4">
                <h3 className="text-primaryOne-0 font-head font-semibold">
                  Client:
                </h3>
                <p className="text-secondaryOne-0 py-1 font-body">
                  ThemeJunction
                </p>
              </div>

              <div className="mb-4">
                <h3 className="text-primaryOne-0 font-head font-semibold">
                  Category:
                </h3>
                <p className="text-secondaryOne-0 py-1 font-body">
                  Website, Landing Page
                </p>
              </div>

              <div className="mb-4">
                <h3 className="text-primaryOne-0 font-head font-semibold">
                  Start Date:
                </h3>
                <p className="text-secondaryOne-0 py-1 font-body">
                  10 February, 2024
                </p>
              </div>

              <div className="mb-4">
                <h3 className="text-primaryOne-0 font-head font-semibold">
                  End Date:
                </h3>
                <p className="text-secondaryOne-0 py-1 font-body">
                  29 February, 2024
                </p>
              </div>

              <div className="mb-4">
                <h3 className="text-primaryOne-0 font-head font-semibold">
                  Budgets:
                </h3>
                <p className="text-secondaryOne-0 py-1 font-body">$10,500.00 USD</p>
              </div>

              {/* Social Media Icons */}
              <div className="flex justify-center space-x-4">
                <a
                  href="#"
                  className="text-gray-500 hover:text-white bg-white border-2 border-gray-300 rounded-full p-2 hover:bg-primaryOne-0 hover:border-primaryOne-0 transition"
                >
                  <FaFacebookF className="text-xl" />
                </a>
                <a
                  href="#"
                  className="text-gray-500 hover:text-white bg-white border-2 border-gray-300 rounded-full p-2 hover:bg-primaryOne-0 hover:border-primaryOne-0 transition"
                >
                  <FaTwitter className="text-xl" />
                </a>
                <a
                  href="#"
                  className="text-gray-500 hover:text-white bg-white border-2 border-gray-300 rounded-full p-2 hover:bg-primaryOne-0 hover:border-primaryOne-0 transition"
                >
                  <FaLinkedinIn className="text-xl" />
                </a>
                <a
                  href="#"
                  className="text-gray-500 hover:text-white bg-white border-2 border-gray-300 rounded-full p-2 hover:bg-primaryOne-0 hover:border-primaryOne-0 transition"
                >
                  <FaInstagram className="text-xl" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      
    </div>
    <CtaSection/>
    </>
  );
};

export default CyberSecurity;

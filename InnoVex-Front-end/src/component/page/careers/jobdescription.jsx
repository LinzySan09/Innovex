import React from "react";
import Banner from "../../common/Banner";
import UploadCVBanner from "./uploadCV";
import {
  FaBuilding,
  FaCalendarAlt,
  FaFacebook,
  FaFacebookF,
  FaInstagram,
  FaInstagramSquare,
  FaMapMarkerAlt,
  FaMoneyBillWave,
  FaTwitter,
  FaTwitterSquare,
} from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa6";
import CtaSection from "../home/CtaSection";

const JobDescription = () => {
  return (
    <>
      <Banner />
      <div className="bg-gray- min-h-screen lg:p-6 px-4 lg:px-20 font-body ">
        <div className=" space-y-8">
          {/* Header Section */}
          <div className="lg:p-6 px-4 py-3 bg-secondaryTwo-0 shadow-md rounded-md lg:flex justify-between items-start space-y-4 md:space-y-0 md:flex-row cursor-pointer">
            <div className="lg:flex lg:items-center   lg:space-x-7">
              <img
                src="/findjob1.jpg"
                alt="Company Logo"
                className="w-32 h-32"
              />
              <div>
                <div className="flex py-5 lg:py-0 space-x-2 mb-2">
                  <span className="lg:px-3 lg:py-1 px-2 py-1 text-sm bg-green-200 tracking-wide text-green-800 rounded-md">
                    Full Time
                  </span>
                  <span className="lg:px-3 lg:py-1 px-2 py-1 text-sm bg-pink-200 tracking-wide text-pink-800 rounded-md">
                    Freelance
                  </span>
                  <span className="lg:px-3 lg:py-1 px-2 py-1 text-sm bg-orange-200 tracking-wide text-orange-800 rounded-md">
                    Internship
                  </span>
                </div>
                <h1 className="font-bold lg:py-1 lg:mt-0 -mt-3 font-head lg:text-2xl text-xl">
                  Bank Transfer Operations Team Leader
                </h1>
                <div className="py-2 ">
                  <div className="flex lg:flex-row flex-col  lg:gap-16">
                    <p className="text-primaryOne-0 lg:text-xl text-md font-semibold ">
                      Coding Agency
                    </p>
                    <div className="flex lg:gap-2 gap-1 mt-2   lg:mt-0 items-center">
                     <p> <FaCalendarAlt className="text-primaryOne-0 lg:text-base text-sm" /></p>
                      <p className="text-secondaryOne-0 text-base mt-1">
                        Posted 1 Week Ago
                      </p>
                    </div>
                  </div>
                  <div className="flex lg:flex-row flex-col lg:gap-16 space-y-1 lg:py-2 lg:text-right">
                    <div className="flex">
                      <p className="text-gray-600">
                        <FaBuilding className="inline text-primaryOne-0 text-base mr-2" />
                      </p>
                      <p className="text-gray-600">
                        
                        Category: <span className="font-body text-secondaryOne-0 lg:text-lg text-md">
                          Bank & Institution
                        </span>
                      </p>
                    </div>
                    <div className="flex">
                    <p className="text-gray-600">
                      <FaMapMarkerAlt className="inline text-primaryOne-0 text-base mr-2" /></p>
                      <p className="text-gray-600"> Location: <span className="font-body lg:text-lg text-md text-secondaryOne-0">
                        Hicks St Brooklyn, NY
                      </span>
                    </p>
                    </div>
                    <p className="text-gray-600">
                      <FaMoneyBillWave className="inline text-primaryOne-0 text-base mr-2" />
                      Salary: <span className="font-body lg:text-lg text-md text-secondaryOne-0">
                        $20 - $30 Per Hour
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Job Overview & Description Section */}
          <div className="flex flex-col md:flex-row  space-y-8 md:space-y-0 md:space-x-8">
            <div className=" space-y-4 shadow- rounded- w-full md:w-[30%]">
              <div className="bg-secondaryTwo-0 rounded-lg shadow-md p-6">
                <h2 className="font-bold text-xl font-head mb-4">Job Overview</h2>
                <ul className="space-y-3  text-secondaryOne-0">
                  <li className="flex justify-between">
                    <p className="text-base text-gray-800">Published On:</p> <p className="text-gray-500 text-base" > Vacancy </p>
                  </li>
                  <li className="flex justify-between">
                    <p className="text-base text-gray-800">Vacancy:</p><p className="text-gray-500 text-base"> 01 </p>
                  </li>
                  <li className="flex justify-between">
                    <p className="text-base text-gray-800">Job Type:</p> <p className="text-gray-500 text-base"> Part Time</p>
                  </li>
                  <li className="flex justify-between">
                    <p className="text-base text-gray-800"> Experience:</p> <p className="text-gray-500 text-base">3 Years </p>
                  </li>
                  <li className="flex justify-between">
                    <p className="text-base text-gray-800">Job Location:</p><p className="text-gray-500 text-base"> New York, USA </p>
                  </li>
                  <li className="flex justify-between">
                    <p className="text-base text-gray-800">Category:</p><p className="text-gray-500 text-base"> Finance </p>
                  </li>
                  <li className="flex justify-between">
                    <p className="text-base text-gray-800">Gender:</p><p className="text-gray-500 text-base"> Both </p>
                  </li>
                  <li className="flex justify-between">
                    <p className="text-base text-gray-800">Application Due:</p> <p className="text-gray-500 text-base"> 05.05.2024</p>
                  </li>

                  <li className="flex justify-between">
                    <p className="text-base text-gray-800 mt-1">Share: </p> <p className="text-gray-500 text-base">   <div className="flex justify-center mt- space-x-3">
              <a
                href="#"
                className="text-white bg-slate-500 border-slate-300 bg- border-2 rounded-full p-2 hover:bg-primaryOne-0 hover:border-0 hover:border-primaryOne-0 transition"
              >
                <FaFacebookF className="lg:text-xl text-m " />
              </a>
              <a
                href="#"
                className="text-white bg-slate-500 border-slate-300 border-2  rounded-full p-2 hover:bg-primaryOne-0 hover:border-primaryOne-0 transition"
              >
                <FaTwitter className="lg:text-xl text-m" />
              </a>
              <a
                href="#"
                className="text-white bg-slate-500 border-slate-300 border-2  rounded-full p-2 hover:bg-primaryOne-0 hover:border-primaryOne-0 transition"
              >
                <FaInstagram className="lg:text-xl text-m" />
              </a>
              <a
                href="#"
                className="text-white bg-slate-500 border-slate-300 border-2  rounded-full p-2 hover:bg-primaryOne-0 hover:border-primaryOne-0 transition"
              >
                <FaLinkedinIn className="lg:text-xl text-md" />
              </a>
            </div></p>
                  </li>
                </ul>
               
              </div>

              <div class=" p-">
                {/* <!-- Employer Location Section --> */}
                <div class="bg-secondaryTwo-0 rounded-lg shadow-md p-6 w-full ">
                  <h2 class="text-xl  font-head font-bold mb-4">Employer Location</h2>
                  <iframe
                    class="w-full h-48 rounded-lg"
                    src="https://www.google.com/maps/embed?pb=..."
                    allowfullscreen=""
                    loading="lazy"
                  ></iframe>
                </div>
              </div>

              <div class="bg-secondaryTwo-0 rounded-lg shadow-md p-6 mb-8">
                <h2 class="text-xl font-head font-bold mb-4">Job Skills</h2>
                <div class="flex flex-wrap gap-2 cursor-pointer">
                  <span class="bg-green-100 text-green-800 hover:bg-primaryOne-0 hover:text-white py-1 px-3 rounded-md">
                    Prototyping
                  </span>
                  <span class="bg-green-100 text-green-800 hover:bg-primaryOne-0 hover:text-white py-1 px-3 rounded-md">
                    New Layout
                  </span>
                  <span class="bg-green-100 text-green-800 hover:bg-primaryOne-0 hover:text-white py-1 px-3 rounded-md">
                    Agile
                  </span>
                  <span class="bg-green-100 text-green-800 hover:bg-primaryOne-0 hover:text-white py-1 px-3 rounded-md">
                    Resumes
                  </span>
                  <span class="bg-green-100 text-green-800 hover:bg-primaryOne-0 hover:text-white py-1 px-3 rounded-md">
                    Skills
                  </span>
                  <span class="bg-green-100 text-green-800 hover:bg-primaryOne-0 hover:text-white py-1 px-3 rounded-md">
                    Career
                  </span>
                </div>
              </div>
            </div>

            {/* Job Description */}
            <div className="lg:p-6 px-4 font-body w-full md:w-[70%]">
              <h2 className="font-bold font-head  text-xl mb-4">Job Description</h2>
              <p className="text-secondaryOne-0 text-base font-body text-justify tracking-wider mb-4">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Feugiat
                enim a erat sit vulputate elementum orci. Risus nec viverra
                ornare venenatis proin ac varius tristique ut. Vitae egestas
                tellus amet nulla cursus.ands Pellentesque placerat maecenas
                egestas ullamcorper sed nunc. Vitae egestas tellus amet nulla
                something loss Pellentesque placerat maecenas egestas
                ullamcorper sed nunc.ands Pellentesque placerat maecenas
                egestas ullamcorper sed nunc. Vitae egestas tellus amet nulla
                something loss Pellentesque placerat maecenas egestas
                ullamcorper sed nunc.ands Pellentesque placerat maecenas
                egestas ullamcorper sed nunc. Vitae egestas tellus amet nulla
                something loss Pellentesque placerat maecenas egestas
                ullamcorper sed nunc.
              </p>
              <p className="text-secondaryOne-0 text-base font-body text-justify tracking-wider mb-4">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Feugiat
                enim a erat sit vulputate elementum orci. Risus nec viverra
                ornare venenatis proin ac varius tristique ut. Vitae egestas
                tellus amet nulla cursus.ands Pellentesque placerat maecenas
                egestas ullamcorper sed nunc. Vitae egestas tellus amet nulla
                something loss Pellentesque placerat maecenas egestas
                ullamcorper sed nunc.
              </p>

              <h3 className="font-bold font-head  text-xl mb-4">
                Key Responsibilities
              </h3>
              <ul className="list-disc font-body text-base tracking-wide text-justify text-secondaryOne-0 pl-5 space-y-2">
                <li>
                  You have at least 3 years' experience working as a Product
                  Designer.
                </li>
                <li>
                  You have experience using Sketch and InVision or Framer.
                </li>
                <li>
                  You have previous experience working in an agile environment –
                  Think two-week sprints.
                </li>
                <li>
                  You are familiar with Jira and Confluence in your workflow.
                </li>
                <li>
                  Present your work to the wider business at Show & Tell
                  sessions.
                </li>
                <li>
                  You have previous experience working in an agile environment –
                  Think two-week sprints.
                </li>
                <li>
                  You are familiar with Jira and Confluence in your workflow.
                </li>
                <li>
                  Present your work to the wider business at Show & Tell
                  sessions.
                </li>
              </ul>

              {/* <!-- Skills & Experience Section --> */}
              <div class=" py-5">
                <h2 class="text-2xl font-bold mb-4">Skill & Experience</h2>
                <ul className="list-disc font-body text-base tracking-wide text-justify text-secondaryOne-0 pl-5 space-y-2">
                  <li>
                    You have at least 3 years' experience working as a Product
                    Designer.
                  </li>
                  <li>
                    You have experience using Sketch and InVision or Framer.
                  </li>
                  <li>
                    You have previous experience working in an agile environment
                    – Think two-week sprints.
                  </li>
                  <li>
                    You are familiar with Jira and Confluence in your workflow.
                  </li>
                  <li>
                    Present your work to the wider business at Show & Tell
                    sessions.
                  </li>
                </ul>
              </div>
              <div class="bg-secondaryTwo-0 rounded-lg shadow-md lg:p-6 p-5 lg:flex  gap-6">
                <div className="flex">
                <p className="mt-2 text-lg font-body ">Share Post:</p>
                </div>
                <div className="flex justify-cente space-x-2 lg:space-x-6">
              <a
                href="#"
                className="text-gray-500 hover:text-white bg-white border-slate-300  border-2 rounded-full p-2 hover:bg-primaryOne-0 hover:border-primaryOne-0 transition"
              >
                <FaFacebookF className="text-2xl " />
              </a>
              <a
                href="#"
                className="text-gray-500 hover:text-white bg-white border-slate-300 border-2  rounded-full p-2 hover:bg-primaryOne-0 hover:border-primaryOne-0 transition"
              >
                <FaTwitter className="text-2xl" />
              </a>
              <a
                href="#"
                className="text-gray-500 hover:text-white bg-white border-slate-300 border-2  rounded-full p-2 hover:bg-primaryOne-0 hover:border-primaryOne-0 transition"
              >
                <FaInstagram className="text-2xl" />
              </a>
              <a
                href="#"
                className="text-gray-500 hover:text-white bg-white border-slate-300 border-2  rounded-full p-2 hover:bg-primaryOne-0 hover:border-primaryOne-0 transition"
              >
                <FaLinkedinIn className="text-2xl" />
              </a>
            </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <UploadCVBanner />
      <CtaSection/>
    </>
  );
};

export default JobDescription;

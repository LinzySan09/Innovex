import React from "react";

const CompanyCulture = () => {
  const cultureCards = [
    {
      title: "Inclusive Work Environment",
      content:
        "We value diversity and ensure everyone feels a sense of belonging.",
    },
    {
      title: "Career Growth",
      content:
        "Opportunities for professional growth through training and mentorship.",
    },
    {
      title: "Remote Work Flexibility",
      content: "Work from anywhere with flexible remote work options.",
    },
    {
      title: "Team Building",
      content: "Regular team-building activities to strengthen collaboration.",
    },
    {
      title: "Health & Wellness",
      content: "Access to health programs and gym memberships.",
    },
    {
      title: "Open Communication",
      content: "An open-door policy for sharing ideas and feedback.",
    },
  ];

  return (
    <>
    










      <div className="flex flex-col lg:flex-row py-10 gap-10 lg:px-20 px-4">
      {/* Left Section with Images */}
      <div className="relative flex  h-full  flex-col justify-center items-center">
      <div className="flex space-x-1 mb- justify-center   lg:mb-0 ">
              {/* Image 1 */}
              <img
                src="/about-img1.jpg" 
                alt="Team Member 1"
                className="lg:w-80 lg:h-full h-60  w-64 rounded-tr-[100px] rounded-bl-[120px] object-cover"
              />
              {/* Image 2 */}
              <img
                src="/about-img2.jpg" 
                alt="Team Member 2"
                className="lg:w-80 lg:h-full h-60 w-64 rounded-tl-[100px] rounded-br-[100px] object-cover"
              />
            </div>
      </div>

      {/* Right Section */}
      <div className="flex-1 flex flex-col justify-center ">
      <h2 className="lg:text-4xl text-2xl font-bold font-head lg:mb-5 mb-3">
              Company Benefits{" "}
              <span className="bg-gradient-to-r inset-0 from-primaryOne-0 to-primaryTwo-0 text-transparent bg-clip-text">
                {" "}
                &Work Culture
              </span>
            </h2>
            <div className="mt-  text-left lg:mb-6">
              <p className="text-base tracking-wider text-justify text-secondaryOne-0">
                Our company offers a comprehensive benefits package designed to
                support the well-being and growth of our employees. We provide
                competitive healthcare coverage, including medical, dental, and
                vision plans. Employees enjoy flexible working hours and the
                option to work remotely, promoting a healthy work-life balance.
                We offer generous vacation days and paid time off to recharge.
               
              </p>
            </div>

            {/* Grid of Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-2 py-3 px- lg:py-0 gap-6">
              {cultureCards.map((card, index) => (
                <div
                  key={index}
                  className="flex cursor-pointer items-center bg-white border border-gray-200 rounded-lg p-4 hover:shadow-lg transition-shadow duration-300 ease-in-out"
                >
                  {/* Number with Padding */}
                  <div className="mr-4">
                    <div className="w-10 h-10 bg-green-200 text-green-800 font-bold flex items-center justify-center rounded-full p-2">
                      {index + 1}
                    </div>
                  </div>

                  {/* Card Content */}
                  <div>
                    <h3 className="text-md text-gray-900  font-body  mb-2">
                      {card.title}
                    </h3>
                    {/* <p className="text-gray-600">{card.content}</p> */}
                  </div>
                </div>
              ))}
            </div>

        <div>
        {/* <div className=" lg:py-4">
          <a
            href=""
            className="bg-gradient-to-r from-accentOne-0 to-primaryTwo-0 text-white lg:px-6 lg:py-3 md:px-4 py-3 px-4 rounded-md hover:from-primaryTwo-0 hover:to-accentOne-0 transition duration-300 hover:border-clip-border"
          onClick={handleClick}
          >
            Know More
          </a>
        </div> */}
        </div>
      </div>
    </div>
    </>
  );
};

export default CompanyCulture;

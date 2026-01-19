import React from "react";

const History = () => {
  return (
    <div className="flex flex-col lg:flex-row py-14 gap-5 lg:px-16">
      {/* Left Section with Images */}
      <div className="relative flex-1 h-full flex flex-col justify-center items-center">
        {/* First Image - Top Center */}
        <div className="w-32 animate-zoomIn h-32  border-2 p-3  rounded-full hidden lg:block flex items-center justify-center   lg:mr-32 lg:mb-10 animate-zoom ">
          <img
            src="/h1-about-img-2.png" // Replace with your image path
            alt="Circle 2"
            className="w-full h-full rounded-full "
          />
        </div>

        {/* Second Row - Larger Images Positioned for Larger Screens */}
        <div className="relative w-full flex justify-center items-center">
          <div className="w-52 animate-zoomIn  h-52 hidden lg:block flex border-2 p-3 rounded-full  items-center justify-center lg:absolute lg:left-10 lg:top-2 animate-zoom ">
            <img
              src="/h1-about-img-3.png" // Replace with your image path
              alt="Circle 3"
              className="w-full h-full rounded-full"
            />
          </div>
        
        </div>

        {/* Third Image - Bottom Right Aligned; */}
        <div className="w-28 animate-zoomIn h-28 hidden  lg:block border-2 p-3 rounded-full flex  items-center justify-center mt- lg:absolute lg:top-72 lg:right- animate-zoom ">
          <img
            src="/h1-about-img-4.png" // Replace with your image path
            alt="Circle 4"
            className="w-full h-full rounded-full"
          />
        </div>
        <div className="w-72 animate-zoomIn h-72  border-2 p-3 rounded-full  flex items-center justify-center lg:absolute lg:right-2 lg:top-0 animate-zoom ">
            <img
              src="/h1-about-img-1.png" // Replace with your image path
              alt="Circle 1"
              className="w-full h-full rounded-full"
            />
          </div>
      </div>

      {/* Right Section */}
      <div className="flex-1 flex flex-col justify-center px-4">
        <h1 className="text-xl font-head mb-2 bg-gradient-to-r from-primaryOne-0 to-primaryTwo-0 inline-block text-transparent bg-clip-text">
          Our History
        </h1>
        <h2 className="lg:text-4xl text-2xl font-bold font-head mb-4">
          Making Your Business{" "}
          <span className="bg-gradient-to-r from-primaryOne-0 to-primaryTwo-0 inline-block text-transparent bg-clip-text">
            More Unique
          </span>
        </h2>
        <p className="font-body text-justify text-secondaryOne-0 text-base tracking-wider mb-3">
        Founded in [Year], Innovex started with the goal of
                  transforming businesses through innovative IT solutions. Over
                  the years, we’ve grown into a leading IT firm, providing
                  cutting-edge technology solutions across multiple industries,
                  empowering businesses to thrive in the digital age.
        </p>
        <p className="font-body text-justify text-secondaryOne-0 text-base tracking-wider mb-5">
        From humble beginnings to industry leadership, our history is
                  a testament to the trust our clients have in our ability to
                  deliver exceptional results. We continue to push boundaries
                  with a vision for the future, embracing technology that drives
                  change.  From humble beginnings to industry leadership, our history is
                  a testament to the trust our clients have in our ability to
                  deliver exceptional results. We continue to push boundaries
                  with a vision for the future, embracing technology that drives
                  change.
        </p>

        <div>
        
        </div>
      </div>
    </div>
  );
};

export default History;

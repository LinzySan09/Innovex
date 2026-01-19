import React,{useState} from 'react'
import { motion } from 'framer-motion';
import Slider from "react-slick";

const Culture = () => {

    const [currentSlide, setCurrentSlide] = useState(0);

    const sliderSettings = {
      dots: true,
      infinite: true,
      speed: 500,
      slidesToShow: 1,
      slidesToScroll: 1,
      arrows: false,
      autoplay: false,
      appendDots: dots => (
        <div
          style={{
            backgroundColor: "transparent",
            borderRadius: "10px",
            padding: "20px",
            position: 'absolute',
            bottom: '-50px',
            display: 'flex',
            justifyContent: 'center',
            width: '100%',
          }}
        >
          <ul style={{ margin: "0", display: 'flex' }}> {dots} </ul>
        </div>
      ),
      customPaging: (i) => (
        <div
          style={{
            width: "12px",
            height: "12px",
            borderRadius: "50%",
            background: i === currentSlide ? "linear-gradient(90deg, rgba(207,137,57,1) 0%, #f9893f 50%)" : "#ddd",
            cursor: "pointer",
            transition: "background 0.3s ease",
            opacity: i === currentSlide ? 1 : 0.5,
          }}
        />
      ),
      afterChange: (current) => setCurrentSlide(current),
    };
  
    const headingVariants = {
      hidden: { opacity: 0 },
      visible: (i) => ({
        opacity: 1,
        transition: {
          delay: i * 0.04,
        },
      }),
    };
  
    const paragraphVariants = {
      hidden: { opacity: 0, y: 20 },
      visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
    };
  return (
   <>
   
   
   <div className=''>
      <section className="relative flex flex-col md:gap-6 lg:flex-row px-6 lg:px-20  md:py-10 bg-gray-100 rounded-3xl">
        {/* Left Section */}
        <div className="w-full lg:w-1/2 md:p-4 py-8 md:py-16 space-y-6 bg-[url('./serice-two-img.png')]">
          {/* First Heading with Letter Animation */}
          <motion.div className="text-3xl md:text-4xl  tracking-wide lg:text-4xl font-bold font-heading  mb-4 text-black">
            {"Unforgettable Company Outings: Days of Adventure, Laughter, and Unity".split("").map((letter, index) => (
              <motion.span key={index} custom={index} variants={headingVariants} initial="hidden" animate="visible">
                {letter}
              </motion.span>
            ))}
          </motion.div>

          {/* Animated Paragraph with Border and Number */}
          <div className='py-2 relative cursor-pointer group'>
          {/* <div className="absolute -top-14 right-5 bg-[#f9893f] p-4 text-white font-bold rounded-br-lg text-2xl rounded-full ">01</div> */}

            <motion.div
              className="relative py-4 bg-white rounded-3xl hover:border-l-8 shadow-lg border-2 hover:border-white  hover:border-4 overflow-hidden"
              variants={paragraphVariants}
              initial="hidden"
              animate="visible"
            >
              {/* Number positioned at the top right */}
              <p className="text-base font-medium px-4 py-1 text-justify  font-description text-gray-800 hover:text-white relative z-10">
                Our company outings are not just about getting away from the desk; they're about creating lasting memories and strengthening team relationships. These days of adventure allow us to step outside our routines and connect in a fun and relaxed environment.
              </p>
              <div className="absolute inset-0 bg-[#f6b544] transform translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-in-out z-0" />
            </motion.div>
          </div>
        </div>

        {/* Right Section with Overlapping Images */}
        <div className="w-full lg:w-1/2 relative">
          {/* Background Images */}
          {/* <div className="absolute top-0 left-0 w-full h-full z-0">
            {/* First Image with Continuous Animation */}
            {/* <motion.img
              src="/project-rs.png"
              alt="Background 1"
              className="w-2/3 h-[500px] absolute -top-9 left-64 transform -translate-x-1/4 z-10 opacity-80"
              style={{ filter: 'brightness(1.7)'}}  
              animate={{ y: [0, -20, 0] }} // Y-axis animation
              transition={{
                duration: 3,
                ease: "easeInOut",
                repeat: Infinity,
                repeatType: "loop", // Loop animation
              }}
            />
            
            {/* Second Image with Continuous Animation */}
            {/* <motion.img
              src="/project-ws.png"
              alt="Background 2"
              className="w-2/3 h-[500px] absolute top-50 left-64 transform z-10 opacity-50"
              style={{ filter: 'brightness(.7)'}}  
              animate={{ y: [0, 20, 0] }} // Opposite direction Y-axis animation
              transition={{
                duration: 3,
                ease: "easeInOut",
                repeat: Infinity,
                repeatType: "loop", // Loop animation
              }}
            />
          </div>   */}

          {/* Image Slider */}
          <div className="relative">
            <Slider {...sliderSettings}>
              {/* Slides */}
              {[1, 2, 3].map((slide) => (
                <div key={slide} className="grid grid-cols-2 gap-4">
                  <div className='flex gap-4 md:gap-8 justify-center items-center'>
                    <div className="h-32 md:h-40 overflow-hidden">
                      <img src="/service1.jpg" alt="small1" className="w-full h-full object-cover transition-transform duration-1000 ease-in-out hover:scale-110" />
                    </div>
                    <div className="h-48 md:h-60 overflow-hidden">
                      <img src="/service2.jpg" alt="big1" className="w-full h-full object-cover transition-transform duration-1000 ease-in-out hover:scale-110" />
                    </div>
                  </div>
                  <div className='flex gap-2 md:gap-3 py-2 md:py-3'>
                    <div className="w-full h-28 md:h-40 overflow-hidden">
                      <img src="/service3.jpg" alt="medium1" className="w-full h-full object-cover transition-transform duration-1000 ease-in-out hover:scale-110" />
                    </div>
                    <div className="w-full h-36 md:h-52 overflow-hidden">
                      <img src="/service1.jpg" alt="small2" className="w-full h-full object-cover transition-transform duration-1000 ease-in-out hover:scale-110" />
                    </div>
                    <div className="w-full h-24 md:h-28 overflow-hidden">
                      <img src="/slide-2.webp" alt="medium2" className="w-full h-full object-cover transition-transform duration-1000 ease-in-out hover:scale-110" />
                    </div>
                  </div>
                </div>
              ))}
            </Slider>
          </div>
        </div>
      </section>
    </div>
   </>
  )
}

export default Culture

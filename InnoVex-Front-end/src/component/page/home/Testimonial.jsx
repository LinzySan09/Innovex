import React, { useRef, useState } from "react";
import { FaStar } from "react-icons/fa";
import Slider from "react-slick";

const TestimonialSection = () => {
  const sliderRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const settings = {
    dots: false,
    infinite: true,
    speed: 500, // Adjust speed for smoother effect
    autoplay: true, // Enable auto-slide
    autoplaySpeed: 3000, // Time interval between each slide (3 seconds)
    slidesToShow: 3,
    slidesToScroll: 1,
    fade: false, // Set to 'true' for a fade transition effect, or leave as false for a sliding effect
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };
  

  const testimonials = [
    {
      id: 1,
      image: "author1.jpg",
      name: "Lincy",
      rating: 5,
      role: "Developer",
      text: "Lorem ipsum dolor sit amet consectetur adipisicing elit,Lorem ipsum dolor sit amet consectetur adipisicing elit,Lorem ipsum dolor sit amet consectetur adipisicing elit,Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    },
    {
      id: 2,
      image: "author2.jpg",
      name: "John",
      rating: 4,
      role: "Designer",
      text: "Aut consectetur impedit rem perferendis corporis dolor,Lorem ipsum dolor sit amet consectetur adipisicing elit,Lorem ipsum dolor sit amet consectetur adipisicing elit,Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    },
    {
      id: 3,
      image: "author3.jpg",
      name: "Sara",
      rating: 4,
      role: "Marketer",
      text: "Culpa maiores ex, vero veritatis dignissimos voluptatibus vitae,Lorem ipsum dolor sit amet consectetur adipisicing elit,Lorem ipsum dolor sit amet consectetur adipisicing elit,Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    },
    {
      id: 4,
      image: "author1.jpg",
      name: "Mike",
      rating: 5,
      role: "Manager",
      text: "Qui dolores laudantium commodi accusamus architecto,Lorem ipsum dolor sit amet consectetur adipisicing elit,Lorem ipsum dolor sit amet consectetur adipisicing elit,Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    },
    {
      id: 5,
      image: "author2.jpg",
      name: "Emily",
      rating: 5,
      role: "CEO",
      text: "Dignissimos voluptatibus vitae officia accusamus architecto,Lorem ipsum dolor sit amet consectetur adipisicing elit,Lorem ipsum dolor sit amet consectetur adipisicing elit,Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    },
  ];

  const handleDotClick = (index) => {
    setCurrentIndex(index);
    sliderRef.current.slickGoTo(index);
  };

  return (
    <div className="bg-secondaryTwo-0 mb-3 lg:mt-10 py-16 lg:px-20 px-4">
      {/* Heading Section */}
      <div className=" flex lg:flex-row flex-col   lg:justify-between lg:items-start   mb-8">
        <div className="lg:w-[55%] font-head">
          <h2 className="text-xl font-head lg:mb-3 mb-2 bg-gradient-to-r from-primaryOne-0 to-primaryTwo-0 inline-block text-transparent bg-clip-text">
            Testimonials
          </h2>
          <h3 className="lg:text-4xl text-2xl font-head font-bold">
            What Our Customer{" "}
            <span className="bg-gradient-to-r from-primaryOne-0 to-primaryTwo-0 inline-block text-transparent bg-clip-text">
              Say About Us
            </span>
          </h3>
        </div>
        <div className="lg:w-[45%] md:px- lg:px-0 py-3">
          <p className="text-secondaryOne-0 font-body text-base tracking-wider text-justify">
            It has survived not only five centuries, but also the leap into
            electronic typesetting, remaining essentially unchanged. It has survived not only five centuries, but also the leap into
            electronic typesetting, remaining essentially unchanged. It has survived not only five centuries, but also the leap into.
          </p>
        </div>
      </div>

      {/* Testimonial Slider */}
      <Slider ref={sliderRef} {...settings}>
        {testimonials.map((testimonial) => (
          <div key={testimonial.id} className="md:p-4 ">
            <div
              className="bg-white shadow-md transition-transform duration-300 relative rounded-md hover:scale-1 hover:border-[.5px] hover:border-transparent hover:bg-gradient-to-r hover:from-primaryOne-0 hover:to-primaryTwo-0"
            >
              {/* Testimonial Content */}
              <div className="p-6 rounded-2xl bg-white ">
                <div className="flex justify-between items-center mb-4">
                  <div className="flex gap-5 items-center">
                    <div className="border-gradient rounded-full bg-gradient-to-r from-primaryOne-0 to-primaryTwo-0 p-[1.5px]">
                      <img
                        src={testimonial.image}
                        alt="Author"
                        className="sm:w-16 sm:h-16 w-12 h-12 rounded-full"
                      />
                    </div>
                    <div>
                      <p className="font-bold font-head">{testimonial.name}</p>
                      <p className="text-gray-500 font-head">{testimonial.role}</p>
                    </div>
                  </div>
                  {/* Star Rating */}
                  <div className="flex">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <FaStar key={i} className="text-yellow-400" />
                    ))}
                  </div>
                </div>
                <hr className="w-60"/>
                <p className="text-gray-600 font-body text-base tracking-wider py-3 text-justify lg:line-clamp-6">
                  {testimonial.text}
                </p>
              </div>
            </div>
          </div>
        ))}
      </Slider>

      {/* Custom Dots with gap */}
      <div className="flex justify-center lg:mt-1 mt-6">
        {testimonials.map((_, index) => (
          <span
            key={index}
            className={`h-3 w-3 mx-1 rounded-full cursor-pointer transition duration-300 ${
              index === currentIndex
                ? "bg-gradient-to-r from-primaryOne-0 to-primaryTwo-0"
                : "bg-gray-300"
            }`}
            onClick={() => handleDotClick(index)}
          ></span>
        ))}
      </div>
    </div>
  );
};

export default TestimonialSection;

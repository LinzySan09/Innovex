import React, { useState } from "react";
import {
  FaEnvelope,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaTwitter,
} from "react-icons/fa";
import { FaCode, FaPaintBrush } from "react-icons/fa";
import FAQ from "./FAQ";
import ServeBest from "./ServeBest";

const ServiceDetail = () => {
  // Define services with detailed descriptions
  const services = [
    {
      title: "3D Animation",
      description1:
        "We provide high-quality 3D animation services for your projects, delivering visually captivating and immersive content. Our team specializes in creating dynamic animations that bring ideas to life, whether it’s for marketing, branding, or entertainment. We focus on delivering exceptional storytelling through realistic 3D models and environments. With attention to detail and cutting-edge techniques, we ensure that your projects stand out in a competitive market. We collaborate closely with you to ensure the final output matches your vision.",
      description2:
        "Our animations can significantly enhance your product presentations, advertisements, and visual storytelling. The use of 3D animations also enables better pre-visualization of your concepts, reducing production time and costs. This is especially beneficial for industries such as architecture, gaming, and product development, where realistic visual representation is critical.",
      icon: <FaPaintBrush className="text-indigo-500 text-2xl" />,
      boxtitle1: "Cost Efficiency",
      boxdescription1:
        "3D animation can reduce the costs associated with traditional methods by allowing for pre-visualization of designs, products, or ideas, making it easier to visualize before committing to full-scale production.",
      boxtitle2: "Enhanced Visual Impact",
      boxdescription2:
        "With 3D animation, you can create visually compelling content that captures attention, making it easier to communicate complex ideas in an engaging manner.",
    },
    {
      title: "Branding & Art",
      description1:
      "Our team helps you create a brand identity that resonates with your target audience, combining visual appeal with strategic messaging. We specialize in designing brand elements that tell your story, instill trust, and enhance recognition. Whether you are rebranding or starting from scratch, we work closely with you to define your brand’s unique voice and visual presence. Our comprehensive approach includes market research and audience analysis, ensuring that every design choice is targeted and effective.",
    
    description2:
      "Branding is more than just a logo; it’s about crafting a cohesive experience across all customer touchpoints. We deliver custom artwork, logos, and design elements that embody your brand’s core values and aspirations, ensuring consistency across digital and print media. With a well-crafted brand identity, your business will stand out and forge lasting relationships with customers. Our focus is on creating an emotional connection through compelling storytelling and a strong visual language. We also provide comprehensive brand guidelines.",
    
      icon: <FaPaintBrush className="text-indigo-500 text-2xl" />,
      boxtitle1: "Unique Identity",
      boxdescription1:
        "We create a distinct brand image that sets your business apart in a crowded marketplace, helping you gain a competitive edge.",
      boxtitle2: "Consistency Across Media",
      boxdescription2:
        "Our designs ensure that your brand's message and identity remain consistent across digital platforms, print, and more.",
    },
    {
      title: "Design & Development",
      description1:
        "Our design and development process is driven by innovation and efficiency. Whether you need a simple website or a complex e-commerce platform, we have the expertise to deliver high-performing, scalable solutions. Our development practices focus on delivering responsive, fast, and secure websites that meet the latest industry standards.",
      description2:
        "At the heart of our design philosophy is a commitment to user-centric solutions that not only meet but exceed expectations. We believe that great design is about more than just aesthetics; it’s about creating meaningful interactions that resonate with users. Our process begins with in-depth research and analysis, ensuring we understand your target audience and their needs. This allows us to create interfaces that are not only visually appealing but also intuitive and functional.We employ the latest design trends and technologies, ensuring that our solutions are modern and forward-thinking. From wireframing and prototyping to usability testing, we incorporate feedback at every stage to refine our designs. ",
      icon: <FaCode className="text-indigo-500 text-2xl" />,
      boxtitle1: "Custom Solutions",
      boxdescription1:
        "We provide customized design and development solutions that cater to your unique business needs, ensuring scalability and flexibility.",
      boxtitle2: "Cutting-Edge Technologies",
      boxdescription2:
        "We use the latest tools and technologies to build fast, responsive, and secure web applications that offer a superior user experience.",
    },
    {
      title: "Digital Marketing",
      description1:
        "Maximize your online presence with our comprehensive digital marketing solutions. We provide tailored strategies that drive engagement and conversions through SEO, social media, content marketing, and paid advertising. Our approach focuses on data-driven insights to optimize campaigns and improve ROI.We help you create meaningful connections with your audience through targeted digital marketing efforts. From search engine optimization to social media management, we ensure that your brand reaches the right people at the right time. Our strategies are designed to boost your online visibility and generate leads that convert into customers",
      description2:
        "We help you create meaningful connections with your audience through targeted digital marketing efforts. From search engine optimization to social media management, we ensure that your brand reaches the right people at the right time. Our strategies are designed to boost your online visibility and generate leads that convert into customers.",
      icon: <FaCode className="text-indigo-500 text-2xl" />,
      boxtitle1: "Increased Visibility",
      boxdescription1:
        "Our digital marketing strategies improve your online visibility, helping you reach a larger audience and grow your business.",
      boxtitle2: "Data-Driven Campaigns",
      boxdescription2:
        "We use data analytics to optimize your campaigns, ensuring maximum return on investment and measurable success.",
    },
    {
      title: "Illustration",
      description1:
        "Create visually appealing illustrations with our expert team, delivering high-quality artwork for books, advertisements, and digital platforms. Whether you need hand-drawn illustrations or digital art, we have the skills to bring your vision to life.Our illustrations are designed to communicate your message clearly and creatively, making your brand or product stand out. With attention to detail and a deep understanding of design principles, we create illustrations that engage your audience and leave a lasting impression.",
      description2:
        "Our illustrations are designed to communicate your message clearly and creatively, making your brand or product stand out. With attention to detail and a deep understanding of design principles, we create illustrations that engage your audience and leave a lasting impression.",
      icon: <FaPaintBrush className="text-indigo-500 text-2xl" />,
      boxtitle1: "Custom Artwork",
      boxdescription1:
        "We provide personalized illustrations tailored to your specific needs, ensuring your brand or product is represented uniquely.",
      boxtitle2: "Engaging Visuals",
      boxdescription2:
        "Our illustrations capture attention and convey your message in a visually compelling way, perfect for marketing or branding efforts.",
    },
    {
      title: "Logo Design",
      description1:
        "We design logos that represent your brand identity, combining creativity and simplicity to create a memorable mark. Our process involves understanding your brand values and crafting a logo that resonates with your target audience.A well-designed logo is the cornerstone of your brand identity. We ensure that your logo is versatile, timeless, and scalable, so it can be used across different platforms and media without losing its impact.",
      description2:
        "A well-designed logo is the cornerstone of your brand identity. We ensure that your logo is versatile, timeless, and scalable, so it can be used across different platforms and media without losing its impact.A well-designed logo is the cornerstone of your brand identity. We ensure that your logo is versatile, timeless, and scalable, so it can be used across different platforms and media without losing its impact.A well-designed logo is the cornerstone of your brand identity. We ensure that your logo is versatile, timeless, and scalable, so it can be used across different platforms and media without losing its impact.",
      icon: <FaPaintBrush className="text-indigo-500 text-2xl" />,
      boxtitle1: "Memorable Branding",
      boxdescription1:
        "Our logo designs are crafted to be memorable and impactful, helping your brand stand out and be easily recognized.",
      boxtitle2: "Versatile Design",
      boxdescription2:
        "We design logos that work seamlessly across different media, ensuring that your brand is consistently represented everywhere.",
    },
    {
      title: "Mobile Apps",
      description1:
        "Get custom mobile apps built for iOS and Android that meet your business needs. Our mobile app development services focus on creating intuitive, user-friendly interfaces that provide a seamless experience for your users.A well-designed logo is the cornerstone of your brand identity. We ensure that your logo is versatile, timeless, and scalable, so it can be used across different platforms and media without losing its impact.A well-designed logo is the cornerstone of your brand identity. We ensure that your logo is versatile, timeless, and scalable, so it can be used across different platforms and media without losing its impact.",
      description2:
        "From concept to deployment, we work closely with you to develop apps that align with your business goals and provide value to your customers. Our apps are designed to be fast, responsive, and scalable, ensuring a great user experience across devices.A well-designed logo is the cornerstone of your brand identity. We ensure that your logo is versatile, timeless, and scalable, so it can be used across different platforms and media without losing its impact.",
      icon: <FaCode className="text-indigo-500 text-2xl" />,
      boxtitle1: "Cross-Platform Development",
      boxdescription1:
        "We build mobile apps that work across both iOS and Android platforms, ensuring a wide reach for your business.",
      boxtitle2: "User-Centric Design",
      boxdescription2:
        "Our apps are designed with the user in mind, providing an intuitive and seamless experience that enhances customer satisfaction.",
    },
    {
      title: "Web Design",
      description1:
        "Our web design services ensure you have a modern, responsive site that meets the needs of your users and drives business growth. We focus on creating designs that are not only visually appealing but also functional and optimized for performance.A well-designed logo is the cornerstone of your brand identity. We ensure that your logo is versatile, timeless, and scalable, so it can be used across different platforms and media without losing its impact.A well-designed logo is the cornerstone of your brand identity. We ensure that your logo is versatile, timeless, and scalable, so it can be used across different platforms and media without losing its impact.",
      description2:
        "We understand the importance of a well-designed website in today’s digital landscape. Our team works to ensure that your website is optimized for mobile devices, SEO-friendly, and designed to provide an exceptional user experience that converts visitors into customers.A well-designed logo is the cornerstone of your brand identity. We ensure that your logo is versatile, timeless, and scalable, so it can be used across different platforms and media without losing its impact.",
      icon: <FaPaintBrush className="text-indigo-500 text-2xl" />,
      boxtitle1: "Responsive Design",
      boxdescription1:
        "We create websites that are responsive across all devices, ensuring a seamless experience for your users no matter how they access your site.",
      boxtitle2: "SEO Optimization",
      boxdescription2:
        "Our web designs are built with SEO in mind, ensuring that your site ranks well in search engine results and attracts organic traffic.",
    },
  ];
  

  // State to track the selected service
  const [selectedService, setSelectedService] = useState(services[0]);

  return (
    <div className=" md:px-6 px-4 lg:px-20 py-5 lg:py-10">
      {/* Main content */}
      <div className="flex flex-col lg:flex-row gap-14">
        {/* Image and Text Section */}
        <div className="lg:w-2/3">
          <img
            src="/service_details.jpg"
            alt="Team Meeting"
            className="w-full h-auto rounded-lg mb-6"
          />
          <div className="prose">
            <h1 className="md:text-4xl text-2xl font-bold font-head mb-4">
              {selectedService.title}{" "}
              <span className="bg-gradient-to-r from-primaryOne-0 to-primaryTwo-0 bg-clip-text text-transparent">
                & Development
              </span>
            </h1>
            <p className="text-base tracking-wide text-secondaryOne-0 text-justify">
              {selectedService.description1}
            </p>
            <p className="text-base tracking-wide py-3 text-secondaryOne-0 text-justify">
              {selectedService.description2}
            </p>
          </div>

          {/* Other Content or Cards */}
          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Web Development Card */}
            <div className="group bg-secondaryTwo-0 p-6 shadow rounded-lg relative">
              <div className="absolute -top-9 left-5 bg-indigo-100 p-4 rounded-lg transform rotate-0 group-hover:rotate-45 shadow-md z-10">
                <FaCode className="text-indigo-500 text-2xl" />
              </div>
              <h3 className="text-xl py-2 font-head font-semibold mb-">
                {selectedService.boxtitle1}
              </h3>
              <p className="font-body text-base tracking-wide text-gray-700 text-justify">
                {selectedService.boxdescription1}
              </p>
            </div>

            {/* Website Design Card */}
            <div className="group bg-secondaryTwo-0 p-6 mt-6 md:mt-0 shadow rounded-lg relative">
              <div className="absolute -top-9 left-5 bg-indigo-100 p-4 rounded-lg transform rotate-0 group-hover:rotate-45 shadow-md z-10">
                <FaPaintBrush className="text-indigo-500 text-2xl" />
              </div>
              <h3 className="text-xl font-head py-2 font-semibold mb-">
                {selectedService.boxtitle2}
              </h3>
              <p className="font-body text-base tracking-wide text-gray-700 text-justify">
                {selectedService.boxdescription2}{" "}
              </p>
            </div>
          </div>
          <FAQ />
        </div>

        {/* Services and Contact Info */}
        <div className="lg:w-1/3">
          {/* Services */}
          <div className="bg-secondaryTwo-0 p-6 shadow rounded-lg mb-6">
            <h2 className="text-xl font-head font-semibold bg-gradient from-primaryOne-0 to-primaryTwo-0 bg-clip-text bg-transparent mb-4">
              All Services
            </h2>
            <ul className="space-y-2">
              {services.map((service, index) => (
                <li
                  key={index}
                  className={`group flex items-center border-none p-3 rounded-md bg-gray-100 hover:bg-primaryOne-0 hover:text-white font-body tracking-wide text-base transition cursor-pointer ${
                    selectedService.title === service.title
                      ? "bg-primaryOne-0 text-white"
                      : ""
                  }`}
                  onClick={() => setSelectedService(service)}
                >
                  <a href="#" className="flex-grow">
                    {service.title}
                  </a>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6 text-primaryOne-0 group-hover:text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 7l5 5-5 5M6 12h12"
                    />
                  </svg>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="bg-secondaryTwo-0 p-4 shadow-lg rounded-lg font-body text-white">
            {/* Contact Info (same as your original content) */}
            {/* ... */}
          </div>
          <ServeBest />
        </div>
      </div>
    </div>
  );
};

export default ServiceDetail;

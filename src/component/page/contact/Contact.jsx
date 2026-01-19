import React, { useState } from "react";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import { Form, Input, Button } from "antd";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify"; // Import Toastify components
import "react-toastify/dist/ReactToastify.css"; // Import Toastify CSS

const Contact = () => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [showMap, setShowMap] = useState(false);

  const toggleMap = () => {
    setShowMap(!showMap);
  };

  const onFinish = async (values) => {
    console.log(values);
    setLoading(true);
    try {
      const res = await axios.post(
        "http://localhost:5555/createContact",
        values
      );

      // Display success message
      toast.success("Form submitted successfully!");

      // Clear form fields
      form.resetFields();
    } catch (err) {
      // Display error message
      toast.error("Failed to submit form, please try again.");
      console.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Toastify container */}
      <ToastContainer />

      <div className="relative py- px-5 lg:px-20 bg-secondaryTwo-">
        {/* Background Dots */}
        <div>
          <img
            src="/dot9.png"
            className="absolute top-10 left-5 lg:top-5 lg:left-2 w-32 h-32 animate-zoomIn"
            alt="Dot 9"
          />
          <img
            src="/dot6.png"
            className="absolute top-5 right-10 lg:bottom-20 w-46 h-36 hidden md:block animate-shake"
            alt="Dot 6"
          />
          <img
            src="/dot1.png"
            className="absolute bottom-1 right-10 lg:right-30 w-24 h-24 animate-zoomIn"
            alt="Dot 1"
          />

          <div className="flex flex-col lg:flex-row gap-8 justify-between items-center bg-secondaryTwo- lg:p-5 py- rounded-2xl">
            {/* Left Section */}
            <div className="lg:w-[50%] w-full bg-secondaryTwo-0 px-4 flex-col py-4 lg:space-y-4">
              <h2 className="text-xl font-head bg-gradient-to-r from-primaryOne-0 to-primaryTwo-0 inline-block text-transparent bg-clip-text font-semibold">
                Get In touch
              </h2>
              <h1 className="lg:text-4xl text-2xl leading-loose font-head font-bold text-gray-800 lg:my-3">
                Have any Project Plan{" "}
                <span className="bg-gradient-to-r from-primaryOne-0 to-primaryTwo-0 inline-block text-transparent bg-clip-text lg:py-2">
                  In your Mind?
                </span>
              </h1>
              <p className="text-secondaryOne-0 tracking-wider font-body text-base text-justify lg:b-8">
                All the Lorem Ipsum generators on the Internet tend to repeat
                predefined chunks as necessary, making this the first true
                generator on the Internet. It uses a dictionary of over 200
                Latin words.
              </p>

              {/* Contact Info Section */}
              <div className="flex justify-between">
                <div className="space-y-3">
                  <div className="flex items-center font-body py-2">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-r from-green-400 to-blue-500">
                      <FaPhoneAlt className="text-white" />
                    </div>
                    <div className="ml-4">
                      <p className="text-secondaryOne-0 tracking-wide font-semibold">
                        For Enquiry
                      </p>
                      <a
                        href="tel:+12345678901"
                        target="blank"
                        className="text-gray-500 tracking-wide"
                      >
                        +9198765 34765
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center font-body">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-r from-purple-400 to-blue-500">
                      <FaEnvelope className="text-white" />
                    </div>
                    <div className="ml-4">
                      <p className="text-secondaryOne-0 tracking-wide font-semibold">
                        Mail us 24/7
                      </p>
                      <a
                        href="mailto:info@yourdomain.com"
                        target="blank"
                        className="text-gray-500 tracking-wider"
                      >
                        hello@gmail.com
                      </a>
                    </div>
                  </div>

                  {/* Address Section */}
                  <div
                    className="flex items-center font-body py-2 cursor-pointer"
                    onClick={toggleMap}
                  >
                    <div className="flex items-center justify-center w-14 h-10 lg:p-0 p-3 rounded-full bg-gradient-to-r from-green-400 to-blue-500">
                      <FaMapMarkerAlt className="text-white " />
                    </div>
                    <div className="ml-2  lg:ml-4">
                      <p className="text-secondaryOne-0 tracking-wide font-semibold">
                        Visit our office
                      </p>
                      <a
                        href="https://www.google.com/maps/place/INNOVEX+TECHNOLOGY/@13.0736353,80.1447919,17z/data=!3m1!4b1!4m6!3m5!1s0x3a5261e92dcbbe25:0x8ec32b88697df030!8m2!3d13.0736301!4d80.1473668!16s%2Fg%2F11t7_5dl54?entry=ttu&g_ep=EgoyMDI0MTAxNi4wIKXMDSoASAFQAw%3D%3D"
                        target="blank"
                        className="text-gray-500 tracking-wider"
                      >
                        Plot 5C, Ponniamman Nagar, Agraharam Salai,
                        Ayanambakkam, Chennai, Tamil Nadu 600095
                      </a>
                    </div>
                  </div>

                  {/* Map Embed */}
                </div>
              </div>
            </div>

            {/* Right Section - Contact Form */}
            <div className="lg:w-[50%] w-full px-4 bg-secondaryTwo-0 md:-mt- shadow- font-body rounded-lg lg:p-8">
              <Form
                form={form}
                name="contact_form"
                onFinish={onFinish}
                layout="vertical"
                className="space-y-4"
              >
                <Form.Item
                  name="name"
                  label="Name"
                  rules={[
                    { required: true, message: "Please input your name!" },
                  ]}
                >
                  <Input className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-primaryOne-0" />
                </Form.Item>

                <Form.Item
                  name="email"
                  label="Email Address"
                  rules={[
                    { required: true, message: "Please input your email!" },
                    { type: "email", message: "Please enter a valid email!" },
                  ]}
                >
                  <Input className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-primaryOne-0" />
                </Form.Item>

                <Form.Item
                  name="mobileNumber"
                  label="Phone No"
                  rules={[
                    {
                      required: true,
                      message: "Please input your phone number!",
                    },
                    {
                      pattern: /^\d{10}$/,
                      message: "Please enter a valid 10-digit phone number!",
                    },
                  ]}
                >
                  <Input className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-primaryOne-0" />
                </Form.Item>

                <Form.Item
                  name="message"
                  label="How can we help you?"
                  rules={[
                    { required: true, message: "Please input your message!" },
                  ]}
                >
                  <Input.TextArea
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-primaryOne-0"
                  />
                </Form.Item>

                <Button
                  disabled={loading}
                  type="primary"
                  htmlType="submit"
                  className="w-full py-6 bg-gradient-to-r from-primaryOne-0 to-primaryTwo-0 text-white font-bold rounded-lg hover:bg-gradient-to-r hover:to-primaryOne-0 hover:from-primaryTwo-0   duration-300"
                >
                  {loading ? "Submitting..." : "Submit Now"}
                </Button>
              </Form>
            </div>
          </div>
        </div>
      </div>
      <div className="relative h-[400px] w-full mt-4 lg:mt-0 mb-4">
        <iframe
          title="Google Map"
          className="w-full h-full border-none"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d248755.79475926462!2d80.0441968018266!3d13.047807814465306!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5265ea4f7d3361%3A0x6e61a70b6863d433!2sChennai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1728889185573!5m2!1sen!2sin"
          allowFullScreen
        ></iframe>
      </div>
    </>
  );
};

export default Contact;

import React, { useState } from 'react';
import { FaChevronDown } from 'react-icons/fa';

const FAQ = () => {
  // State to manage the expanded questions
  const [expanded, setExpanded] = useState(null);

  // Sample questions and answers
  const faqs = [
    {
      question: 'How can a digital platform help your business grow?',
      answer: 'A digital platform can streamline processes, improve customer engagement, and provide valuable data insights to drive growth, A digital platform can streamline processes, improve customer engagement, and provide valuable data insights to drive growth.',
    },
    {
      question: 'How do I book my slot to meet with your technical team?',
      answer: 'You can book your slot by visiting our website and navigating to the scheduling section, You can book your slot by visiting our website and navigating to the scheduling section.',
    },
    {
      question: 'How many projects have you completed so far?',
      answer: 'We have successfully completed over 150 projects across various domains, You can book your slot by visiting our website and navigating to the scheduling section.',
    },
    {
      question: 'How can a digital platform help your business grow?',
      answer: 'A digital platform can streamline processes, improve customer engagement, and provide valuable data insights to drive growth, You can book your slot by visiting our website and navigating to the scheduling section.',
    },
    {
      question: 'How do I book my slot to meet with your technical team?',
      answer: 'You can book your slot by visiting our website and navigating to the scheduling section, You can book your slot by visiting our website and navigating to the scheduling section.',
    },
  ];

  // Toggle the expanded state of a question
  const toggleExpand = (index) => {
    setExpanded(expanded === index ? null : index);
  };

  return (
    <div className="max-w- mx-auto py- mt-10 px- font-body bg-white shadow-lg rounded-lg border border-transparent bg-gradient-to-r from-green-400 via-teal-400 to-blue-500 p-">
      <div className="bg-white p-6 rounded-lg">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className={`border-b border-gray-200 py-4 transition-all duration-500 ${expanded === index ? ' rounded-lg p-4' : ''}`}
          >
            <div
              className="flex justify-between items-center cursor-pointer"
              onClick={() => toggleExpand(index)}
            >
              <h3
                className={`lg:text-lg font-head font-semibold transition-colors duration-500 ${
                  expanded === index
                    ? 'text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-teal-400 to-blue-500'
                    : 'text-gray-800  '
                }`}
              >
                {faq.question}
              </h3>
              <FaChevronDown
                className={`transform transition-transform duration-500 ${
                  expanded === index
                    ? 'lg:-rotate-90 rotate-180  lg:rounded-full text-white text-gray-800  p-1 lg:h-5 lg:w-5 lg:bg-gradient-to-r from-green-400 via-teal-400 to-blue-500'
                    : 'lg:bg-gray-600 text-gray-800  lg:p-1 lg:h-5 lg:w-5 lg:rounded-full lg:text-white  '
                }`}
              />
            </div>
            {expanded === index && (
              <p className="mt-2 text-gray-700 text-justify p-3 font-body tracking-wider text-base">
                {faq.answer}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQ;

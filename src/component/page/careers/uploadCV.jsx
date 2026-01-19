import React, { useState } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import Modal from 'react-modal';

// Modal Styles
const customStyles = {
  content: {
    top: '50%',
    left: '50%',
    right: 'auto',
    bottom: 'auto',
    marginRight: '-50%',
    transform: 'translate(-50%, -50%)',
    padding: '30px',
    borderRadius: '15px',
    width: '90%', // Make it responsive
    maxWidth: '500px',
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)',
  },
};

const validationSchema = Yup.object({
  name: Yup.string().required('Name is required'),
  email: Yup.string().email('Invalid email address').required('Email is required'),
  phone: Yup.string().required('Phone number is required'),
  resume: Yup.mixed().required('Resume is required'),
});

const UploadCVBanner = () => {
  const [modalIsOpen, setModalIsOpen] = useState(false);
  const [fileName, setFileName] = useState('');

  const openModal = () => {
    setModalIsOpen(true);
    setFileName(''); // Reset file name when modal opens
  };

  const closeModal = () => {
    setModalIsOpen(false);
    setFileName(''); // Clear file name on modal close
  };

  return (
    <>
      <div className="lg:px-20 px-4 mb-5 mt-5 lg:mt-0 font-body">
        <div className="bg-gradient-to-t from-accentOne-0 to-primaryTwo-0 text-white lg:p-20 p-10 rounded-3xl lg:flex lg:justify-between lg:items-center">
          <div className="flex-col">
            <h1 className="lg:text-[45px] text-2xl font-bold mb-2 font-head tracking-wide text-center lg:text-left">Let Employers Find You</h1>
            <p className="text-base tracking-wide mb-3 mt-4 lg:mb-0 text-center lg:text-left">Advertise your jobs to millions of monthly users and search 15.8 million CVs in our database.</p>
          </div>
          <div className="flex justify-center">
            <button
              className="bg-white  font-head text-primaryTwo-0 py-3 px-7 rounded-lg font-semibold transition-transform transform hover:scale-105 hover:shadow-lg"
              onClick={openModal}
            >
              Upload Your CV
            </button>
          </div>

          {/* Modal for Form */}
          <Modal isOpen={modalIsOpen} onRequestClose={closeModal} style={customStyles}>
            <h2 className="text-2xl font-bold font-head mb-6 text-center">Upload Your Resume</h2>
            <Formik
              initialValues={{
                name: '',
                email: '',
                phone: '',
                resume: null,
              }}
              validationSchema={validationSchema}
              onSubmit={(values, { setSubmitting }) => {
                setSubmitting(true);
                // Handle form submission
                console.log(values);
                setSubmitting(false);
                closeModal();
              }}
            >
              {({ setFieldValue, isSubmitting }) => (
                <Form>
                  <div className="mb-4">
                    <label htmlFor="name" className="block mb-1 font-semibold text-gray-700">Name</label>
                    <Field
                      name="name"
                      type="text"
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primaryTwo-0 transition duration-150 ease-in-out"
                    />
                    <ErrorMessage name="name" component="div" className="text-red-600 text-sm mt-1" />
                  </div>
                  <div className="mb-4">
                    <label htmlFor="email" className="block mb-1 font-semibold text-gray-700">Email</label>
                    <Field
                      name="email"
                      type="email"
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primaryTwo-0 transition duration-150 ease-in-out"
                    />
                    <ErrorMessage name="email" component="div" className="text-red-600 text-sm mt-1" />
                  </div>
                  <div className="mb-4">
                    <label htmlFor="phone" className="block mb-1 font-semibold text-gray-700">Phone</label>
                    <Field
                      name="phone"
                      type="text"
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primaryTwo-0 transition duration-150 ease-in-out"
                    />
                    <ErrorMessage name="phone" component="div" className="text-red-600 text-sm mt-1" />
                  </div>
                  <div className="mb-4">
                    <label htmlFor="resume" className="block mb-1 font-semibold text-gray-700">Upload Resume</label>
                    <div className="flex items-center">
                      <input
                        id="resume"
                        name="resume"
                        type="file"
                        className="hidden"
                        onChange={(event) => {
                          setFieldValue('resume', event.currentTarget.files[0]);
                          setFileName(event.currentTarget.files[0]?.name || '');
                        }}
                      />
                      <label
                        htmlFor="resume"
                        className="cursor-pointer border border-gray-300 rounded-lg px-3 py-2 w-full flex justify-between items-center transition duration-150 ease-in-out hover:border-primaryTwo-0"
                      >
                        <span className="text-gray-700">{fileName || 'Choose a file'}</span>
                        <span className="bg-primaryTwo-0 text-white px-3 py-1 rounded-lg">Browse</span>
                      </label>
                    </div>
                    <ErrorMessage name="resume" component="div" className="text-red-600 text-sm mt-1" />
                  </div>
                  <div className="flex justify-center">
                    <button
                      type="button"
                      className="mr-4 bg-gray-500 text-white py-2 px-4 rounded-lg transition-transform transform hover:scale-105 hover:shadow-md"
                      onClick={closeModal}
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="bg-gradient-to-r from-primaryTwo-0 to-accentOne-0 text-white py-2 px-4 rounded-lg transition-transform transform hover:scale-105 hover:shadow-md"
                      disabled={isSubmitting}
                    >
                      Submit
                    </button>
                  </div>
                </Form>
              )}
            </Formik>
          </Modal>
        </div>
      </div>
    </>
  );
};

export default UploadCVBanner;

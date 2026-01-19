import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import "aos/dist/aos.css";
import "./App.css";
import HomeMain from "./component/main/HomeMain";
import AboutMain from "./component/main/AboutMain";
import BlogMain from "./component/main/BlogMain";
import ContactMain from "./component/main/ContactMain";
import Topbar from "./component/common/Topbar";
import Navbar from "./component/common/Navbar";
import Footer from "./component/common/Footer";
import ServiceMain from "./component/main/ServiceMain";
import CareerMain from "./component/main/CareerMain";
import CaseStudiesMain from "./component/main/CaseStudiesMain";
import ServiceDetail from "./component/page/service/ServiceDetail";
import DetailMain from "./component/page/service/DetailMain";
import MainBlog from "./component/page/blog/blogMain";
import JobDescription from "./component/page/careers/jobdescription";
import ScrollToTop from "./component/common/ScrollToTop";
import CyberSecurity from "./component/page/case studies/CyberSecurity";
import ScrollToTopButton from "./component/common/ScrollTop";
import Loader from './component/common/Loader'; // Loader component
import { useLoader, LoaderProvider } from './component/common/LoaderContext';

const App = () => {
  const [hasLoadedOnce, setHasLoadedOnce] = useState(false); // Track if the loader has been shown
  const { loading, hideLoader, showLoader } = useLoader();

  useEffect(() => {
    if (!hasLoadedOnce) {
      showLoader();
      
      // Show the loader for 2 seconds, then hide
      setTimeout(() => {
        hideLoader();
        setHasLoadedOnce(true); // Mark that loader has already been shown
      }, 2000);
    } else {
      hideLoader(); // Ensure loader is hidden if page loads again
    }
  }, [hasLoadedOnce, hideLoader, showLoader]);

  return (
    <div className="overflow-hidden">
      {loading && !hasLoadedOnce && <Loader />} {/* Show loader only on first load */}
      {!loading && (
        <Router>
          <ScrollToTop />
          <Topbar />
          <Navbar />
          <Routes>
            <Route path="/" element={<HomeMain />} />
            <Route path="/about" element={<AboutMain />} />
            <Route path="/blog" element={<BlogMain />} />
            <Route path="/service" element={<ServiceMain />} />
            <Route path="/contact" element={<ContactMain />} />
            <Route path="/careers" element={<CareerMain />} />
            <Route path="/casestudies" element={<CaseStudiesMain />} />
            <Route path="/service/servicedetail" element={<DetailMain />} />
            <Route path="/blog/blogdetails" element={<MainBlog />} />
            <Route path="/careers/jobdetails" element={<JobDescription />} />
            <Route path="/casestudies/cyber-security" element={<CyberSecurity />} />
          </Routes>
          <Footer />
          <ScrollToTopButton />
        </Router>
      )}
    </div>
  );
};

const WrappedApp = () => (
  <LoaderProvider>
    <App />
  </LoaderProvider>
);

export default WrappedApp;

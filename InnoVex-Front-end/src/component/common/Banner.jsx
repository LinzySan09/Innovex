import React from "react";
import { useLocation, Link } from "react-router-dom";
import useBreadcrumbs from "use-react-router-breadcrumbs";

const routes = [
  { path: "/about", breadcrumb: "About Us",image: "/slider1.jpg" },
  { path: "/service", breadcrumb: "Services", image: "/slider1.jpg" },
  { path: "/casestudies", breadcrumb: "Case Studies", image: "/slider1.jpg" },
  { path: "/blog", breadcrumb: "Blog", image: "/slider1.jpg"},
  { path: "/careers", breadcrumb: "Careers",image: "/slider1.jpg" },
  { path: "/contact", breadcrumb: "Contact us", image: "/slider1.jpg" },
  // { path: "/blog/:slug", breadcrumb: "", image: "slider1.jpg" },
  { path: "/service/servicedetail", breadcrumb: "Service Detail", image: "/slider1.jpg" },
  { path: "/blog/blogdetails", breadcrumb: "Blog Details", image: "/slider1.jpg" },  // dynamic blog detail route
  { path: "/careers/jobdetails", breadcrumb: "Job Detail", image: "/slider1.jpg" },
  {path:"/casestudies/cyber-security", breadcrumb: "Cyber Security", image: "/slider1.jpg"}


];

const Banner = () => {
  const location = useLocation();
  const breadcrumbs = useBreadcrumbs(routes);

  const currentRoute = routes.find((route) => route.path === location.pathname);
  const currentImage = currentRoute?.image || "/slider1.jpg";

  let title = currentRoute?.breadcrumb || "Default Title";
  if (location.pathname.startsWith("/blog/blogdetails")) {
    const slug = location.pathname.split("/").pop();
    title = slug.replace(/-/g, " ");
  }

  return (
    <div className="relative flex items-center justify-center py- md:py-20 lg:py-8">
      <div
        className="absolute inset-0 w-full h-full  bg-cover bg-center brightness-50 "
        style={{ backgroundImage: `url(${currentImage})` }}
      ></div>

      <div className="relative z-0 flex flex-col items-center justify-center  lg:mt-0 h-full py-10 sm:p-6 md:p-8">
        <h1 className="text-md md:text-3xl lg:text-5xl font-roboto text-white font-bold mb-4 text-center font-head capitalize">
          {title}
        </h1>

        <nav className="breadcrumbs text-sm text-center text-white font-semibold">
          <hr className="w-full mb-4"></hr>
          {breadcrumbs.map(({ match, breadcrumb }) => (
            <span key={match.pathname} className="inline-block">
              <Link
                to={match.pathname}
                className="text-primaryColor hover:text-primaryColor text-white font-text"
              >
                {breadcrumb}
              </Link>
              {match.pathname !== location.pathname && (
                <span className="px-2 text-primaryColor"> &gt; </span>
              )}
            </span>
          ))}
        </nav>
      </div>
    </div>
  );
};

export default Banner;

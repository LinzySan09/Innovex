import React from "react";
import { FaUser, FaCalendarAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
const blogPosts = [
  {
    id: 1,
    title: "Simple Proctives that will help you get better every",
    category: "Cloud Solutions",
    date: "March 8, 2024",
    excerpt:
    "It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It has survived not only five centuries.",
    imageUrl: "blog-img-1.jpg",
  },
  {
    id: 2,
    title: "This Place Really Place For Awesome Moment",
    category: "Cybersecurity",
    date: "March 8, 2024",
    excerpt:
    "It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It has survived not only five centuries.",
    imageUrl: "blog-img-2.jpg",
  },
  {
    id: 3,
    title: "Frigilla lauctus honcus anteom mode vehicul",
    category: "Development",
    date: "March 8, 2024",
    excerpt:
    "It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It has survived not only five centuries.",
    imageUrl: "blog-img-3.jpg",
  },
  // {
  //   id: 4,
  //   title: "The Future of Cloud Infrastructure",
  //   category: "Cloud Solutions",
  //   date: "March 9, 2024",
  //   excerpt:
  //     "Learn about the latest innovations in cloud infrastructure and what the future holds for this industry.",
  //   imageUrl: "blog-img-1.jpg",
  // },
  // {
  //   id: 5,
  //   title: "Enhancing Cybersecurity in a Digital World",
  //   category: "Cybersecurity",
  //   date: "March 9, 2024",
  //   excerpt:
  //     "Explore key strategies to bolster cybersecurity in a rapidly evolving digital landscape.",
  //   imageUrl: "blog-img-2.jpg",
  // },
  // {
  //   id: 6,
  //   title: "Building Scalable Web Applications",
  //   category: "Development",
  //   date: "March 9, 2024",
  //   excerpt:
  //     "Discover best practices for designing and building scalable web applications that can handle growth.",
  //   imageUrl: "blog-img-3.jpg",
  // },
  // {
  //   id: 7,
  //   title: "Harnessing the Power of AI",
  //   category: "Cloud Solutions",
  //   date: "March 10, 2024",
  //   excerpt:
  //     "Uncover how artificial intelligence can be integrated with cloud solutions to drive innovation.",
  //   imageUrl: "blog-img-1.jpg",
  // },
  // {
  //   id: 8,
  //   title: "Preventing Data Breaches in 2024",
  //   category: "Cybersecurity",
  //   date: "March 10, 2024",
  //   excerpt:
  //     "Learn about the latest techniques and tools to prevent data breaches in today's security landscape.",
  //   imageUrl: "blog-img-2.jpg",
  // },
  // {
  //   id: 9,
  //   title: "Mastering Frontend Development",
  //   category: "Development",
  //   date: "March 10, 2024",
  //   excerpt:
  //     "Gain insight into mastering modern frontend development techniques, tools, and frameworks.",
  //   imageUrl: "blog-img-3.jpg",
  // },
];

const BlogSection = () => {
const navigate = useNavigate()
  const handleClickBlog = () =>{
    navigate ("/blog/blogdetails")
  }
  return (
    <div className="mt-4 px-4 lg:px-20 lg:py-4 text-center ">
      <h2 className="text-xl font-head mb-2 bg-gradient-to-r from-primaryOne-0 to-primaryTwo-0 inline-block text-transparent bg-clip-text">
        Latest Blog
      </h2>
      <h3 className="lg:text-4xl text-2xl font-head font-bold text-gray-900 mb-3">
        Insights From{" "}
        <span className="bg-gradient-to-r from-primaryOne-0 to-primaryTwo-0 inline-block text-transparent bg-clip-text">
          The Experts
        </span>
      </h3>

      {/* <p className="text-center text-secondaryOne-0 font-body text-base tracking-wider mb-8">
        Discover the latest trends and insights in the industry. Stay informed
        with our expert advice.
      </p> */}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:mt-10 mt-5 cursor-pointer">
        {blogPosts.map((post) => (
          <div
            key={post.id}
            className="relative bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-1 border-2"
          >
            {/* Card Image */}
            <div className="relative w-full h-60 overflow-hidden">
              <img
                src={post.imageUrl}
                alt={post.title}
                className="w-full h-full object-cover transform transition-transform duration-500 hover:scale-110"
              />
            </div>

            {/* Card Content */}
            <div className="p-8 space-y-2 py-6">
              <div className="flex font-body gap-7 items-center justify-center mb-2">
                <span className="flex items-center gap-1 text-sm text-gray-500">
                  <FaUser /> {/* Icon for Admin */}
                  <p className="mt-1"> By Admin</p>
                </span>
                <span className="flex items-center gap-1 text-sm text-gray-500">
                  <FaCalendarAlt /> {/* Icon for Date */}
                  <p className="mt-1">{post.date}</p>
                </span>
              </div>

              <h3 className="text-xl font-head font-semibold mb-2 text- text-gray-700">
                {post.title}
              </h3>

              <p className="text-secondaryOne-0 text-left text-justify font-body text-base tracking-wider mb-5">
                {post.excerpt}
              </p>

              <div className="py-3">
                <a
                  href=""
                  onClick={handleClickBlog}
                  className="bg-gradient-to-r from-accentOne-0 to-primaryTwo-0 text-white lg:px-5 lg:py-3 md:px-4 py-2 text-base px-6 rounded-md hover:from-primaryTwo-0 hover:to-accentOne-0 transition duration-300"
                >
                  Know More
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BlogSection;

import React, { useState } from "react";
import {
  FaUserAlt,
  FaCalendarAlt,
  FaCommentAlt,
  FaSearch,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom"; // Import useHistory for navigation


const BlogPost = () => {
  // Blog post data array
  const blogPosts = [
    {
      id: 1,
      title: "Simple Practices that will help you get better every day",
      date: "March 8, 2024",
      author: "Admin",
      comments: "No Comments",
      excerpt:
        "At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis,Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.",
      category: "Analytics",
      image: "/blog-img-6.jpg",
    },
    {
      id: 2,
      title: "Consulting Strategies for Growing Businesses",
      date: "March 10, 2024",
      author: "Admin",
      comments: "No Comments",
      excerpt:
        "At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis,Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.",
      category: "Consulting",
      image: "/blog-img-5.jpg",
    },
    {
      id: 3,
      title: "How to Build a Reliable Tech Infrastructure",
      date: "March 15, 2024",
      author: "Admin",
      comments: "No Comments",
      excerpt:
        "At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis,Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.",
      category: "Reliable",
      image: "/blog-img-9.jpg",
    },
    {
      id: 4,
      title: "Support Systems for Effective Team Management",
      date: "March 20, 2024",
      author: "Admin",
      comments: "No Comments",
      excerpt:
        "At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis,Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.",
      category: "Support",
      image: "/blog-img-8.jpg",
    },
    {
      id: 5,
      title: "Unique Technologies to Revolutionize the Market",
      date: "March 22, 2024",
      author: "Admin",
      comments: "No Comments",
      excerpt:
        "At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis,Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.",
      category: "Unique Technologies",
      image: "/blog-img-7.jpg",
    },
    {
      id: 6,
      title: "Unique Technologies to Revolutionize the Market",
      date: "March 22, 2024",
      author: "Admin",
      comments: "No Comments",
      excerpt:
        "At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis,Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.",
      category: "Support",
      image: "/blog-img-7.jpg",
    },
    {
      id: 7,
      title: "Unique Technologies to Revolutionize the Market",
      date: "March 22, 2024",
      author: "Admin",
      comments: "No Comments",
      excerpt:
        "At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis,Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.",
      category: "Reliable",
      image: "/blog-img-7.jpg",
    },
    {
      id: 8,
      title: "Unique Technologies to Revolutionize the Market",
      date: "March 22, 2024",
      author: "Admin",
      comments: "No Comments",
      excerpt:
        "At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis,Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.",
      category: "Reliable",
      image: "/blog-img-7.jpg",
    },
    {
      id: 9,
      title: "Unique Technologies to Revolutionize the Market",
      date: "March 22, 2024",
      author: "Admin",
      comments: "No Comments",
      excerpt:
        "At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis,Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.",
      category: "Unique Technologies",
      image: "/blog-img-7.jpg",
    },
    {
      id: 10,
      title: "Support Systems for Effective Team Management",
      date: "March 20, 2024",
      author: "Admin",
      comments: "No Comments",
      excerpt:
        "At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis,Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.",
      category: "Unique Technologies",
      image: "/blog-img-8.jpg",
    },
  ];

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 3;

  // State for selected category
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Get current blog posts
  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;

  // Filter posts by category
  const filteredPosts =
    selectedCategory === "All"
      ? blogPosts
      : blogPosts.filter((post) => post.category === selectedCategory);

  const currentPosts = filteredPosts.slice(indexOfFirstPost, indexOfLastPost);

  // Handle pagination
  const paginate = (pageNumber) => {

   setCurrentPage(pageNumber);
   window.scrollTo({
    top: 0,
    behavior: "smooth", // Adds smooth scrolling animation
  });
  }
  // Handle category selection
  const handleCategoryClick = (category) => {
    setSelectedCategory(category);
    setCurrentPage(1); // Reset to the first page on category change

    // Scroll to the top of the page
    window.scrollTo({
      top: 0,
      behavior: "smooth", // Adds smooth scrolling animation
    });
  };
  const navigate = useNavigate();

  const handleClick = () => {
    navigate('/blog/blogdetails'); // Replace '/desired-path' with the actual path you want to navigate to
  };


  return (
    <div className=" lg:px-20 px-4 md:px-8 py-12">
      <div className="grid lg:grid-cols-3  gap-16">
        {/* Left Section - Blog Posts */}
        <div className="lg:col-span-2">
          {currentPosts.map((post) => (
            <div
              key={post.id}
              className=" overflow-hidden mb-8 "
            >
              <div className="relative">
                <img
                  className="w-full h- object-cover"
                  src={post.image}
                  alt={post.title}
                />
                <span className="absolute top-4 right-4 bg-accentOne-0 text-white px-4 py-2 rounded-full text-base font-semibold">
                  {post.category}
                </span>
              </div>

              <div className="lg:p-6 p-3 font-body">
                {/* Metadata */}
                <div className="flex flex-col lg:flex-row space-y-2 lg:space-y-0 items-center text-sm text-gray-500 lg:space-x-4">
  <div className="flex items-center space-x-1">
    <FaUserAlt className="text-accentOne-0" />
    <span>By {post.author}</span>
  </div>
  <div className="flex items-center space-x-1">
    <FaCalendarAlt className="text-accentOne-0" />
    <span>{post.date}</span>
  </div>
  <div className="flex items-center space-x-1">
    <FaCommentAlt className="text-accentOne-0" />
    <span>{post.comments}</span>
  </div>
</div>


                {/* Post Title */}
                <h2 className="mt-4 lg:text-2xl text-xl font-bold text-gray-800">
                  {post.title}
                </h2>

                {/* Excerpt */}
                <p className="mt-3 text-secondaryOne-0 text-base tracking-wider text-justify">
                  {post.excerpt}
                </p>

                {/* Read More Button */}
                <button onClick={handleClick} className="mt-6 inline-block bg-transparent border border-primaryOne-0 text-primaryOne-0 py-2 px-6 rounded-full transition-all duration-300 hover:bg-primaryOne-0 hover:text-white">
                  Read More
                </button>
              </div>
            </div>
          ))}

          {/* Pagination */}
          <div className="flex justify-center space-x-4 mt-6">
            {Array.from(
              { length: Math.ceil(filteredPosts.length / postsPerPage) },
              (_, index) => (
                <button
                  key={index}
                  onClick={() => paginate(index + 1)}
                  className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    currentPage === index + 1
                      ? "bg-gradient-to-r from-primaryOne-0 to-primaryTwo-0 text-white"
                      : "bg-gray-200 text-gray-600"
                  }`}
                >
                  {index + 1}
                </button>
              )
            )}
          </div>
        </div>

        {/* Right Section - Sidebar */}
        <div className="space-y-8">
          {/* Search Box */}
          <div className="bg-gradient-to-b hidden md:block from-purple-50 to-blue-50 p-10 rounded-lg shadow-lg mb-6">
            <div className="relative">
              <input
                type="text"
                placeholder="Search..."
                className="w-full px-5 py-3 rounded-full border border-blue-300 focus:outline-none"
              />
              <button className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-accentOne-0 text-white p-2 rounded-full">
                <FaSearch />
              </button>
            </div>
          </div>
          {/* Categories Section */}
          <div className="bg-gradient-to-b from-purple-50 to-blue-50 p-6 font-body rounded-lg shadow-lg">
            <h3 className="text-xl font-bold text-primaryOne-0 font-head mb-4">
              Categories
            </h3>
            <div className="border-b-2 border-primaryOne-0 w-16 mb-4"></div>
            <ul className="space-y-4 text-gray-600">
              <li
                className={`flex justify-between cursor-pointer ${
                  selectedCategory === "All" ? "text-primaryOne-0" : ""
                }`}
                onClick={() => handleCategoryClick("All")}
              >
                <span className="tracking-wider text-base">All</span>
                <span className="text-gray-500">({blogPosts.length})</span>
              </li>
              {[
                "Analytics",
                "Consulting",
                "Reliable",
                "Support",
                "Unique Technologies",
              ].map((category) => (
                <li
                  key={category}
                  className={`flex justify-between cursor-pointer ${
                    selectedCategory === category ? "text-primaryOne-0" : ""
                  }`}
                  onClick={() => handleCategoryClick(category)}
                >
                  <span className="tracking-wider text-base">{category}</span>
                  <span className="text-gray-500">
                    (
                    {
                      blogPosts.filter((post) => post.category === category)
                        .length
                    }
                    )
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Other Sidebar Sections (e.g. Recent Posts) */}
          <div className="bg-gradient-to-b from-purple-50 to-blue-50 p-6 rounded-lg shadow-lg">
            <h2 className="text-xl font-bold text-primaryOne-0 font-head mb-4">
              Recent Posts
            </h2>
            <div className="border-b-2 border-primaryOne-0 w-16 mb-4"></div>

            <ul className="space-y-4">
              {blogPosts.slice(0, 5).map((recentPost) => (
                <li key={recentPost.id} className="flex items-start space-x-4">
                  <img
                    src={recentPost.image}
                    alt={recentPost.title}
                    className="w-16 h-16 rounded-md object-cover"
                  />
                  <div>
                    <h3 className="text-lg font-bold text-gray-800">
                      {recentPost.title}
                    </h3>
                    <span className="text-sm text-gray-500">
                      {recentPost.date}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-gradient-to-b font-body from-purple-50 to-blue-50 p-6 rounded-lg shadow-lg">
            <h2 className="text-xl font-bold text-primaryOne-0 font-head mb-4">
              Popular Tags
            </h2>
            <div className="border-b-2 border-primaryOne-0 w-16 mb-4"></div>

            <div className="flex flex-wrap gap-3 cursor-pointer">
              <span
                onClick={() => handleCategoryClick("All")}
                className={`bg-blue-100 text-blue-600 hover:bg-primaryOne-0 hover:text-white px-6 py-2 rounded-full text-base ${
                  selectedCategory === "All" ? "bg-primaryOne-0 text-white" : ""
                }`}
              >
                All
              </span>
              <span
                onClick={() => handleCategoryClick("Analytics")}
                className={`bg-blue-100 text-blue-600 hover:bg-primaryOne-0 hover:text-white px-6 py-2 rounded-full text-base ${
                  selectedCategory === "Analytics"
                    ? "bg-primaryOne-0 text-white"
                    : ""
                }`}
              >
                Analytics
              </span>
              <span
                onClick={() => handleCategoryClick("Consulting")}
                className={`bg-blue-100 text-blue-600 hover:bg-primaryOne-0 hover:text-white px-6 py-2 rounded-full text-base ${
                  selectedCategory === "Consulting"
                    ? "bg-primaryOne-0 text-white"
                    : ""
                }`}
              >
                Consulting
              </span>

              <span
                onClick={() => handleCategoryClick("Unique Technologies")}
                className={`bg-blue-100 text-blue-600 hover:bg-primaryOne-0 hover:text-white px-6 py-2 rounded-full text-base ${
                  selectedCategory === "Unique Technologies"
                    ? "bg-primaryOne-0 text-white"
                    : ""
                }`}
              >
                Unique Technologies
              </span>

              <span
                onClick={() => handleCategoryClick("Support")}
                className={`bg-blue-100 text-blue-600 hover:bg-primaryOne-0 hover:text-white px-6 py-2 rounded-full text-base ${
                  selectedCategory === "Support"
                    ? "bg-primaryOne-0 text-white"
                    : ""
                }`}
              >
                Support
              </span>
              <span
                onClick={() => handleCategoryClick("Reliable")}
                className={`bg-blue-100 text-blue-600 hover:bg-primaryOne-0 hover:text-white px-6 py-2 rounded-full text-base ${
                  selectedCategory === "Reliable"
                    ? "bg-primaryOne-0 text-white"
                    : ""
                }`}
              >
                Reliable
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogPost;

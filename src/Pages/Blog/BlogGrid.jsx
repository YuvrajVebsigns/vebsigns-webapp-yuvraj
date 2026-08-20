// import { Plus } from "lucide-react";
// import React, { useEffect, useState } from "react";
// import { FaPlus } from "react-icons/fa";
// import { Link } from "react-router-dom";
// import { fetchBlogs } from "../../api/api"; // Import your API method

// const BlogGrid = () => {
//     const [blogPosts, setBlogPosts] = useState([]);
//     const [loading, setLoading] = useState(false);
//     const [error, setError] = useState("");
//     const [currentPage, setCurrentPage] = useState(1);
//     const [totalPages, setTotalPages] = useState(1);
//     const limit = 10; // blogs per page

//     // useEffect(() => {
//     //     const getBlogs = async () => {
//     //         setLoading(true);
//     //         setError("");
//     //         try {
//     //             const response = await fetchBlogs({ page: 1, limit: 10 });
//     //             console.log(response.data);
//     //             setBlogPosts(response.data.blogs || []);
//     //         } catch (err) {
//     //             console.error(err);
//     //             setError("Failed to load blogs.");
//     //         } finally {
//     //             setLoading(false);
//     //         }
//     //     };

//     //     getBlogs();
//     // }, []);
//     useEffect(() => {
//         const getBlogs = async () => {
//             setLoading(true);
//             setError("");
//             try {
//                 const response = await fetchBlogs({ page: currentPage, limit });
//                 setBlogPosts(response.data.blogs || []);
//                 setTotalPages(response.data.totalPages || 1);
//             } catch (err) {
//                 console.error(err);
//                 setError("Failed to load blogs.");
//             } finally {
//                 setLoading(false);
//             }
//         };

//         getBlogs();
//     }, [currentPage]);

//     if (loading) {
//         return <p className="text-center mt-10">Loading blogs...</p>;
//     }

//     if (error) {
//         return <p className="text-center mt-10 text-red-600">{error}</p>;
//     }

//     if (blogPosts.length === 0) {
//         return <p className="text-center mt-10">No blogs found.</p>;
//     }

//     return (

//         <section className="bg-gradient-to-br from-purple-50 to-orange-50 py-20">
//             <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//                 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
//                     {blogPosts.map((post, index) => (
//                         <Link to={`/blog/${post.slug}`} key={post.slug}>

//                             <div
//                                 className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300 p-4 relative"
//                             >
//                                 {/* Blog Image */}
//                                 <div className="relative w-full">
//                                     <svg
//                                         key={index}
//                                         viewBox="0 0 350 180"
//                                         xmlns="http://www.w3.org/2000/svg"
//                                         className="w-full h-auto" // 👈 responsive SVG scaling
//                                         preserveAspectRatio="xMidYMid slice"
//                                     >
//                                         <defs>
//                                             <pattern
//                                                 id={`imgPattern-${index}`}
//                                                 patternUnits="objectBoundingBox"
//                                                 width="1"
//                                                 height="1"
//                                             >
//                                                 <image
//                                                     href={post.image}
//                                                     x="0"
//                                                     y="0"
//                                                     width="350"
//                                                     height="180"
//                                                     preserveAspectRatio="xMidYMid slice"
//                                                 />
//                                             </pattern>
//                                         </defs>

//                                         <path
//                                             fillRule="evenodd"
//                                             clipRule="evenodd"
//                                             d="M350 15C350 6.71573 343.284 0 335 0H15C6.71573 0 0 6.71573 0 15V165C0 173.284 6.71573 180 15 180H275C283.284 180 290 173.284 290 165V135C290 126.716 296.716 120 305 120H335C343.284 120 350 113.284 350 105V15Z"
//                                             fill={`url(#imgPattern-${index})`}
//                                         />
//                                     </svg>

//                                     <button
//                                         className="absolute bottom-0 right-1 bg-yellow-300 rounded-full p-3 shadow-md 
//                 hover:bg-[#1B4BF0] hover:text-white transition-colors duration-300 
//                 group"
//                                     >
//                                         <Plus
//                                             className="w-5 h-5 transform transition-transform duration-300 group-hover:rotate-180"
//                                             strokeWidth={1.5}
//                                         />
//                                     </button>
//                                 </div>


//                                 {/* Blog Content */}
//                                 <div className="mt-4">
//                                     <p className="text-sm text-blue-600 uppercase font-semibold">
//                                         {post.categories.join(", ")}
//                                     </p>
//                                     <h3 className="text-lg font-semibold mt-1">{post.title}</h3>
//                                     <p className="text-gray-600 mt-2 text-sm">{post.excerpt}</p>

//                                     {/* Author Info */}
//                                     {/* <div className="flex items-center mt-4 text-sm text-gray-500">
//                                         <img
//                                             src="/assets/HomePage/Author.png"
//                                             alt="author"
//                                             className="w-6 h-6 rounded-full mr-2"
//                                         />
//                                         <span>by {post.author}</span>
//                                         <span className="ml-2">on {new Date(post.date).toLocaleDateString()}</span>
//                                     </div> */}
//                                 </div>
//                             </div>
//                         </Link>
//                     ))}
//                 </div>
//                 {/* Pagination */}
//                 <div className="flex justify-center mt-12 space-x-2">
//                     <button
//                         onClick={() => setCurrentPage(p => Math.max(p - 1, 1))}
//                         disabled={currentPage === 1}
//                         className={`px-4 py-2 rounded-full text-sm font-medium transition 
//                           ${currentPage === 1 ? "bg-gray-200 text-gray-500 cursor-not-allowed" : "bg-white border hover:bg-blue-600 hover:text-white"}`}
//                     >
//                         Prev
//                     </button>

//                     {[...Array(totalPages)].map((_, i) => (
//                         <button
//                             key={i}
//                             onClick={() => setCurrentPage(i + 1)}
//                             className={`px-4 py-2 rounded-full text-sm font-medium transition 
//                               ${currentPage === i + 1 ? "bg-blue-600 text-white shadow-md" : "bg-white border hover:bg-blue-600 hover:text-white"}`}
//                         >
//                             {i + 1}
//                         </button>
//                     ))}

//                     <button
//                         onClick={() => setCurrentPage(p => Math.min(p + 1, totalPages))}
//                         disabled={currentPage === totalPages}
//                         className={`px-4 py-2 rounded-full text-sm font-medium transition 
//                           ${currentPage === totalPages ? "bg-gray-200 text-gray-500 cursor-not-allowed" : "bg-white border hover:bg-blue-600 hover:text-white"}`}
//                     >
//                         Next
//                     </button>
//                 </div>
//             </div>
//         </section>

//     );
// };

// export default BlogGrid;


import { Plus } from "lucide-react";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchBlogs } from "../../api/api";

const BlogGrid = () => {
    const [blogPosts, setBlogPosts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    const limit = 10;

    useEffect(() => {
        const getBlogs = async () => {
            setLoading(true);
            setError("");

            try {
                const response = await fetchBlogs({
                    page: currentPage,
                    limit,
                });

                setBlogPosts(response.data.blogs || []);
                setTotalPages(response.data.totalPages || 1);
            } catch (err) {
                console.error(err);
                setError("Failed to load blogs.");
            } finally {
                setLoading(false);
            }
        };

        getBlogs();
    }, [currentPage]);

    if (loading) {
        return (
            <p className="text-center mt-10">
                Loading blogs...
            </p>
        );
    }

    if (error) {
        return (
            <p className="text-center mt-10 text-red-600">
                {error}
            </p>
        );
    }

    if (blogPosts.length === 0) {
        return (
            <p className="text-center mt-10">
                No blogs found.
            </p>
        );
    }

    return (
        <section className="bg-gradient-to-br from-purple-50 to-orange-50 py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Blog Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">

                    {blogPosts.map((post, index) => (
                        <Link
                            to={`/blog/${post.slug}`}
                            key={post.slug}
                            className="h-full"
                        >
                            <div className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300 p-4 relative h-full">

                                {/* Blog Image */}
                                <div className="relative w-full">
                                    <svg
                                        viewBox="0 0 350 180"
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="w-full h-auto"
                                        preserveAspectRatio="xMidYMid slice"
                                    >
                                        <defs>
                                            <pattern
                                                id={`imgPattern-${index}`}
                                                patternUnits="objectBoundingBox"
                                                width="1"
                                                height="1"
                                            >
                                                <image
                                                    href={post.image}
                                                    x="0"
                                                    y="0"
                                                    width="350"
                                                    height="180"
                                                    preserveAspectRatio="xMidYMid slice"
                                                />
                                            </pattern>
                                        </defs>

                                        <path
                                            fillRule="evenodd"
                                            clipRule="evenodd"
                                            d="M350 15C350 6.71573 343.284 0 335 0H15C6.71573 0 0 6.71573 0 15V165C0 173.284 6.71573 180 15 180H275C283.284 180 290 173.284 290 165V135C290 126.716 296.716 120 305 120H335C343.284 120 350 113.284 350 105V15Z"
                                            fill={`url(#imgPattern-${index})`}
                                        />
                                    </svg>

                                    {/* Plus Button */}
                                    <button
                                        type="button"
                                        className="absolute bottom-0 right-1 bg-yellow-300 rounded-full p-3 shadow-md hover:bg-[#1B4BF0] hover:text-white transition-colors duration-300 group"
                                    >
                                        <Plus
                                            className="w-5 h-5 transform transition-transform duration-300 group-hover:rotate-180"
                                            strokeWidth={1.5}
                                        />
                                    </button>
                                </div>

                                {/* Blog Content */}
                                <div className="mt-4">

                                    {/* Categories */}
                                    <p className="text-sm text-blue-600 uppercase font-semibold">
                                        {post.categories?.join(", ")}
                                    </p>

                                    {/* Title - Always 3 Line Height */}
                                    <h3 className="text-lg font-semibold mt-1 line-clamp-3 min-h-[84px]">
                                        {post.title}
                                    </h3>

                                    {/* Excerpt - Always 4 Line Height */}
                                    <p className="text-gray-600 mt-2 text-sm line-clamp-4 min-h-[80px]">
                                        {post.excerpt}
                                    </p>

                                </div>
                            </div>
                        </Link>
                    ))}
                </div>

                {/* Pagination */}
                <div className="flex justify-center items-center mt-12 space-x-2">

                    {/* Previous */}
                    <button
                        onClick={() =>
                            setCurrentPage((p) => Math.max(p - 1, 1))
                        }
                        disabled={currentPage === 1}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                            currentPage === 1
                                ? "bg-gray-200 text-gray-500 cursor-not-allowed"
                                : "bg-white border hover:bg-blue-600 hover:text-white"
                        }`}
                    >
                        Prev
                    </button>

                    {/* Page Numbers */}
                    {[...Array(totalPages)].map((_, i) => (
                        <button
                            key={i}
                            onClick={() => setCurrentPage(i + 1)}
                            className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                                currentPage === i + 1
                                    ? "bg-blue-600 text-white shadow-md"
                                    : "bg-white border hover:bg-blue-600 hover:text-white"
                            }`}
                        >
                            {i + 1}
                        </button>
                    ))}

                    {/* Next */}
                    <button
                        onClick={() =>
                            setCurrentPage((p) =>
                                Math.min(p + 1, totalPages)
                            )
                        }
                        disabled={currentPage === totalPages}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                            currentPage === totalPages
                                ? "bg-gray-200 text-gray-500 cursor-not-allowed"
                                : "bg-white border hover:bg-blue-600 hover:text-white"
                        }`}
                    >
                        Next
                    </button>
                </div>
            </div>
        </section>
    );
};

export default BlogGrid;
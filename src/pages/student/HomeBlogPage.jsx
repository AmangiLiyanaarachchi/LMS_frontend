import StudentDashboardLayout from '../../layouts/StudentDashboardLayout'
import { useLocation, useNavigate } from 'react-router-dom'
import { getAllBlogs } from '../../services/api/BlogsService'
import { useState, useEffect } from 'react'
import Cookies from 'js-cookie'
import HTMLRenderer from "../../components/common/HTMLRenderer";
export default function StudentAllBlogsPage() {
    const userId = Cookies.get('userId');
    const [blogs, setBlogs] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        async function fetchBlogs() {
            try {
                const response = await getAllBlogs();
                setBlogs(response.data.data);
            } catch (error) {
                console.log(error);
            }
        }
        fetchBlogs();
    }, []);

    function handleViewBlog(blog) {
        navigate(`/student/blog/${blog.id}`, { state: { data: blog } });
    }

    return (
        <StudentDashboardLayout>
            <div>
                <button type="submit"
                    onClick={() => navigate(`/student/blogs/my/${userId}`)}
                    className=" mr-6 mb-6 inline-flex items-center py-2.5 px-4 text-xs font-medium text-center text-white bg-green-700 rounded-lg focus:ring-4 focus:ring-primary-200 dark:focus:ring-primary-900 hover:bg-primary-800">
                    View My Blogs
                </button>
                <button type="submit"
                    onClick={() => navigate('/student/blog/add')}
                    className="mb-6 inline-flex items-center py-2.5 px-4 text-xs font-medium text-center text-white bg-blue-700 rounded-lg focus:ring-4 focus:ring-primary-200 dark:focus:ring-primary-900 hover:bg-primary-800">
                    Add New Blog
                </button>
                {blogs.length == 0 && (
                    <p>Nothing to show....</p>
                )}
                <section className="dark:bg-gray-100 dark:text-gray-800">

                    {/* First Blog */}
                    <div className="container max-w-6xl p-6 mx-auto space-y-6 sm:space-y-12">
                        {blogs.length > 0 && (
                            <button
                                onClick={() => handleViewBlog(blogs[0])}
                                className="block max-w-sm gap-3 mx-auto sm:max-w-full group hover:no-underline focus:no-underline lg:grid lg:grid-cols-12 dark:bg-gray-50">
                                <img src={blogs[0].coverImg} alt={blogs[0].title} className="object-cover w-full h-64 rounded sm:h-96 lg:col-span-7 dark:bg-gray-500" />
                                <div className="p-6 space-y-2 lg:col-span-5">
                                    <h3 className="text-2xl font-semibold sm:text-4xl">{blogs[0].title}</h3>
                                    <span className="text-xs dark:text-gray-600">{blogs[0].publishAt}</span> <br />
                                    <span className="text-xs dark:text-gray-600">By {blogs[0].author.username}</span>
                                    <div>
                                        <HTMLRenderer htmlContent={blogs[0].content.length > 500 ? blogs[0].content.substring(0, 500) : blogs[0].content} />
                                    </div>
                                </div>
                            </button>
                        )}
                        {/* Blogs from 2 */}
                        <div className="grid justify-center grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {blogs.length > 1 && (
                                <>
                                    {blogs.slice(1).map((blog) => (
                                        <button
                                            key={blog.id}
                                            onClick={() => handleViewBlog(blog)}
                                            className="max-w-sm mx-auto group hover:no-underline focus:no-underline dark:bg-gray-50">
                                            <img role="presentation" className="object-cover w-full rounded h-44 dark:bg-gray-500" src={blog.coverImg} alt={blog.title} />
                                            <div className="p-6 space-y-2">
                                                <h3 className="text-2xl font-semibold">{blog.title}</h3>
                                                <span className="text-xs dark:text-gray-600">{blogs[0].publishAt}</span> <br />
                                                <span className="text-xs dark:text-gray-600">By {blogs[0].author.username}</span>
                                                <div>
                                                    <HTMLRenderer htmlContent={blog.content.length > 500 ? blog.content.substring(0, 500) : blog.content} />
                                                </div>
                                            </div>
                                        </button>
                                    ))}
                                </>
                            )}
                        </div>
                    </div>

                </section>
            </div>
        </StudentDashboardLayout>
    );
}

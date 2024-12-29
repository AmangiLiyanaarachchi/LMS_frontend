import StudentDashboardLayout from "../../layouts/StudentDashboardLayout";
import { getBlogsForUser, deleteBlog } from '../../services/api/BlogsService';
import { useState, useEffect } from 'react';
import Cookies from 'js-cookie';
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function StudentBlogsPage() {
    const navigate = useNavigate();
    const userId = Cookies.get('userId');
    const [userBlogs, setUserBlogs] = useState([]);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [blogToDelete, setBlogToDelete] = useState(null);
    useEffect(() => {
        async function fetchBlogsForUser() {
            try {
                const response = await getBlogsForUser(userId);
                console.log(JSON.stringify(response));
                setUserBlogs(response.data.data);
                console.log(response.data.data);
            } catch (error) {
                console.log(error);
            }
        }
        fetchBlogsForUser();
    }, [userId]);

    const handleViewBlog = (blog) => {
        navigate(`/student/blog/${blog.id}`, { state: { data: blog } });
    };

    const handleEditBlog = (blog) => {
        navigate(`/student/blog/edit/${blog.id}`, { state: { data: blog } });
    };

    const handleDeleteBlog = async () => {
        try {
            const response = await deleteBlog(blogToDelete);
            if (response.status === 200) {
                setUserBlogs(userBlogs.filter(blog => blog.id !== blogToDelete));
                toast.success('Blog deleted successfully')
            } else {
                toast.error('Failed to delete blog, please try again')
            }
        } catch (error) {
            toast.error("Request Failed, Please Try Again!!!");
            console.error(error);
        }
        finally {
            setShowDeleteModal(false);
            setBlogToDelete(null);
        }
    };

    const openDeleteModal = (blogId) => {
        setBlogToDelete(blogId);
        setShowDeleteModal(true);
    };

    const closeDeleteModal = () => {
        setShowDeleteModal(false);
        setBlogToDelete(null);
    };

    const rejectedBlogs = userBlogs.filter(blog => blog.status === 'rejected');
    const pendingBlogs = userBlogs.filter(blog => blog.status === 'pending');
    const approvedBlogs = userBlogs.filter(blog => blog.status === 'approved');

    const renderBlogSection = (title, blogs) => (
        <div>
            
            <h2 className="text-xl font-bold mb-4">{title}</h2>
            {blogs.length == 0 && (
                <p className="text-gray-500">No {title} Found.</p>
            )}
            <div className="grid justify-center grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {blogs.length > 0 && blogs.map((blog) => (
                    <div
                        key={blog.id}
                        className="max-w-sm mx-auto group dark:bg-gray-50 shadow-lg rounded-lg"
                    >
                        <img
                            role="presentation"
                            className="object-cover w-full rounded-t-lg h-44 dark:bg-gray-500"
                            src={blog.coverImg}
                            alt={blog.title}
                        />
                        <div className="p-6 space-y-2">
                            <h3 className="text-2xl font-semibold">{blog.title}</h3>
                            <span className="text-xs dark:text-gray-600">{blog.publishAt}</span>
                            <div className="mb-6 inline-flex items-center rounded-md shadow-sm mt-4">
                                <button
                                    onClick={() => handleViewBlog(blog)}
                                    className="text-slate-800 hover:text-blue-600 text-sm bg-white hover:bg-slate-100 border border-slate-200 rounded-l-lg font-medium px-4 py-2 inline-flex items-center space-x-1"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-6 h-6">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
                                    </svg>
                                    <span className="hidden md:inline-block">View</span>
                                </button>
                                <button
                                    onClick={() => handleEditBlog(blog)}
                                    className="text-slate-800 hover:text-blue-600 text-sm bg-white hover:bg-slate-100 border border-slate-200 rounded-l-lg font-medium px-4 py-2 inline-flex items-center space-x-1"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-6 h-6">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
                                    </svg>
                                    <span className="hidden md:inline-block">Edit</span>
                                </button>
                                <button
                                    onClick={() => openDeleteModal(blog.id)}
                                    className="text-slate-800 hover:text-blue-600 text-sm bg-white hover:bg-slate-100 border border-slate-200 rounded-r-lg font-medium px-4 py-2 inline-flex items-center space-x-1"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="red" className="w-6 h-6">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                                    </svg>
                                    <span className="hidden md:inline-block text-red-500">Delete</span>
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );


    return (
        <>
            <StudentDashboardLayout>
                <div>

                    <div className="container mx-auto p-6">

                        {renderBlogSection('Approved Blogs', approvedBlogs)}
                        {renderBlogSection('Rejected Blogs', rejectedBlogs)}
                        {renderBlogSection('Pending Blogs', pendingBlogs)}
                    </div>
                </div>
                {showDeleteModal && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
                        <div className="bg-white p-6 rounded-lg shadow-lg">
                            <h2 className="text-xl font-semibold mb-4">Confirm Deletion</h2>
                            <p className="mb-4">Are you sure you want to delete this course section?</p>
                            <div className="flex justify-end">
                                <button
                                    onClick={closeDeleteModal}
                                    className="mr-4 bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-2 px-4 rounded"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleDeleteBlog}
                                    className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded"
                                >
                                    Confirm
                                </button>
                            </div>
                        </div>
                    </div>
                )}
                <ToastContainer />
            </StudentDashboardLayout>
        </>
    );
}

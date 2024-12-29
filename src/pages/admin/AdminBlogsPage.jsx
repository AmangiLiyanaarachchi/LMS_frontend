import { useState, useEffect } from 'react';
import { getAllBlogs, getPendingBlogs } from '../../services/api/BlogsService';
import AdminDashboardLayout from "../../layouts/AdminDashboardLayout";
import { useNavigate } from "react-router-dom";

export default function AdminBlogsPage() {
    const [approvedBlogs, setApprovedBlogs] = useState([]);
    const [pendingBlogs, setPendingBlogs] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        let isMounted = true; // Track if component is still mounted

        async function fetchApprovedBlogs() {
            try {
                const response = await getAllBlogs();
                if (isMounted) {
                    setApprovedBlogs(response.data.data);
                    console.log(JSON.stringify(response.data.data))
                }
            } catch (error) {
                if (isMounted) {
                    console.log(error);
                }
            }
        }

        async function fetchPendingBlogs() {
            try {
                const res = await getPendingBlogs();
                if (isMounted) {
                    setPendingBlogs(res.data.data);
                    console.log(JSON.stringify(res.data.data))
                    // alert(JSON.stringify(res));
                }
            } catch (error) {
                if (isMounted) {
                    console.log(error) 
                }
            }
        }

        fetchApprovedBlogs();
        fetchPendingBlogs();

        return () => {
            isMounted = false; // Cleanup function to mark component as unmounted
        };
    }, []);

    const handleViewBlog = (blog) => {
        navigate(`/admin/dashboard/blog/${blog.id}`, { state: { data: blog }});
    };

    return (
        <AdminDashboardLayout>
            <div className="container mx-auto px-4 sm:px-8">
                <div className="py-8">
                    <div className="flex justify-between">
                        <h2 className="text-2xl font-semibold leading-tight">Pending Blogs</h2>
                    </div>
                    <div className="my-4 overflow-x-auto">
                        <table className="min-w-full leading-normal shadow-md rounded-lg overflow-hidden">
                            <thead>
                                <tr>
                                    <th
                                        scope="col"
                                        className="px-5 py-3 bg-gray-100 border-b border-gray-200 text-gray-800 text-left text-sm uppercase font-normal"
                                    >
                                        Title
                                    </th>
                                    <th
                                        scope="col"
                                        className="px-5 py-3 bg-gray-100 border-b border-gray-200 text-gray-800 text-left text-sm uppercase font-normal"
                                    >
                                        User Name
                                    </th>
                                    <th
                                        scope="col"
                                        className="px-5 py-3 bg-gray-100 border-b border-gray-200 text-gray-800 text-left text-sm uppercase font-normal"
                                    >
                                        Published Timestamp
                                    </th>
                                    <th
                                        scope="col"
                                        className="px-5 py-3 bg-gray-100 border-b border-gray-200 text-gray-800 text-left text-sm uppercase font-normal"
                                    >
                                        Status
                                    </th>
                                    <th
                                        scope="col"
                                        className="px-5 py-3 bg-gray-100 border-b border-gray-200 text-gray-800 text-left text-sm uppercase font-normal"
                                    >
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                            {pendingBlogs.length === 0 && (
                                    <tr>
                                        <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm" colSpan="5">
                                            <p className="text-gray-900 whitespace-no-wrap text-center">No pending blogs found</p>
                                        </td>
                                    </tr>
                                
                                )}
                                {pendingBlogs.map((blog) => (
                                    <tr key={blog.id}>
                                        <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                                            <p className="text-gray-900 whitespace-no-wrap">{blog.title}</p>
                                        </td>
                                        <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                                            <p className="text-gray-900 whitespace-no-wrap">{blog.author.username}</p>
                                        </td>
                                        <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                                            <p className="text-gray-900 whitespace-no-wrap">{blog.createAt}</p>
                                        </td>
                                        <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                                            <span className={`px-2 py-1 rounded-full text-white ${blog.status === 'rejected' ? 'bg-red-500' : 'bg-green-500'}`}>
                                                {blog.status}
                                            </span>
                                        </td>
                                        <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                                            <button
                                                onClick={() => handleViewBlog(blog)}
                                                className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                                            >
                                                View
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="py-8">
                    <div className="flex justify-between">
                        <h2 className="text-2xl font-semibold leading-tight">Approved Blogs</h2>
                    </div>
                    <div className="my-4 overflow-x-auto">
                        <table className="min-w-full leading-normal shadow-md rounded-lg overflow-hidden">
                            <thead>
                                <tr>
                                    <th
                                        scope="col"
                                        className="px-5 py-3 bg-gray-100 border-b border-gray-200 text-gray-800 text-left text-sm uppercase font-normal"
                                    >
                                        Title
                                    </th>
                                    <th
                                        scope="col"
                                        className="px-5 py-3 bg-gray-100 border-b border-gray-200 text-gray-800 text-left text-sm uppercase font-normal"
                                    >
                                        User Name
                                    </th>
                                    <th
                                        scope="col"
                                        className="px-5 py-3 bg-gray-100 border-b border-gray-200 text-gray-800 text-left text-sm uppercase font-normal"
                                    >
                                        Published Timestamp
                                    </th>
                                    <th
                                        scope="col"
                                        className="px-5 py-3 bg-gray-100 border-b border-gray-200 text-gray-800 text-left text-sm uppercase font-normal"
                                    >
                                        Status
                                    </th>
                                    <th
                                        scope="col"
                                        className="px-5 py-3 bg-gray-100 border-b border-gray-200 text-gray-800 text-left text-sm uppercase font-normal"
                                    >
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {approvedBlogs.length === 0 && (
                                    <tr>
                                        <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm" colSpan="5">
                                            <p className="text-gray-900 whitespace-no-wrap text-center">No approved blogs found</p>
                                        </td>
                                    </tr>
                                
                                )}
                                {approvedBlogs.map((blog) => (
                                    <tr key={blog.id}>
                                        <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                                            <p className="text-gray-900 whitespace-no-wrap">{blog.title}</p>
                                        </td>
                                        <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                                            <p className="text-gray-900 whitespace-no-wrap">{blog.author.username}</p>
                                        </td>
                                        <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                                            <p className="text-gray-900 whitespace-no-wrap">{blog.createAt}</p>
                                        </td>
                                        <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                                            <span className={`px-2 py-1 rounded-full text-white ${blog.status === 'rejected' ? 'bg-red-500' : 'bg-green-500'}`}>
                                                {blog.status}
                                            </span>
                                        </td>
                                        <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                                            <button
                                                onClick={() => handleViewBlog(blog)}
                                                className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                                            >
                                                View
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </AdminDashboardLayout>
    );
}

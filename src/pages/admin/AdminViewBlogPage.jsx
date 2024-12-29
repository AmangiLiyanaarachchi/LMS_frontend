import { useState } from 'react';
import { useLocation, useNavigate } from "react-router-dom";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import HTMLRenderer from "../../components/common/HTMLRenderer";
import AdminDashboardLayout from "../../layouts/AdminDashboardLayout";
import { reviewBlog } from '../../services/api/BlogsService';

export default function AdminViewBlogPage() {
    const location = useLocation();
    const blog = location.state?.data;
    //alert(JSON.stringify(blog.content))
    const navigate = useNavigate();

    const [showConfirmationModal, setShowConfirmationModal] = useState(false);
    const [statusToConfirm, setStatusToConfirm] = useState('');

    const handleReviewBlog = async (status) => {
        try {
            const data = {
                id: blog.id,
                status
            };
            const response = await reviewBlog(data);
            toast.success(`Blog has been ${status === 'approved' ? 'approved' : 'rejected'}.`);
            // navigate('/admin/blogs'); // Navigate back to the blogs list after reviewing
        } catch (error) {
            console.error(error);
            toast.error('An error occurred while reviewing the blog.');
        }
    };

    const openConfirmationModal = (status) => {
        setStatusToConfirm(status);
        setShowConfirmationModal(true);
    };

    const closeConfirmationModal = () => {
        setShowConfirmationModal(false);
        setStatusToConfirm('');
    };

    const confirmReviewBlog = () => {
        handleReviewBlog(statusToConfirm);
        closeConfirmationModal();
    };

    return (
        <>
            <AdminDashboardLayout>
                <div className="max-w-screen-xl mx-auto">
                    <div className="mt-10">
                        <div className="mb-4 md:mb-0 w-full max-w-screen-md mx-auto relative" style={{ height: '24em' }}>
                            <div
                                className="absolute left-0 bottom-0 w-full h-full z-10"
                                style={{ backgroundImage: 'linear-gradient(180deg, transparent, rgba(0, 0, 0, 0.7))' }}
                            ></div>
                            <img src={blog.coverImg} className="absolute left-0 top-0 w-full h-full z-0 object-cover" alt={blog.title} />
                            <div className="p-4 absolute bottom-0 left-0 z-20">
                                <h2 className="text-4xl font-semibold text-gray-100 leading-tight">
                                    {blog.title}
                                </h2>
                                <div className="flex mt-3">
                                    <div>
                                        <p className="font-semibold text-gray-200 text-sm">{blog.author.username || "Unknown Author"}</p>
                                        <p className="font-semibold text-gray-400 text-xs">{blog.createAt}</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="px-4 lg:px-0 mt-12 text-gray-700 max-w-screen-md mx-auto text-lg leading-relaxed">
                            <HTMLRenderer htmlContent={blog.content} />
                        </div>
                        <div className="mt-6 flex justify-center">
                            <button
                                onClick={() => openConfirmationModal('approved')}
                                className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded mr-4"
                            >
                                Accept
                            </button>
                            <button
                                onClick={() => openConfirmationModal('rejected')}
                                className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded"
                            >
                                Reject
                            </button>
                        </div>
                    </div>
                </div>
                {showConfirmationModal && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
                        <div className="bg-white p-6 rounded-lg shadow-lg">
                            <h2 className="text-xl font-semibold mb-4">Confirm {statusToConfirm === 'accepted' ? 'Acceptance' : 'Rejection'}</h2>
                            <p className="mb-4">Are you sure you want to {statusToConfirm} this blog?</p>
                            <div className="flex justify-end">
                                <button
                                    onClick={closeConfirmationModal}
                                    className="mr-4 bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-2 px-4 rounded"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={confirmReviewBlog}
                                    className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded"
                                >
                                    Confirm
                                </button>
                            </div>
                        </div>
                    </div>
                )}
                <ToastContainer />
            </AdminDashboardLayout>
        </>
    );
}

import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import Cookies from 'js-cookie';
import { useNavigate } from 'react-router-dom';
import logo from './../../images/logo_2.png'
function AdminSideNavbar() {
    const navigate = useNavigate();
    const [showLogoutModal, setShowLogoutModal] = useState(false);

    const handleLogout = (e) => {
        e.preventDefault()
        Cookies.remove('access_token')
        navigate('/')
        setShowLogoutModal(false);

    }

    const openLogoutModal = (course) => {
        setShowLogoutModal(true);
    }

    const closeLogoutModal = () => {
        setShowLogoutModal(false);
    }

    return (
        <div>
            <aside className="flex flex-col w-64 h-screen px-5 py-8 overflow-y-auto bg-white border-r rtl:border-r-0 rtl:border-l dark:bg-gray-900 dark:border-gray-700">
                <a href="#">
                    <img className="w-auto" src={logo} alt="" />
                </a>
                <div className="flex flex-col justify-between flex-1 mt-2">
                    <nav className="-mx-3 ">
                        <div className="space-y-1">
                            <label className="px-3 text-xs text-gray-500 uppercase dark:text-gray-400"></label>
                            <Link
                                to="/admin/dashboard/settings"
                                className="flex items-center px-3 py-3 text-gray-600 transition-colors duration-300 transform rounded-lg dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 dark:hover:text-gray-200 hover:text-gray-700"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-5 h-5">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M3 14h18" />
                                </svg>
                                <span className="mx-2 text-sm font-medium">Settings</span>
                            </Link>


                        </div>

                        <div className="space-y-1">
                            <label className="px-3 text-xs text-gray-500 uppercase dark:text-gray-400"></label>


                            <Link
                                to="/admin/dashboard/courses"
                                className="flex items-center px-3 py-3 text-gray-600 transition-colors duration-300 transform rounded-lg dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 dark:hover:text-gray-200 hover:text-gray-700"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-5 h-5">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5zm0 7v-5.4a5.5 5.5 0 10-4 0V21h4z" />
                                </svg>
                                <span className="mx-2 text-sm font-medium">Manage Courses</span>
                            </Link>

                        </div>

                        <div className="space-y-1">
                            <label className="px-3 text-xs text-gray-500 uppercase dark:text-gray-400"></label>


                            <Link
                                to="/admin/dashboard/blogs"
                                className="flex items-center px-3 py-3 text-gray-600 transition-colors duration-300 transform rounded-lg dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 dark:hover:text-gray-200 hover:text-gray-700"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" className="w-5 h-5">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25zM6.75 12h.008v.008H6.75V12zm0 3h.008v.008H6.75V15zm0 3h.008v.008H6.75V18z" />
                                </svg>
                                <span className="mx-2 text-sm font-medium">Manage Blogs</span>
                            </Link>

                        </div>


                        <div className="space-y-1">
                            <label className="px-3 text-xs text-gray-500 uppercase dark:text-gray-400"></label>


                            <Link
                                to="/admin/dashboard/backups"
                                className="flex items-center px-3 py-3 text-gray-600 transition-colors duration-300 transform rounded-lg dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 dark:hover:text-gray-200 hover:text-gray-700"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-5 h-5">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v16h16V4H4zm4 4h8v2H8V8zm0 4h5v2H8v-2z" />
                                </svg>
                                <span className="mx-2 text-sm font-medium">Backups</span>
                            </Link>

                        </div>

                        <div className="space-y-1">
                            <label className="px-3 text-xs text-gray-500 uppercase dark:text-gray-400"></label>

                            <span
                                onClick={() => openLogoutModal()}
                                className="flex items-center px-3 py-3 text-gray-600 transition-colors duration-300 transform rounded-lg dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 dark:hover:text-gray-200 hover:text-gray-700 cursor-pointer"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-5 h-5">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                                <span className="mx-2 text-sm font-medium">Logout</span>
                            </span>

                        </div>

                    </nav>
                </div>
            </aside>

            {showLogoutModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
                    <div className="bg-white p-6 rounded-lg shadow-lg">
                        <h2 className="text-red-600 text-xl font-semibold mb-4">Confirm Logout</h2>
                        <p className="mb-4 text-black">Are you sure you want to Logout?</p>
                        <div className="flex justify-end">
                            <button
                                onClick={closeLogoutModal}
                                className="mr-4 bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-2 px-4 rounded"
                            >
                                No
                            </button>
                            <button
                                onClick={handleLogout}
                                className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded"
                            >
                                Yes
                            </button>
                        </div>
                    </div>
                </div>
            )}

        </div>
    )
}

export default AdminSideNavbar
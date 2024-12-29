import React,{useState} from 'react'
import Cookies from 'js-cookie'
import { Link, useNavigate } from 'react-router-dom';

function TopNavbar() {
    const navigate = useNavigate();
    const [showLogoutModal, setShowLogoutModal] = useState(false);

    const handleLogout= (e)=>{
        e.preventDefault()
        Cookies.remove('access_token')
        Cookies.remove('userId')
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

            <header className="dark:bg-gray-900 dark:border-gray-700">
                <nav className="container mx-auto px-6 py-3">
                    <div className="flex items-center justify-between">
                        <div className="text-white font-bold text-xl">
                            <a href="#">EduHub - Learning Management System</a>
                        </div>
                        <div className="hidden md:block">
                            <ul className="flex items-center space-x-8">
                                
                                <li>
                                    <Link 
                                    onClick={() => openLogoutModal()}
                                    className="text-white">
                                        Logout
                                    </Link>
                                </li>
                            </ul>
                        </div>
                       
                    </div>
                   

                </nav>
            </header>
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

export default TopNavbar
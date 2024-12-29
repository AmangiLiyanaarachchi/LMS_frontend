import React, { useEffect, useState } from 'react'
import StudentDashboardLayout from '../../layouts/StudentDashboardLayout'
import AssignmentCard from '../../components/studentcomponents/ViewAssignment'
import assignment from '../../images/assignment.png'
import { useLocation, useNavigate } from 'react-router-dom';
import { getCourseContents } from '../../services/api/CourseSections.js'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
function StudentCoursePage() {
    const location = useLocation();
    const navigate = useNavigate();
    const [course, setCourse] = useState(location.state?.data || {});
    const [courseSections, setCourseSections] = useState([]);
    useEffect(() => {
        async function fetchCourseContent() {
            try {
                const response = await getCourseContents(course.id);
                if (response.status === 200) {
                    setCourseSections(response.data.data);
                    console.log(JSON.stringify(response.data.data))
                } else {
                    console.log("No available Course Sections");
                }
            } catch (error) {
                console.error('Error fetching courses:', error);
                toast.error('Error fetching courses. Please try again.');
            }
        }
        if (course.id) {
            fetchCourseContent();
        }
    }, [course]);

    const getFileType = (url) => {
        const extension = url.split('.').pop().toLowerCase().split('?');
        const imageExtensions = ['jpg', 'jpeg', 'png', 'gif'];
        const videoExtensions = ['mp4', 'mov', 'avi', 'wmv'];
        const fileExtensions = ['pdf']
        if (imageExtensions.includes(extension[0])) return 'image';
        if (videoExtensions.includes(extension[0])) return 'video';
        if (fileExtensions.includes(extension[0])) return 'file';
        return 'unknown';
    };

    const handleAssignmentSubmit = (section) => {
        navigate(`/student/assignment/submission/${section.id}`, { state: { data: section, id: course.id } });
    }

    const formatDate = (dateTimeString) => dateTimeString.split('T')[0];
    return (
        <StudentDashboardLayout>
            <>
                <style>
                    {`
                        @keyframes bounce {
                            0%, 100% {
                            transform: translateY(0);
                            }
                            50% {
                            transform: translateY(-8px);
                            }
                        }
                    `}
                </style>
                <div className='shadow-lg'>
                    {/* Course Heading */}
                    <div className='pt-4 pb-4 pl-2'>
                        <h1 className='text-2xl font-bold'>{course.courseID} | {course.title}</h1>
                        <p>{course.description}</p>
                    </div>
                    <hr />
                    {/* Course Sections */}
                    <div className='pt-4 pb-4 pl-2'>
                        {courseSections.map((section) => (
                            section.visibility && (
                                <div key={`enrolled${section.id}`} className="py-5">
                                    <details className="group">
                                        <summary className="font-medium cursor-pointer list-none">
                                            <span className='font-bold text-xl'>{section.title}</span>
                                            <span className="ml-auto transition group-open:rotate-180">
                                                <svg
                                                    style={{ animation: 'bounce 1s infinite' }}
                                                    fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" width="24">
                                                    <path d="M6 9l6 6 6-6"></path>
                                                </svg>
                                            </span>
                                        </summary>

                                        <div>
                                            {section.contentType === 'lesson' && (
                                                <div>
                                                    <p>{section.description}</p>
                                                </div>
                                            )}
                                            {section.contentUrl && (
                                                <div className='mt-3'>
                                                    {getFileType(section.contentUrl) === 'image' && (
                                                        <img src={section.contentUrl} alt="image file" />
                                                    )}
                                                    {getFileType(section.contentUrl) === 'video' && (
                                                        <video controls>
                                                            <source src={section.contentUrl} type="video/mp4" />
                                                        </video>
                                                    )}
                                                    {getFileType(section.contentUrl) === 'file' && (
                                                        <a href={section.contentUrl}>
                                                            Click here to see the file
                                                        </a>
                                                    )}
                                                    {getFileType(section.contentUrl) === 'unknown' && (
                                                        <p>Unknown file type</p>
                                                    )}
                                                </div>
                                            )}
                                            {section.contentType === 'assignment' && (
                                                <div className='flex flex-row p-4 flex-start bg-gray-200 shadow-xl m-4 rounded-md'>
                                                    <img
                                                        src={assignment}
                                                        alt="Assignment Icon"
                                                        style={{ width: '64px', height: '64px' }}
                                                    />
                                                    <div className='ml-8'>
                                                        <p>
                                                            <span className='font-bold'>
                                                                <a href="/student/assignment/submission/:id" className='text-blue-500 hover:underline'>
                                                                    {section.description}
                                                                </a>
                                                            </span>
                                                            <br />
                                                            <span>Start Date: {formatDate(section.startDate)}</span> <br />
                                                            <span>Due Date: {formatDate(section.endDate)}</span>
                                                        </p>
                                                        <button
                                                            onClick={() => handleAssignmentSubmit(section)}
                                                            className="text-slate-800 hover:text-blue-600 text-sm bg-white hover:bg-slate-100 border border-slate-200 rounded-l-lg font-medium px-4 py-2 inline-flex items-center space-x-1"
                                                        >
                                                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-6 h-6">
                                                                <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
                                                            </svg>
                                                            <span className="hidden md:inline-block">View Assignment</span>
                                                        </button>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    </details>
                                    <hr />
                                </div>
                            )
                        ))}

                    </div>
                </div>
            </>
            <ToastContainer />
        </StudentDashboardLayout>

    )
}

export default StudentCoursePage
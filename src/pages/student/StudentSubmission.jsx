import React, { useEffect, useState } from 'react';
import StudentDashboardLayout from '../../layouts/StudentDashboardLayout';
import assignment from '../../images/assignment.png';
import { submitAssignment, getOneSubmission } from '../../services/api/Submissions';
import { json, useLocation } from 'react-router-dom';
import { storage } from '../../config/firebase';
import { ref, uploadBytesResumable, getDownloadURL } from 'firebase/storage';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Cookies from 'js-cookie';
import {getSettings} from '../../services/api/Settings.js'
const StudentSubmission = () => {

    const [studentUploadSize, setStudentUploadSize] = useState('');
    const [isSettingsAvailable, setIsSettingsAvailable] = useState(false);
    const location = useLocation();
    const assignmentDetails = location.state?.data || {};
    const courseId = location.state?.id || null;
    // course/:courseId/user/:userId/assignment/:assignmentId
    const [prevSubmission, setPrevSubmission] = useState(null);
    useEffect(() => {
        const fetchSubmission = async () => {
            try {
                const response = await getOneSubmission({
                    courseId: courseId,
                    userId: Cookies.get('userId'),
                    assignmentId: assignmentDetails.id
                });
                if (response.status === 200) {
                    setPrevSubmission(response.data.data);
                }
                else {
                    console.log('No previous submission found');
                }
            } catch (error) {
                console.error('Error fetching previous submission:', error);
            }
        };
        const fetchSettings = async () => {

            try {
                const params = { id: 1 };
                const response = await getSettings(params);
                if (response.status === 200 && response.data) {
                    setStudentUploadSize(response.data.studentUploadSize);

                } else {
                    setIsSettingsAvailable(false);
                }
            } catch (error) {
                console.error('Error fetching settings:', error);
                setIsSettingsAvailable(false);
            }
        };
        fetchSettings();
        fetchSubmission();
    }, [])

    const [file, setFile] = useState(null);
    const [fileURL, setFileURL] = useState('');
    const [uploadProgress, setUploadProgress] = useState(0);

    const handleFileChange = (e) => {
        const newFile = e.target.files[0];
        setFile(newFile);
    };

    const handleRemoveFile = () => {
        setFile(null);
        setUploadProgress(0);
    };

    const handleSubmit = async () => {
        if (!file) {
            toast.error('Please select a file to submit.');
            return;
        }
        if (file && studentUploadSize) {
            if ((file.size / (1024 * 1024)) > studentUploadSize) {
                toast.error('File size exceeds the limit');
                return;
            }
        }

        const storageRef = ref(storage, `assignments/${file.name}`);
        const uploadTask = uploadBytesResumable(storageRef, file);

        uploadTask.on('state_changed',
            (snapshot) => {
                const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
                setUploadProgress(progress);
            },
            (error) => {
                console.error('Upload failed:', error);
                toast.error('Upload failed, please try again');
            },
            async () => {
                try {
                    const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
                    setFileURL(downloadURL);
                    const data = {
                        courseId: courseId,
                        assignmentId: assignmentDetails.id,
                        subTime: Date.now(),
                        subURL: downloadURL
                    };

                    const res = await submitAssignment(data);
                    if (res.status === 201) {
                        console.log('Assignment submitted successfully');
                        toast.success("Assignment Submitted Successfully");
                        handleRemoveFile(); // Clear the file and progress state after successful submission
                    } else {
                        console.log('Assignment submission failed');
                        toast.error("Assignment Submission Failed!!!, Please try again...");
                        handleRemoveFile();
                    }
                    setFile(null)
                } catch (error) {
                    console.error('Error uploading file:', error);
                    toast.error("Assignment Submission Failed!!!, Please try again...");
                    setFile(null)
                    handleRemoveFile();
                }
            }
        );
    };

    const formatDate = (dateTimeString) => dateTimeString.split('T')[0];

    return (
        <StudentDashboardLayout>
            <div>
                <div className='flex flex-col p-4 bg-gray-100 shadow-xl rounded-md m-4 '>
                    <div className='flex flex-row flex-start'>
                        <div>
                            <img
                                src={assignment}
                                alt="Assignment Icon"
                                style={{ width: '64px', height: '64px' }}
                            />
                        </div>
                        <div className='ml-8'>
                            <p>
                                <span className='font-bold'><a href=""><p className='hover:underline font-bold'>{assignmentDetails.title} </p></a></span>
                                <span>Start Date: {formatDate(assignmentDetails.startDate)}</span> <br />
                                <span>Due Date: {formatDate(assignmentDetails.endDate)}</span>
                            </p>
                        </div>
                    </div>
                    <div className='mt-4'>
                        <p>{assignmentDetails.description}</p>
                    </div>
                    {prevSubmission && (
                        <>
                            <div className='mt-4'>
                                <p>Previous Submission:</p>
                                <a href={prevSubmission.subURL} target="_blank" rel="noreferrer" className='text-blue-500 underline'>
                                    {prevSubmission.subURL}
                                </a>
                            </div>
                            {/* <div className='mt-4'>
                            {(prevSubmission.subTime && formatDate(prevSubmission.subTime) < formatDate(assignmentDetails.endDate)) && (
                                <p className='text-green-500'>Submitted on: {formatDate(prevSubmission.subTime)}</p>
                            )}
                            {(prevSubmission.subTime && formatDate(prevSubmission.subTime) > formatDate(assignmentDetails.endDate)) && (
                                <p className='text-green-500'>Late Submission on: {formatDate(prevSubmission.subTime)}</p>
                            )}
                            
                        </div> */}
                        </>

                    )}
                    <div>
                        {/* File Uploader */}
                        <label htmlFor="uploadFile"
                            className="bg-white text-gray-500 font-semibold text-base rounded max-w-md h-52 flex flex-col items-center justify-center cursor-pointer border-2 border-gray-300 border-dashed mx-auto font-[sans-serif]">
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-11 mb-2 fill-gray-500" viewBox="0 0 32 32">
                                <path
                                    d="M23.75 11.044a7.99 7.99 0 0 0-15.5-.009A8 8 0 0 0 9 27h3a1 1 0 0 0 0-2H9a6 6 0 0 1-.035-12 1.038 1.038 0 0 0 1.1-.854 5.991 5.991 0 0 1 11.862 0A1.08 1.08 0 0 0 23 13a6 6 0 0 1 0 12h-3a1 1 0 0 0 0 2h3a8 8 0 0 0 .75-15.956z"
                                    data-original="#000000" />
                                <path
                                    d="M20.293 19.707a1 1 0 0 0 1.414-1.414l-5-5a1 1 0 0 0-1.414 0l-5 5a1 1 0 0 0 1.414 1.414L15 16.414V29a1 1 0 0 0 2 0V16.414z"
                                    data-original="#000000" />
                            </svg>
                            Upload file
                            <input type="file" id="uploadFile" className="hidden" onChange={handleFileChange} />
                            <p className="text-xs font-medium text-gray-400 mt-2">PNG, JPG SVG, WEBP, and GIF are allowed.</p>
                        </label>
                    </div>

                    {file && (
                        <div className='mt-4'>
                            <div className='flex items-center mb-2'>
                                <p className='text-blue-500 underline'>
                                    {file.name}
                                </p>
                                <button
                                    onClick={handleRemoveFile}
                                    className='ml-4 bg-red-500 text-white px-2 py-1 rounded'>
                                    Remove
                                </button>
                            </div>
                        </div>
                    )}

                    <button
                        className='bg-blue-500 text-white p-2 mt-4'
                        onClick={handleSubmit}>
                        Submit
                    </button>

                    {uploadProgress > 0 && (
                        <>
                            Upload Progress
                            <div className='w-full bg-gray-200 rounded-full h-2.5 mt-4'>
                                <div className='bg-blue-600 h-2.5 rounded-full' style={{ width: `${uploadProgress}%` }}></div>
                            </div>
                        </>
                    )}


                </div>
            </div>
            <ToastContainer />
        </StudentDashboardLayout>
    );
};

export default StudentSubmission;

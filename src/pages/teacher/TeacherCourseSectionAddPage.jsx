import React, { useState, useEffect } from 'react';
import TeacherDashboardLayout from '../../layouts/TeacherDashboardLayout';
import { createCourseSection } from '../../services/api/CourseSections';
import { getSettings } from '../../services/api/Settings';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useLocation } from 'react-router-dom';
import { storage } from '../../config/firebase';
import { ref, uploadBytesResumable, getDownloadURL } from 'firebase/storage';

function TeacherCourseSectionAddPage() {
  const location = useLocation();
  const currentPath = location.pathname;
  const pathArray = currentPath.split('/');
  const courseId = pathArray.at(-1);

  const [sectionType, setSectionType] = useState('');
  const [sectionHeading, setSectionHeading] = useState('');
  const [sectionDescription, setSectionDescription] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [visibility, setVisibility] = useState(false);
  const [file, setFile] = useState(null);
  const [fileStatus, setFileStatus] = useState(true);
  const [error, setError] = useState('');
  const [uploadProgress, setUploadProgress] = useState(0);
  const [progressVisibility, setProgressVisibility] = useState(false);

  const [maxFileSizeForTeacher, setmaxFileSizeForTeacher] = useState(null)

  useEffect(() => {
    const fetchSettings = async () => {
      const params = {
        id: 1
      }
      try {
        const response = await getSettings(params)
        if (response.status === 200) {
          setmaxFileSizeForTeacher(response.data.teacherUploadSize)
        }
        else if (response.status === 204) {
          console.log("No content found")
        }
      }
      catch (error) {
        console.log(error.message)
      }
    }
    fetchSettings()
  }, [])

  const handleSectionTypeChange = (e) => {
    setSectionType(e.target.value);
    setSectionHeading('');
    setSectionDescription('');
    setStartDate('');
    setEndDate('');
  };

  const handleFileChange = (e) => {
    const uploadedFile = e.target.files[0];
    const fileSizeInMB = uploadedFile.size / (1024 * 1024);
    if (maxFileSizeForTeacher && (fileSizeInMB > maxFileSizeForTeacher)) {
      toast.error('File size exceeds the limit');
      setFile(null);
      setFileStatus(false);
      return false;
    }
    else {
      setFileStatus(true);
      setFile(uploadedFile)
      setError('');
      return true;
    }
  };

  const handleSaveChanges = async (e) => {
    e.preventDefault();

    try {
      let videoUrl = null;

      if (file) {
        setProgressVisibility(true);
        videoUrl = await uploadFile(file);
      }

      if (file && !videoUrl) {
        toast.error("File Upload Failed!!");
        return;
      }

      const response = await createCourseSection({
        courseId: courseId,
        contentType: sectionType,
        title: sectionHeading,
        description: sectionDescription,
        contentUrl: videoUrl,
        urlType: null,
        startDate: sectionType === 'assignment' ? startDate : null,
        endDate: sectionType === 'assignment' ? endDate : null,
        visibility: visibility,
      });

      if (response.status === 201) {
        toast.success('Course section created successfully!');
        setProgressVisibility(false);
        setSectionHeading('');
        setSectionDescription('');
        setStartDate('');
        setEndDate('');
        setFileStatus(true);
        setFile(null);
        setUploadProgress(0);
      } else {
        toast.error('Course section creation failed!');
      }
    } catch (error) {
      toast.error('Course section creation failed!');
      console.error(error);
    }
  };

  const uploadFile = (file) => {
    return new Promise((resolve, reject) => {
      const storageRef = ref(storage, `uploads/${file.name}`);
      const uploadTask = uploadBytesResumable(storageRef, file);

      uploadTask.on(
        'state_changed',
        (snapshot) => {
          const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
          setUploadProgress(progress);
        },
        (error) => {
          setError(error.message);
          console.error('Upload error:', error);
          reject(error);
        },
        () => {
          getDownloadURL(uploadTask.snapshot.ref).then((downloadURL) => {
            resolve(downloadURL);
          }).catch((error) => {
            setError(error.message);
            reject(error);
          });
        }
      );
    });
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <TeacherDashboardLayout>
      <div className="p-6 bg-white rounded-lg shadow-md">
        <h1 className="text-2xl font-semibold mb-4">Add new course section</h1>
        <div className="mb-4">
          <label htmlFor="sectionType" className="block text-gray-700">Section Type:</label>
          <select
            id="sectionType"
            value={sectionType}
            onChange={handleSectionTypeChange}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          >
            <option value="">Select Section Type</option>
            <option value="lesson">Lesson</option>
            <option value="assignment">Assignment</option>
          </select>
        </div>
        {sectionType && (
          <div>
            <div className="mb-4">
              <label htmlFor="sectionHeading" className="block text-gray-700">Section Heading:</label>
              <input
                id="sectionHeading"
                type="text"
                required
                value={sectionHeading}
                onChange={(e) => setSectionHeading(e.target.value)}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              />
            </div>
            <div className="mb-4">
              <label htmlFor="sectionDescription" className="block text-gray-700">Section Description:</label>
              <textarea
                id="sectionDescription"
                required
                value={sectionDescription}
                onChange={(e) => setSectionDescription(e.target.value)}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              />
            </div>
            {sectionType === 'lesson' && (
              <div className="mb-4">
                <label htmlFor="file" className="block text-gray-700">Upload Video:</label>
                <input
                  id="file"
                  type="file"
                  onChange={handleFileChange}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                />
                <p className='text-red-500'>Max File Size : {maxFileSizeForTeacher}MB</p>
                {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
                {progressVisibility && (
                  <div className="relative pt-1">
                    <div className="flex mb-2 items-center justify-between">
                      <div>
                        <span className="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-blue-600 bg-blue-200">
                          Upload Progress
                        </span>
                      </div>
                      <div className="text-right">
                        <span className="text-xs font-semibold inline-block text-blue-600">
                          {uploadProgress}%
                        </span>
                      </div>
                    </div>
                    <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-blue-200">
                      <div style={{ width: `${uploadProgress}%` }} className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-blue-500"></div>
                    </div>
                  </div>
                )}
              </div>
            )}
            {sectionType === 'assignment' && (
              <div>
                <div className="mb-4">
                  <label htmlFor="startDate" className="block text-gray-700">Start Date:</label>
                  <input
                    id="startDate"
                    type="date"
                    required
                    value={startDate}
                    min={today}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                  />
                </div>
                <div className="mb-4">
                  <label htmlFor="endDate" className="block text-gray-700">End Date:</label>
                  <input
                    id="endDate"
                    type="date"
                    required
                    value={endDate}
                    min={startDate || today}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                  />
                </div>
              </div>
            )}
            <div className="mb-4">
              <button
                onClick={() => setVisibility(!visibility)}
                className={`mt-4 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 ${visibility
                  ? 'bg-green-500 text-white hover:bg-green-600 focus:ring-green-500'
                  : 'bg-red-500 text-white hover:bg-red-600 focus:ring-red-500'
                  }`}
              >
                {visibility ? 'Visible' : 'Hidden'}
              </button>
            </div>
          </div>
        )}
        {sectionHeading && sectionDescription && (
          <button
            onClick={handleSaveChanges}
            className="mt-4 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 bg-blue-500 text-white hover:bg-blue-600 focus:ring-blue-500"
          >
            Save Changes
          </button>
        )}

      </div>
      <ToastContainer />
    </TeacherDashboardLayout>
  );
}

export default TeacherCourseSectionAddPage;

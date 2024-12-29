import React, { useState, useEffect } from 'react';
import Cookies from 'js-cookie';
import AdminDashboardLayout from '../../layouts/AdminDashboardLayout';
import { updateSettings, getSettings, createSettings } from '../../services/api/Settings';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function AdminDashboardPage() {
  const [studentUploadSize, setStudentUploadSize] = useState('');
  const [teacherUploadSize, setTeacherUploadSize] = useState('');
  const [isSettingsAvailable, setIsSettingsAvailable] = useState(false);
  const [fetch,setFetch] = useState(false);
  const params = { id: 1 };
  const fetchSettings = async () => {
    try {
      const response = await getSettings(params);

      if (response.status === 200 && response.data) {
        setStudentUploadSize(response.data.studentUploadSize);
        setTeacherUploadSize(response.data.teacherUploadSize);
        setIsSettingsAvailable(true);
        
      } else {
        setIsSettingsAvailable(false);
      }
    } catch (error) {
      if(error.response.status === 404){
        toast.warning('No Existing settings found, Please upload the settings');
      }
      setIsSettingsAvailable(false);
    } finally {
      setFetch(true)
    }
  };

  useEffect(()=>{
    fetchSettings();
  
  },[])

  const handleSubmit = async (e) => {
    e.preventDefault();
      try {
        const requestData = {
          id: 1,
          teacherUploadSize: teacherUploadSize,
          studentUploadSize: studentUploadSize,
        };
  
        const response = isSettingsAvailable
          ? await updateSettings(requestData)
          : await createSettings(requestData);
  
        if (response.status === 200 || response.status === 201) {
          toast.success('Settings updated successfully!!');
        } else {
          toast.error('Failed to update settings. Unexpected response status.');
        }
      } catch (error) {
        console.error('Error updating settings:', error);
        toast.error('Failed to update settings. Please try again.');
      }
    };
  
    return (
      <div>
        <AdminDashboardLayout>

            <>
              <h1 className="text-3xl font-bold mb-2">Settings</h1>
              <hr />
              <button
                    onClick={fetchSettings}
                    type="submit"
                    className="bg-blue-500 text-white px-2 py-2 rounded font-medium hover:bg-blue-700 transition duration-200 each-in-out"
                  >
                    Click to See Previous Settings
                  </button>
              {fetch && isSettingsAvailable && <p className="text-green-500">Existing Settings Found!!</p>}
              {fetch && !isSettingsAvailable && <p className="text-red-500">No Settings Found!!</p>}
              <h2 className="mt-6 text-2xl font-bold mb-2">Update File Upload Settings</h2>
              <form onSubmit={handleSubmit}>
                <div>
                  <label htmlFor="assignmetFileSize" className="block text-sm font-medium leading-6 text-gray-900">
                    Maximum file size for student:
                  </label>
                  <div className="relative mt-2 rounded-md shadow-sm">
                    <input
                      required
                      type="number"
                      name="assignmetFileSize"
                      value={studentUploadSize}
                      id="assignmetFileSize"
                      className="block w-2/5 rounded-md border-0 py-1.5 pl-8 pr-4 text-gray-900 ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                      onChange={(e) => setStudentUploadSize(e.target.value)}
                    />
                    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-2">
                      <span className="text-gray-500 sm:text-sm">MB</span>
                    </div>
                  </div>
                </div>
                <div className="mt-4">
                  <label htmlFor="videoLessonFileSize" className="block text-sm font-medium leading-6 text-gray-900">
                    Maximum file size of a Video Lesson:
                  </label>
                  <div className="relative mt-2 rounded-md shadow-sm">
                    <input
                      required
                      type="number"
                      name="videoLessonFileSize"
                      value={teacherUploadSize}
                      id="videoLessonFileSize"
                      className="block w-2/5 rounded-md border-0 py-1.5 pl-8 pr-4 text-gray-900 ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                      onChange={(e) => setTeacherUploadSize(e.target.value)}
                    />
                    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-2">
                      <span className="text-gray-500 sm:text-sm">MB</span>
                    </div>
                  </div>
                </div>
                <div className="mt-4">
                  <button
                    type="submit"
                    className="bg-green-500 text-white px-6 py-2 rounded font-medium hover:bg-green-600 transition duration-200 each-in-out"
                  >
                    Update Settings
                  </button>
                </div>
              </form>
            </>
    
        </AdminDashboardLayout>
        <ToastContainer />
      </div>
    );
  }
  
  export default AdminDashboardPage;
  

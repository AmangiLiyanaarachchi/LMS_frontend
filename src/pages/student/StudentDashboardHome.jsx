import React,{useState,useEffect} from 'react'
import StudentDashboardLayout from '../../layouts/StudentDashboardLayout'
import StudentEnrolledCourses from '../../components/studentcomponents/StudentEnrolledCourses'

import { getAssignedCourses } from '../../services/api/CourseAssigns'
import {getCourses} from '../../services/api/CourseService'
import StudentAllCourses from '../../components/common/StudentAllCourses'
import Cookies from 'js-cookie';
function StudentDashboardHome() {
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [allCourses, setAllCourses] = useState([])
  const [loading, setLoading] = useState(true);
  const access_token = Cookies.get('access_token');
  useEffect(() => {
    const fetchAssignedCourses = async () => {
      try {
        const response = await getAssignedCourses();
        if (response) {
          setEnrolledCourses(response.data.learningCourses);
        } else {
          console.log('Failed to fetch enrolled courses.');
        }
      } catch (error) {
        console.log('An error occurred while fetching the enrolled courses.');
      }
    };

    const fetchAllCourses = async () => {
      try{
        const coursesResponse = await getCourses();
        setAllCourses(coursesResponse.data);
        // console.log(JSON.stringify(allcourses))
      }
      catch(error){
        console.log(error)
      }
    };

    const fetchData = async () => {
      await Promise.all([fetchAssignedCourses(), fetchAllCourses()]);
      setLoading(false);
    };

    fetchData();
  }, [access_token]);
  
  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <StudentDashboardLayout>
       <div><StudentEnrolledCourses enrolledCourses = {enrolledCourses}/></div>
       <div><StudentAllCourses allCourses={allCourses}/></div>
       
    </StudentDashboardLayout>
   
  )
}

export default StudentDashboardHome
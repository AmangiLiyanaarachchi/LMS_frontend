import React, { useState, useEffect } from 'react';
import {getAssignedCourses} from '../../services/api/CourseAssigns'
import { useNavigate } from 'react-router-dom';

function TeacherCourses() {
  
  const [courses, setCourses] = useState([]);
  const navigate = useNavigate();
  useEffect(() => {
    async function fetchCourses() {
      try {
        const response = await getAssignedCourses();
        setCourses(response.data.teachingCourses);
        console.log(response.data.teachingCourses)
      } catch (error) {
        console.error('Error fetching courses:', error);
      }
    }

    fetchCourses();
  }, []);

  const handleViewCourse = (course) => {
    // console.log(courseId)
    console.log(course)
    navigate(`/teacher/course/${course.id}`,{ state: { data: course } });
  };

  return (
    <div className='flex flex-row flex-wrap justify-start'>
      {courses.length === 0 && (
        <p className='text-red-500'>No assigned courses</p>
      )}
      {courses.map((course) => (
        <div
          key={course.id}
          onClick={() => handleViewCourse(course)}
          className="bg-white p-6 m-6 shadow transition duration-300 group transform hover:-translate-y-2 hover:shadow-2xl rounded-2xl cursor-pointer border"
        >
          <div className="relative mb-4 rounded-2xl">
            <img
              className="max-h-80 rounded-2xl w-full object-cover transition-transform duration-300 transform group-hover:scale-105"
              src={course.imgURL}
              alt={course.title}
            />
            <button
              className="flex justify-center items-center bg-blue-700 bg-opacity-80 z-10 absolute top-0 left-0 w-full h-full text-white rounded-2xl opacity-0 transition-all duration-300 transform group-hover:scale-105 text-xl group-hover:opacity-100"
            >
              View Course
              <svg
                className="ml-2 w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M13 5l7 7-7 7M5 5l7 7-7 7"
                ></path>
              </svg>
            </button>
          </div>
          <h3 className="font-medium text-xl leading-8">
           
              {course.title}
            
          </h3>
          <div>
            <p className="text-gray-600">{course.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default TeacherCourses;

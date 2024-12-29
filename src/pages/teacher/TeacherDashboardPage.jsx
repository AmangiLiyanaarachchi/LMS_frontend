import React from 'react'
import TeacherDashboardLayout from '../../layouts/TeacherDashboardLayout'
import TeacherCourses from '../../components/teachercomponents/TeacherCourses'

function TeacherDashboardPage() {

  return (
    <TeacherDashboardLayout>
       <div><TeacherCourses/></div>
       
    </TeacherDashboardLayout>
   
  )
}

export default TeacherDashboardPage
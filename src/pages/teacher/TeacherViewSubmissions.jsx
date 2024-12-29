import React, { useEffect, useState } from 'react'
import TeacherDashboardLayout from '../../layouts/TeacherDashboardLayout'
import { getAssignmentSubmissionForTeacher } from '../../services/api/Submissions'
import { useLocation } from 'react-router-dom'
function TeacherViewSubmission() {
    const [submissions, setSubmissions] = useState([])
    const [loading, setLoading] = useState(true)
    const location = useLocation()
    const courseId = location.state?.id || null
    const assignmentDetails = location.state?.section || {}

    useEffect(() => {
        const fetchSubmissions = async () => {
            try {
                const response = await getAssignmentSubmissionForTeacher({
                    courseId: courseId,
                    assignmentId: assignmentDetails.id
                })
                if (response.status === 200) {
                    setSubmissions(response.data.data)
                }
                else {
                    console.log('No submissions found')
                }
            } catch (error) {
                console.error('Error fetching submissions:', error)
            }
            setLoading(false)
        }
        fetchSubmissions()
    }, [courseId,assignmentDetails])
    return (
        <TeacherDashboardLayout>
            <div className="container">
                <div className="row">
                    <div className="col-md-12">
                        <h2>Submissions</h2>
                        {loading ? (
                            <p>Loading...</p>
                        ) : (
                            <section class="container mx-auto p-6 ">
                                <div class="w-full mb-8 overflow-hidden rounded-lg shadow-lg">
                                    <div class="w-full overflow-x-auto">
                                        <table class="w-full">
                                            <thead>
                                                <tr class="text-md font-semibold tracking-wide text-left text-gray-900 bg-gray-100 uppercase border-b border-gray-600">
                                                    <th class="px-4 py-3">Student</th>
                                                    <th class="px-4 py-3">Timestamp</th>
                                                    <th class="px-4 py-3">submission</th>
                                                </tr>
                                            </thead>
                                            <tbody class="bg-white">
                                                {submissions.map((submission, key) => (
                                                    <tr
                                                        key={key}
                                                        class="text-gray-700">
                                                        <td class="px-4 py-3 border">
                                                            <div class="flex items-center text-sm">

                                                                <div>
                                                                    <p class="font-semibold text-black">{submission.user.username}</p>
                                                                </div>
                                                            </div>
                                                        </td>
                                                        <td class="px-4 py-3 text-ms font-semibold border">{submission?.subTime}</td>
                                                        <td class="px-4 py-3 text-xs border">
                                                            <a
                                                            href={submission.subURL} 
                                                            class="px-2 py-1 font-semibold leading-tight text-green-700 bg-green-100 rounded-sm"
                                                            target='_blank'> Download </a>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </section>

                        )}
                    </div>
                </div>
            </div>
        </TeacherDashboardLayout>
    )
}
export default TeacherViewSubmission


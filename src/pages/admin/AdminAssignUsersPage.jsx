import React, { useEffect, useState } from 'react';
import { getUnAssignedStudents, getUnAssignedTeachers, assignStudentToCourse, assignTeacherToCourse } from '../../services/api/CourseAssigns';
import { useLocation } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function AdminAssignUsers() {
    const location = useLocation();
    const [unAssignedStudents, setUnAssignedStudents] = useState([]);
    const [assignedStudents, setAssignedStudents] = useState([]);
    const [unAssignedTeachers, setUnAssignedTeachers] = useState([]);
    const [assignedTeachers, setAssignedTeachers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [showConfirmation, setShowConfirmation] = useState(false);
    const [selectedUser, setSelectedUser] = useState(null);
    const [selectedUserType, setSelectedUserType] = useState(null);

    const { data } = location?.state || {};

    useEffect(() => {
        if (data?.id) {
            const fetchStudentsAndTeachers = async () => {
                try {
                    const [studentsResponse, teachersResponse] = await Promise.all([
                        getUnAssignedStudents({ courseId: data.id }),
                        getUnAssignedTeachers({ courseId: data.id })
                    ]);

                    setUnAssignedStudents(Array.isArray(studentsResponse.data.unassignedStudents) ? studentsResponse.data.unassignedStudents : []);
                    setAssignedStudents(Array.isArray(studentsResponse.data.assignedStudents) ? studentsResponse.data.assignedStudents : []);
                    setUnAssignedTeachers(Array.isArray(teachersResponse.data.unassignedInstructors) ? teachersResponse.data.unassignedInstructors : []);
                    setAssignedTeachers(Array.isArray(teachersResponse.data.assignedInstructors) ? teachersResponse.data.assignedInstructors : []);
                    setLoading(false);
                } catch (err) {
                    setError(err);
                    setLoading(false);
                }
            };

            fetchStudentsAndTeachers();
        } else {
            setLoading(false);
            setError(new Error('Invalid course data.'));
        }
    }, [data?.id]);

    const handleAssign = (userType, user) => {
        setSelectedUser(user);
        setSelectedUserType(userType);
        setShowConfirmation(true);
    };

    const confirmAssign = async () => {
        if (selectedUserType === 'student') {
            await handleAssignStudent(data.id, selectedUser.id);
        } else if (selectedUserType === 'teacher') {
            await handleAssignTeacher(data.id, selectedUser.id);
        }
        setShowConfirmation(false);
        setSelectedUser(null);
        setSelectedUserType(null);
    };

    const handleAssignStudent = async (courseId, userId) => {
        try {
            const response = await assignStudentToCourse({ courseId, studentId: [userId] });
            if (response.status === 201) {
                toast.success('Student assigned to the course');
                setUnAssignedStudents(unAssignedStudents.filter(student => student.id !== userId));
                setAssignedStudents([...assignedStudents, unAssignedStudents.find(student => student.id === userId)]);
            }
        } catch (error) {
            toast.error('Student assignment failed, Please try again !!!');
        }
    };

    const handleAssignTeacher = async (courseId, userId) => {
        try {
            const response = await assignTeacherToCourse({ courseId, teacherId: userId });
            if (response.status === 200) {
                toast.success('Teacher assigned to the course');
                setUnAssignedTeachers(unAssignedTeachers.filter(teacher => teacher.id !== userId));
                setAssignedTeachers([...assignedTeachers, unAssignedTeachers.find(teacher => teacher.id === userId)]);
            }
        } catch (error) {
            toast.error('Teacher assignment failed, Please try again !!!');
        }
    };

    if (loading) {
        return <p>Loading...</p>;
    }

    if (error) {
        return <p>Error loading data: {error.message}</p>;
    }

    return (
        <div className="p-6 bg-white rounded-lg shadow-md">
            <h2 className="text-2xl font-semibold text-gray-800">Assign Users to Course</h2>
            <hr />
            <div className="mt-6 flex">
                <div className="w-1/2 pr-4">
                    <h3 className="text-xl font-medium text-gray-700">Unassigned Students</h3>
                    <div className="space-y-4 mt-4">
                        {unAssignedStudents.length > 0 ? (
                            unAssignedStudents.map(student => (
                                <div key={student.id} className="flex justify-between items-center bg-gray-100 p-3 rounded-lg">
                                    <span className="text-gray-700">{student.username}</span>
                                    <button
                                        onClick={() => handleAssign('student', student)}
                                        className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
                                    >
                                        Assign
                                    </button>
                                </div>
                            ))
                        ) : (
                            <p>No unassigned students found.</p>
                        )}
                    </div>

                    <h3 className="text-xl font-medium text-gray-700 mt-8">Assigned Students</h3>
                    <div className="space-y-4 mt-4">
                        {assignedStudents.length > 0 ? (
                            assignedStudents.map(student => (
                                <div key={student.id} className="flex justify-between items-center bg-gray-100 p-3 rounded-lg">
                                    <span className="text-gray-700">{student.username}</span>
                                </div>
                            ))
                        ) : (
                            <p>No assigned students found.</p>
                        )}
                    </div>
                </div>

                <div className="w-1/2 pl-4">
                    <h3 className="text-xl font-medium text-gray-700">Unassigned Teachers</h3>
                    <div className="space-y-4 mt-4">
                        {unAssignedTeachers.length > 0 ? (
                            unAssignedTeachers.map(teacher => (
                                <div key={teacher.id} className="flex justify-between items-center bg-gray-100 p-3 rounded-lg">
                                    <span className="text-gray-700">{teacher.username}</span>
                                    <button
                                        onClick={() => handleAssign('teacher', teacher)}
                                        className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
                                    >
                                        Assign
                                    </button>
                                </div>
                            ))
                        ) : (
                            <p>No unassigned teachers found.</p>
                        )}
                    </div>

                    <h3 className="text-xl font-medium text-gray-700 mt-8">Assigned Teachers</h3>
                    <div className="space-y-4 mt-4">
                        {assignedTeachers.length > 0 ? (
                            assignedTeachers.map(teacher => (
                                <div key={teacher.id} className="flex justify-between items-center bg-gray-100 p-3 rounded-lg">
                                    <span className="text-gray-700">{teacher.username}</span>
                                </div>
                            ))
                        ) : (
                            <p>No assigned teachers found.</p>
                        )}
                    </div>
                </div>
            </div>

            {/* Confirmation Modal */}
            {showConfirmation && (
                <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
                    <div className="bg-white p-6 rounded-lg shadow-lg">
                        <h3 className="text-xl font-medium text-gray-800">Confirm Assignment</h3>
                        <p className="mt-4">Are you sure you want to assign this {selectedUserType}?</p>
                        <div className="mt-6 flex justify-end space-x-4">
                            <button
                                onClick={() => setShowConfirmation(false)}
                                className="bg-gray-500 text-white px-3 py-1 rounded hover:bg-gray-600"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={confirmAssign}
                                className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
                            >
                                Confirm
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <ToastContainer />
        </div>
    );
}

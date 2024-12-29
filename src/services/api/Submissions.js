import axios from "axios";
import Cookies from "js-cookie";
const apiEndPoint =process.env.REACT_APP_API_URL + "submissions/"
const headers = {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer ' + Cookies.get('access_token')
};

export const submitAssignment = async (data) => {
    console.log(JSON.stringify(data))
    return await axios.post(apiEndPoint + data.courseId, data, {headers})
}

export const getOneSubmission = async(params) =>{
    return await axios.get(apiEndPoint + "course/" +params.courseId + "/user/" + params.userId + "/assignment/" + params.assignmentId,{headers})
}

export const getAssignmentSubmissionForTeacher= async(params)=>{
    return await axios.get(apiEndPoint + "course/" + params.courseId + "/assignment/" + params.assignmentId,{headers})
}


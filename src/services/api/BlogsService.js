import axios from "axios";
import Cookies from "js-cookie";
const apiEndPoint =process.env.REACT_APP_API_URL + "blogs/"

const headers = {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer ' + Cookies.get('access_token')
};

export const createBlog = async (data) => {
    return await axios.post(apiEndPoint,data,{headers})
    
}

export const getAllBlogs = async () => {
    return await axios.get(apiEndPoint + "approved/",{headers});
}

export const getPendingBlogs = async()=>{
    // alert(JSON.stringify(headers))
    return await axios.get(apiEndPoint+"pending",{headers});
}

export const getBlogsForUser = async (userId)=>{
    return await axios.get(apiEndPoint + "user/" + userId,{headers});

}

export const updateBlog = async (data) => {
    return await axios.put(apiEndPoint +"update/"+ data.id,data,{headers})
}

export const deleteBlog= async (blogId) => {
    return await axios.delete(apiEndPoint + "delete/" + blogId,{headers})
    
}



export const reviewBlog = async(data)=>{
    return await axios.post(apiEndPoint + "/review/" + data.id,data,{headers})
}
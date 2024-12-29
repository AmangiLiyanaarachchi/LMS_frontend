import axios from "axios";
import Cookies from "js-cookie";
const apiEndPoint =process.env.REACT_APP_API_URL + "comments/"

const headers = {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer ' + Cookies.get('access_token')
};


export const getComments = async(blogid)=>{
    return axios.get(apiEndPoint + "blog/" + blogid ,{headers})
}


// router.get("/blog/:blogId", authenticate, getCommentsByBlogId);
// router.post("/", authenticate, addComment);
// router.put("/:id", authenticate, updateComment);
// router.delete("/blog/:blogId/comment/:commentId", authenticate, commentManager, deleteComment);

export const createComment = async(data)=>{
    console.log(data)
    return await axios.post(apiEndPoint, data,{headers})
    
}
export const deleteComment = async(data)=>{
    return await axios.delete(apiEndPoint + "blog/" + data.blogId + "/comment/" + data.commentId,{headers})
}
export const updateComment = async(data)=>{
    return await axios.put(apiEndPoint + data.id, data,{headers})
    
}
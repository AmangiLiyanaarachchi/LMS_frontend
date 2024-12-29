import axios from "axios";
import Cookies from "js-cookie";
const apiEndPoint =process.env.REACT_APP_API_URL + "settings/"

const headers = {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer ' + Cookies.get('access_token')
};
export const updateSettings = async (data) => {
    return await axios.put(apiEndPoint + data.id ,data,{headers})
    
}

export const createSettings = async (data) => {
    return await axios.post(apiEndPoint,data,{headers})
    
}

export const getSettings = async (params) => {
    
    return await axios.get(apiEndPoint + params.id,{headers})
    
}
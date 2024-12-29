import axios from "axios";
import Cookies from "js-cookie";
const apiEndPoint =process.env.REACT_APP_API_URL + "backups/"
const headers = {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer ' + Cookies.get('access_token')
};

export const getAllBackups = async (data) => {
    return await axios.get(apiEndPoint,{headers})
}



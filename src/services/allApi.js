import apiService from "../API/apiService";

// register api : called by Auth component when register button clicked

export const registerApi = async(userData)=>{
    return await apiService("POST","/register",userData)
}

// Login api : called by Auth component when Login button clicked

export const loginApi = async(userData)=>{
    return await apiService("POST","/login",userData)
}

// Login api : called by Auth component when Login button clicked

export const googleLoginApi = async(userData)=>{
    return await apiService("POST","/google-login",userData)
}

// userEdit API : called by Edit component when Update button clicked

export const userUpdateApi = async(userId,userData)=>{
    return await apiService("PUT",`/user/${userId}`,userData)
}

import api from "../config/apiConfig.js";

export function signupUser(user){
    return api.post("/user/signup", user);
}

export function loginUser(data){
    return api.post("/user/login", data);
}




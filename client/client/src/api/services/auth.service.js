import api from "../axios";

export const login = (data) => {
  return api.post("/auth/login", data);
};



export const register = (payload) => {
    return api.post("/auth/register" , payload) ; 
}
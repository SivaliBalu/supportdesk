import api from "../axios";

export const getProjects = async () => {
    return api.get('/projects') ;  
}

export const createProject = async (data) => {
   return api.post("/projects/create", data);  
}  


export const updateProject = async (id , data) => {
   return api.put(`/projects/update/${id}`, data);  
}  

export const deleteProject = async (id) => {
   return api.delete(`/projects/delete/${id}`);  
} 
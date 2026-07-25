import api from "../axios";

export const getAdminDashBoardData = async () => {
    return api.get('/dashboard/admin') ;  
} 


export const getUserDashBoardData = async () => {
    return api.get('/dashboard/user') ;  
}
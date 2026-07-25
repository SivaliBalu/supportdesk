import api from "../axios";




export const getUserListData = async (params) => {
  return api.get('/users/list', { params });
};
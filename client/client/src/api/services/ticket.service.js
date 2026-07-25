import api from "../axios";

export const getMyTickets = async () => {
    return api.get('/tickets') ;  
}

export const createTicket = async (data) => {
   return api.post("/tickets/create", data);  
}  


export const updateTicket= async (id , data) => {
   return api.put(`/tickets/update/${id}`, data);  
}  

export const deleteTicket = async (id) => {
   return api.delete(`/tickets/delete/${id}`);  
} 



export const getTicketById = (id) => {

   return api.get(`/tickets/view/${id}`);
}



export const replyTickets = (id) =>{

   return api.get(`/tickets/reply/${id}`);
} 
export const replyTicket = (id, data) =>{
   console.log('data: ', data);
   console.log('id: ', id);

   return api.post(`/tickets/reply/${id}`, data);
} 


export const updateTicketStatus = (id, status) => {
  return api.patch(`/tickets/update-status/${id}`, {
    status,
  });
};
import { toast } from "react-toastify"; 


export const showSucess = (message) => {
    toast.success(message)
} ; 


export const showError = (message) => {
    toast.error(message)
} 



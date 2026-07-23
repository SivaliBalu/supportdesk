import { useContext } from "react";
import AuthContextProvider, { AuthContext } from "../../context/AuthContext";

export function useAuth () {
    return useContext(AuthContext)
} 



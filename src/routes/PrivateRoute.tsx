import { Navigate } from "react-router-dom";
import { useAuthStore } from "../hooks";
import type { ReactNode } from "react";

interface Props {
    children: ReactNode;
}


export const PrivateRoute = ({children}:Props) => {

    
    const { status } = useAuthStore();

    return (status === 'not-authenticated' || status==='checking')
    ? <Navigate to='/auth/login'/>
    : children
}

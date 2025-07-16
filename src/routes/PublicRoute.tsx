import { Navigate, Outlet } from "react-router-dom";
import { useAuthStore } from "../hooks";

export const PublicRoute = () => {
    const { status } = useAuthStore();

    return (status === 'authenticated')
        ? <Navigate to="/dashboard/board" />
        : <Outlet />;
};

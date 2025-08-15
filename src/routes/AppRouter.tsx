import { Route, Routes } from "react-router-dom"
import { CreateUserPage, LoginPage, RegisterPage } from "../auth/"
import { DashboardPage } from "../dashboard"
import { PublicRoute } from "./PublicRoute"
import { PrivateRoute } from "./PrivateRoute"
import { useEffect } from "react"
import { useAuthStore } from "../hooks"



export const AppRouter = () => {

    const { checkAuthToken } = useAuthStore()

    useEffect(() => {
        checkAuthToken();
    }, []);

    return (
        

        <Routes>

            <Route path="/auth/*" element={<PublicRoute />}>
                <Route path="login" element={<LoginPage />} />
                <Route path="register" element={<RegisterPage />} />
                <Route path="register/create-user" element={<CreateUserPage />} />
            </Route>



            {/* <Route path="login" element={<LoginPage />}/> */}

            <Route path="/dashboard/board" element={
                <PrivateRoute>
                    <DashboardPage  />
                </PrivateRoute>
            } />
            
            <Route path="*" element={
                <PrivateRoute>
                    <LoginPage  />
                </PrivateRoute>
            } />






{/* 
            <Route path="*" element={<LoginPage/>}/>

            <Route path="/auth/register" element={<RegisterPage/>}/>
            
            <Route path="/auth/register/createuser" element={<CreateUserPage/>}/>
            
            <Route path="/dashboard/board" element={
                <DashboardPage/>
            }/> */}

        </Routes>
    )
}

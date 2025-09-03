import { clearErrorMessage, onChecking, onLogin, onCheckingLoadingTrue, onLogout, useAppDispatch, useAppSelector, onCheckingLoadingFalse, onClearProjects, onClearTasks } from "../store";
import { tasksApi } from "../api";
import type { User } from '../interfaces/interfaces';
import { useNavigate } from "react-router-dom";
import Swal from 'sweetalert2';
import { setMessage } from "../helpers";

interface RegisterPayload {
    name: string;
    username: string;
    email: string;
    password: string;
}


export const useAuthStore = () => {

    const { 
        status,
        user,
        errorMessage,
        isLoading,
        type, 
    } = useAppSelector((state) => state.auth );
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    
    const startOnCheckingLoadingTrue = () =>{
        dispatch(onCheckingLoadingTrue())
    }

    const startOnCheckingLoadingFalse = () =>{
        dispatch(onCheckingLoadingFalse())
    }

    
    const startLoginWithEmailAndPassword = async({ email, password }: { email: string, password: string }) => {
        
        dispatch( onChecking() );
        try {
            const  {data}  = await tasksApi.post('/auth', {
                "email":email,
                "password":password,
            });

            if(!data.ok){
                (onLogout('Credenciales Incorrectas'))
                setTimeout(() => {
                dispatch(clearErrorMessage());
                }, 10000);
                return;
            }
            
            localStorage.setItem('token', data.token);
            localStorage.setItem('token-init-date', new Date().getTime().toString());
            dispatch( onLogin({ 
                name: data.name, 
                id: data.uid, 
                username: data.username, 
                role: data.role, 
                isGoogleAuthenticated: data.isGoogleAuthenticated 
            }) );

        } catch (error) {
            dispatch( onLogout((error as any)?.response?.data?.msg || 'Ha ocurrido un error.'));
            setTimeout(() => {
                dispatch( clearErrorMessage() );
            }, 10000);       
        }
        
    }

    const startVerificationUserNameValid = async (username: string): Promise<boolean> => {
        try {
            const { data } = await tasksApi.post('/auth/is-valid-username', { username });
            return !data.ok; // si ok === true → username disponible → false
        } catch (error: any) {
            const status = error?.response?.status;

            if (status === 409) {
                // username ya existe
                return true;
            }

            setMessage('Error al verificar el username', 5000, dispatch);
            console.error("Error inesperado:", error);
            return true; // por seguridad, asumimos que no es válido
        }
    };


    const startCreateUserForGoogleSignIn = async(user:User) => {
        try {
            const { data } = await tasksApi.post('/auth/google/create-username', user);

            if(data.ok){
                dispatch(onLogin({
                    id: data.uid,
                    name: data.name,
                    email: data.email,
                    username: data.username,
                    role: data.role,
                    isGoogleAuthenticated: true,
                }));
            }else{
                setMessage(data.msg || 'El usuario ya existe', 10000, dispatch);
            }

        } catch (error) {
            console.log(error);
            dispatch(onLogout('Error al crear usuario, el usuario ya existe'));
            setTimeout(() => {
                dispatch(clearErrorMessage());
            }, 10000);
            return;            
        }
        
    }
    
    const startLoginWithGoogleSignIn = async( token:{ code: string; scope: string }) => {
        const codeToken = token.code; 
        dispatch( onChecking() );
        
        if (codeToken) {
            
            try {
                const { data } = await tasksApi.post('/auth/google', { code: codeToken });

                const {ok, email, name } = data;
                
                if (ok) {
                    const user = {
                        id: data.uid,
                        name,
                        email,
                        username: data.username,
                        role: data.role,
                        isGoogleAuthenticated: true,
                    }
                    dispatch(onLogin(user));
                    localStorage.setItem('token', data.token);
                    localStorage.setItem('token-init-date', new Date().getTime().toString());
                }  
                if(!ok){
                    navigate('/auth/register/create-user', {state: { email, name }});
                }
                
            } catch (error) {
                dispatch(onLogout('Error al autenticar'));
                
            } 
        } else {
            console.error("No se recibió token válido.");
        }        
    }

    const startRegister = async (
    { name, username, email, password }: RegisterPayload ) => {

        dispatch(onChecking());

        try {
            const res = await tasksApi.post('/auth/new', {
            name,
            username,
            email,
            password,
            });
            
            const { data } = res;
            
            if (!data.ok) {
                console.log(data.ok);
                setMessage(data.msg || 'Error al crear el usuario', 10000, dispatch);
                return;
            }

            dispatch(
                onLogin({
                    id: data.uid,
                    name: data.name,
                    username: data.username,
                    email: data.email,
                    role: data.role,
                    isGoogleAuthenticated: data.isGoogleAuthenticated,
                })
            );

            localStorage.setItem('token', data.token);
            localStorage.setItem('token-init-date', new Date().getTime().toString());
            Swal.fire('Usuario creado', 'El usuario ha sido creado correctamente', 'success');
            setTimeout(() => {
                dispatch(clearErrorMessage());
            }, 10000);
        } catch (error: any) {
            if(!error.response.data.ok){
                const message = error.response.data.msg || 'Error al registrar el usuario';
                setMessage(message, 10000, dispatch);
                return;
            }
        }
    };


    const checkAuthToken = async() => {
        // const token = localStorage.getItem('token');
        // if (!token) return dispatch( onLogout() );

        try {
            const { data } = await tasksApi.get('/auth/renew');

            if (!data.ok) {
                dispatch(onClearProjects());
                dispatch(onClearTasks());
                return dispatch( onLogout('Su sesión ha expirado') );
            }
            localStorage.setItem('token', data.token);
            localStorage.setItem('token-init-date', new Date().getTime().toString() );

            dispatch( onLogin({ 
                id: data.uid,
                name: data.name,
                username: data.username,
                email: data.email,
                role: data.role,
                isGoogleAuthenticated: data.isGoogleAuthenticated,
            }));
            
        } catch (error) {
            localStorage.setItem('token', '');
            dispatch(onClearProjects());
            dispatch(onClearTasks());
            dispatch( onLogout('') );
        }
    }

    const startLogout = () => {
        localStorage.clear();
        dispatch(onClearProjects());
        dispatch(onClearTasks());
        dispatch(onLogout(''));

    }

    const startSearchUserUsername = async(value:string) => {
        try {
            const { data } = await tasksApi.get(`/auth/search-users?searchTerm=${value}`);
            const users: User[] = data.users;
            return users;            
        } catch (error:unknown) {
            if((error as any).response?.status === 500 || (error as any).response?.status === 404){
                setMessage('Error al buscar usuarios', 5000, dispatch);
                return [];
            }
            return [];
        }
    }



    return{
        //* Propiedades
        status,
        user,
        errorMessage,
        isLoading, 
        type,

        //* Métodos
        startLoginWithEmailAndPassword,
        startRegister,
        checkAuthToken,
        startLogout,
        startLoginWithGoogleSignIn,
        startCreateUserForGoogleSignIn,
        startVerificationUserNameValid,
        startOnCheckingLoadingTrue,
        startOnCheckingLoadingFalse,
        startSearchUserUsername,
    }
}

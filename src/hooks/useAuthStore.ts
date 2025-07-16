
import { jwtDecode } from "jwt-decode";
import { clearErrorMessage, onChecking, onLogin, onLogout, useAppDispatch, useAppSelector } from "../store";
import type { CredentialResponse } from "@react-oauth/google";
import { tasksApi } from "../api";
import type { User } from '../interfaces/interfaces';
import { useNavigate } from "react-router-dom";
import Swal from 'sweetalert2'


interface GoogleUserPayload {
    email: string;
    name: string;
    picture: string;
    sub: string;
}



export const useAuthStore = () => {

    const { 
        status,
        user,
        errorMessage, 
    } = useAppSelector((state) => state.auth );
    const dispatch = useAppDispatch();
    const navigate = useNavigate();

    const startLoginWithEmailAndPassword = async({ email, password }: { email: string, password: string }) => {
        
        dispatch( onChecking() );
        try {
            const { data } = await tasksApi.get('/data.json');
            const userMatched = data.find((user:User) =>{
                return (user.email === email) && (user.password === password);
            })
            console.log(userMatched);
            
            if(!userMatched){
                Swal.fire('Error', 'Credenciales Incorrectas', 'error');
                return dispatch(onLogout('Credenciales Incorrectas'));
            }
            dispatch( onLogin(userMatched) );
            setTimeout(() => {
                dispatch( clearErrorMessage() );
            }, 10);   
            
            // localStorage.setItem('token', data.token);
            // localStorage.setItem('token-init-date', new Date().getTime() );
            
        } catch (error) {            
            dispatch( onLogout('Credenciales incorrectas')); 
            setTimeout(() => {
                dispatch( clearErrorMessage() );
            }, 10);       
        }
        
    }

    const startVerificationUserNameValid = async(username:string) => {

        try {
            const {data} = await tasksApi.get('/data.json');
            const matchedUsername =  data.find((user:User) => {
                return user.username === username;
            })
            if(matchedUsername){
                return true;
            }else{
                return false
            }
            
        } catch (error) {
            dispatch(onLogout('Error al crear usuario'));
            console.log(error);
            
        }

    }

    const startCreateUserForGoogleSignIn = (user:User) => {
        console.log(user);
        
    }
    
    const startLoginWithGoogle = (user:User) => {
        dispatch(onLogin(user));
    }

    const startCreateUserWithGoogle = (name: string, email:string) => {

        const user = {
            name,
            email,
            role: 'user',
        }
        
        navigate('/auth/register/createuser',{ state: user});
    }

    const startLoginWithGoogleSignIn = async( credentialResponse:CredentialResponse ) => {
        dispatch( onChecking() );
        if (credentialResponse.credential) {
            const decoded = jwtDecode<GoogleUserPayload>(credentialResponse.credential);
            const { name, email } = decoded;
            console.log(decoded);

            try {
                const  {data}  = await tasksApi.get('/data.json');
                const userMatched = data.find((user:User) => user.email === email);
                if(!userMatched){
                    startCreateUserWithGoogle(name, email);
                }
                    
                if( !userMatched.username){
                    navigate('/auth/register/createuser', {state: userMatched});
                }
                dispatch(onLogin(userMatched));
                
            } catch (error) {
                dispatch(onLogout('Error al autenticar'));
                
            } 
        } else {
            console.error("No se recibió token válido.");
        }

        
        // try {
        //     // const { data } = await calendarApi.post('/auth', { email, password });
        //     dispatch( onLogin({ name:'', uid: '' }) );
            
        //     // localStorage.setItem('token', data.token);
        //     // localStorage.setItem('token-init-date', new Date().getTime() );
        //     // dispatch( onLogin({ name: data.name, uid: data.uid }) );
            
        // } catch (error) {            
        //     dispatch( onLogout('Credenciales incorrectas')); 
        //     setTimeout(() => {
        //         dispatch( clearErrorMessage() );
        //     }, 10);       
        // }
        
    }

    const startRegister = async({ name, username, email, password }: { name: string, username: string, email: string, password: string }) => {
        console.log('startRegister', { name, username, email, password });        
        dispatch( onChecking() );

        try {
            const { data } = await tasksApi.get('/data.json');
            
            const userMatched = data.find((user:User)=>{
                return (user.email === email);
            })
            if(userMatched){
                dispatch(onLogout('Usuario ya registrado'));
                setTimeout(() => {
                    dispatch( clearErrorMessage() );
                }, 10);
                return Swal.fire('Error', 'El usuario ya esta registrado', 'error');
            }else{
                const user = { 
                    name, 
                    username, 
                    email,
                    role: 'user' 
                }
                dispatch( onLogin(user) );
            }

            // localStorage.setItem('token', data.token);
            // localStorage.setItem('token-init-date', new Date().getTime() );
            
        } catch (error) {
            // const errorMessage = error.response.data?.msg || 'Error al crear el usuario';
            dispatch( onLogout(errorMessage));
            setTimeout(() => {
                dispatch( clearErrorMessage() );
            }, 10);
            
        }        
    }

    const checkAuthToken = async() => {
        // const token = localStorage.getItem('token');
        // if (!token) return dispatch( onLogout() );

        try {
            // const { data } = await calendarApi.get('/auth/renew');
            // localStorage.setItem('token', data.token);
            // localStorage.setItem('token-init-date', new Date().getTime() );
            // dispatch( onLogin({ name: data.name, uid: data.uid }) );
            
        } catch (error) {
            localStorage.clear();
            // dispatch( onLogout() );
        }
    }

    const startLogout = () => {
        localStorage.clear();
        dispatch( onLogout('') );
    }

    return{
        //* Propiedades
        status,
        user,
        errorMessage, 


        //* Métodos
        startLoginWithEmailAndPassword,
        startRegister,
        checkAuthToken,
        startLogout,
        startLoginWithGoogleSignIn,
        startCreateUserForGoogleSignIn,
        startVerificationUserNameValid,
        startLoginWithGoogle,
    }
}

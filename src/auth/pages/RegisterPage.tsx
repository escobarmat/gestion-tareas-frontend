import {
    Box,
    Button,
    FormControl,
    FormHelperText,
    Grid,
    Input,
    InputLabel,
    Link,
    Typography,
} from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import { useAuthStore, useForm } from "../../hooks";
import { useState, type FormEvent, type ChangeEvent } from 'react';
import { ErrorMessage } from "../../dashboard";

export const RegisterPage = () => {

    const [passwordEqual, setPasswordEqual] = useState('');

    const { startVerificationUserNameValid, startRegister, isLoading, startOnCheckingLoadingTrue, startOnCheckingLoadingFalse } = useAuthStore();

    const [usernameAlreadyExists, setUsernameAlreadyExists] = useState('');

    const formValidations = {
        name: [ (value:string) => value.length > 1 , 'El nombre no puede estar vacio'] as [(value: string) => boolean, string],
        email: [ (value:string) => value.includes('@'), 'El correo debe de tener un @.'] as [(value: string) => boolean, string],
        username: [ (value:string) => value.length >= 6, 'El usuario debe de tener más de 6 letras.'] as [(value: string) => boolean, string],
        password: [ (value:string) => value.length >= 6, 'El password debe de tener más de 6 letras.'] as [(value: string) => boolean, string],
    }

    const { name, username, email, password, password2, onInputChange, formSubmitted, setformSubmitted, nameValid, usernameValid, emailValid, passwordValid,  isFormValid } = useForm({
        name:'',
        username:'',
        email:'',
        password:'',
        password2:'',
    }, formValidations);

    const onSubmitForm = async(e:FormEvent)=>{
        e.preventDefault();
        startOnCheckingLoadingTrue();
        setformSubmitted(true);

        if(password !== password2){
            startOnCheckingLoadingFalse();
            return setPasswordEqual('Las Contraseñas no coinciden');
        }else{
            setPasswordEqual('');
        }
        try {
            const isUsernameAlreadyExist = await startVerificationUserNameValid(username);
            console.log(isUsernameAlreadyExist);
            
            if(isUsernameAlreadyExist){
                startOnCheckingLoadingFalse();
                setUsernameAlreadyExists('El usuario ya existe')
                return;
            }
            if(!isFormValid || isUsernameAlreadyExist) return;
    
            startRegister({ name, username, email, password});
            setformSubmitted(false);
            startOnCheckingLoadingFalse();
            
        } catch (error) {
            console.log(error);
            setUsernameAlreadyExists('Error al registrar el usuario');            
            setformSubmitted(false);
            startOnCheckingLoadingFalse();

        }
        
    }


    return (
        <Grid
        container
        sx={{
            alignItems: "center",
            justifyContent: "center",
            bgcolor: "background.default",
            flexDirection:'column',
            px: 2,
            mt:1,
            mb: '1rem',
        }}
        >
        <ErrorMessage/>
        <Box
            sx={{
            bgcolor: "background.paper",
            width: { xs: "100%", sm: "80%", md: "400px" },
            padding: 6,
            borderRadius: 2,
            boxShadow: 3,
            }}
        >
            <Typography variant="h5" fontWeight="bold" mb={3} textAlign="center">
            Registrar
            </Typography>

            <form
            style={{
                display: "flex",
                flexDirection: "column",
                gap: "1.5rem",
                width: "100%",
            }}
                onSubmit={(e)=>onSubmitForm(e)}
            >
            <FormControl fullWidth>
                <InputLabel htmlFor="name">Nombre</InputLabel>
                <Input 
                    id="name" 
                    type="name" 
                    name="name"
                    value={name}
                    onChange={onInputChange}
                error={!!nameValid&&formSubmitted}
                />
                <FormHelperText error>{(!!nameValid&&formSubmitted)? nameValid: ''}</FormHelperText>
            </FormControl>

            <FormControl fullWidth>
                <InputLabel htmlFor="username">Usuario</InputLabel>
                <Input 
                    id="username" 
                    type="username"
                    name="username"
                    value={username}
                    onChange={(e)=>{
                        onInputChange(e as ChangeEvent<HTMLInputElement>);
                        setUsernameAlreadyExists('');
                    }} 
                error={!!usernameValid&&formSubmitted}
                />
                <FormHelperText error>{(!!usernameValid&&formSubmitted)? usernameValid: ''}</FormHelperText>
                <FormHelperText error>{(!!usernameAlreadyExists&&formSubmitted)? usernameAlreadyExists: ''}</FormHelperText>
            </FormControl>

            <FormControl fullWidth>
                <InputLabel htmlFor="email">Correo</InputLabel>
                <Input 
                    id="email" 
                    type="email" 
                    name="email"
                    value={email}
                    onChange={onInputChange}
                error={!!emailValid&&formSubmitted}
                />
                <FormHelperText error>{(!!emailValid&&formSubmitted)? emailValid: ''}</FormHelperText>
            </FormControl>

            <FormControl fullWidth>
                <InputLabel htmlFor="password">Contraseña</InputLabel>
                <Input 
                    id="password" 
                    type="password" 
                    name="password"
                    value={password}
                    onChange={onInputChange}
                    error={!!passwordValid&&formSubmitted}
                />
                <FormHelperText error>{(!!passwordValid&&formSubmitted)? passwordValid: ''}</FormHelperText>
            </FormControl>
            <FormControl fullWidth>
                <InputLabel htmlFor="password2">Repita la Contraseña</InputLabel>
                <Input 
                    id="password2" 
                    type="password" 
                    name="password2"
                    value={password2}
                    onChange={onInputChange}
                    error={!!passwordEqual&&formSubmitted}
                />
                <FormHelperText error>{(!!passwordEqual&&formSubmitted)? passwordEqual: ''}</FormHelperText>
            </FormControl>

            <Button
                type="submit"
                variant="contained"
                color="primary"
                fullWidth
                sx={{ mt: 2 }}
                disabled={ isLoading }
            >
                Resgitrarme
            </Button>

            </form>

            <Typography variant="body2" mt={3} textAlign="center">
            ¿Ya tenés cuenta?{" "}
            <Link
                component={RouterLink}
                to="/auth/login"
                underline="hover"
                color="primary"
            >
                Ingresá aquí
            </Link>
            </Typography>
        </Box>
        </Grid>
    )
}
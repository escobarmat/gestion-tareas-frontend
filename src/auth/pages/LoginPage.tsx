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
import { GoogleLogin } from "@react-oauth/google";
import { Link as RouterLink } from "react-router-dom";
import { useAuthStore, useForm } from "../../hooks";
import type { CredentialResponse } from '@react-oauth/google';
import type { FormEvent } from "react";


export const LoginPage = () => {

    const { startLoginWithGoogleSignIn, startLoginWithEmailAndPassword } = useAuthStore();
    
    const formValidations = {
        email: [ (value:string) => value.includes('@'), 'El correo debe de tener un @.'] as [(value: string) => boolean, string],
        password: [ (value:string) => value.length >= 6, 'El password debe de tener más de 6 letras.'] as [(value: string) => boolean, string],
    }

    const {email, password, onInputChange, emailValid, passwordValid, formSubmitted, setformSubmitted, isFormValid } = useForm({
        email: '',
        password:'',
    }, formValidations);


    const onGoogleSignIn = (credentialResponse: CredentialResponse) => {
        startLoginWithGoogleSignIn(credentialResponse);
    };

    const onSubmitForm = (e:FormEvent) => {
        e.preventDefault();
        setformSubmitted(true);
        if(!isFormValid) return;
        startLoginWithEmailAndPassword({email,password});
        setformSubmitted(false);
    }

    return (
        <Grid
        container
        sx={{
            alignItems: "center",
            justifyContent: "center",
            bgcolor: "background.default",
            px: 2,
        }}
        >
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
            Manejador de Tareas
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
                <InputLabel htmlFor="email">Correo</InputLabel>
                <Input 
                    id="email" 
                    type="email"
                    name="email"
                    value={email}
                    onChange={onInputChange}
                    error={!!emailValid&&formSubmitted}
                />
                <FormHelperText
                    error
                >
                    {(!!emailValid&&formSubmitted)? emailValid : '' }
                </FormHelperText>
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
                    <FormHelperText
                        error
                    >
                        {(!!passwordValid&&formSubmitted)? passwordValid : '' }
                    </FormHelperText>
            </FormControl>

            <Button
                type="submit"
                variant="contained"
                color="primary"
                fullWidth
                sx={{ mt: 2 }}
            >
                Ingresar
            </Button>
            <GoogleLogin
                onSuccess={onGoogleSignIn}
                onError={() => {
                    console.log("Login Failed");
                }}
            />
            </form>

            <Typography variant="body2" mt={3} textAlign="center">
            ¿No tenés cuenta?{" "}
            <Link
                component={RouterLink}
                to="/auth/register"
                underline="hover"
                color="primary"
            >
                Registrate aquí
            </Link>
            </Typography>
        </Box>
        </Grid>
    );
};
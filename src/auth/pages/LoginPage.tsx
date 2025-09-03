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
import { useEffect, useRef, type FormEvent } from "react";
import { useGoogleLogin } from '@react-oauth/google';
import { Google } from "@mui/icons-material";
import { ErrorMessage } from "../../dashboard";


export const LoginPage = () => {

    const fallbackTimeoutRef = useRef<ReturnType<typeof setTimeout>|null>(null);

    const { startLoginWithGoogleSignIn, startLoginWithEmailAndPassword, isLoading, startOnCheckingLoadingTrue, startOnCheckingLoadingFalse } = useAuthStore();

    const googleLogin = useGoogleLogin({
        flow: 'auth-code',
        onSuccess: async (tokenResponse) => {
            if (fallbackTimeoutRef.current) {
                clearTimeout(fallbackTimeoutRef.current);
            }// cancela timeout si se recibe respuesta
            await onGoogleSignIn(tokenResponse);
        },
        onError: () => {
            if (fallbackTimeoutRef.current) {
                clearTimeout(fallbackTimeoutRef.current);
            }
            startOnCheckingLoadingFalse();
        }
    });
    
    const formValidations = {
        email: [ (value:string) => value.includes('@'), 'Ingrese un correo válido.'] as [(value: string) => boolean, string],
        password: [ (value:string) => value.length >= 6, 'Debe ingresar la contraseña.'] as [(value: string) => boolean, string],
    }

    const {email, password, onInputChange, emailValid, passwordValid, formSubmitted, setformSubmitted, isFormValid } = useForm({
        email: '',
        password:'',
    }, formValidations);

    useEffect(() => {
        setformSubmitted(false);
        startOnCheckingLoadingFalse();
    }, []);

    const onGoogleSignIn = (token:{ code: string; scope: string }) => {
        startLoginWithGoogleSignIn(token);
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
            flexDirection: 'column',
            bgcolor: "background.default",
            px: 2,
            mb: '1rem',
        }}
        >
        <ErrorMessage />

        <Box
            sx={{
            bgcolor: "background.paper",
            width: { xs: "100%", sm: "80%", md: "400px" },
            padding: 6,
            borderRadius: 2,
            boxShadow: 3,
            mt:1,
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
                disabled={ isLoading }
            >
                Ingresar
            </Button>
                <Button
                    variant="outlined"
                    color="primary"
                    fullWidth
                    disabled={ isLoading }
                    startIcon={<Google />}
                    sx={{
                        textTransform: 'none',
                        fontWeight: 'bold',
                        borderColor: '#4285F4',
                        color: '#4285F4',
                        '&:hover': {
                        backgroundColor: '#f5f5f5',
                        borderColor: '#4285F4',
                        },
                    }}
                    onClick={() => {
                        startOnCheckingLoadingTrue(); 
                        fallbackTimeoutRef.current = setTimeout(() => {
                        console.warn("Google login timeout - posiblemente ventana cerrada.");
                        startOnCheckingLoadingFalse();
                    }, 4000);
                        googleLogin();                
                    }}
                    >
                    Iniciar sesión con Google
                </Button>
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
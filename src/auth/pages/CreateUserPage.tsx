import {
    Box,
    Button,
    FormControl,
    FormHelperText,
    Grid,
    Input,
    InputLabel,
    Typography,
} from "@mui/material";
import { useAuthStore, useForm } from "../../hooks";
import { useState, type FormEvent } from "react";
import { Navigate, useLocation } from "react-router-dom";

export const CreateUserPage = () => {
    
    const location = useLocation();
    const userCreating = location.state;

    if (!userCreating) {
        return <Navigate to="/auth/login" />;
    }

    
    const { startCreateUserForGoogleSignIn, startVerificationUserNameValid, startLoginWithGoogle } = useAuthStore();
    console.log(userCreating);
    

    const formValidations = {
        username: [ (value: string) => value.length >= 6, 'El usuario debe tener al menos 6 caracteres.'] as [(value: string) => boolean, string],
    };

    const [usernameAlreadyExists, setUsernameAlreadyExists] = useState('');

    const {username, onInputChange, isFormValid, usernameValid, formSubmitted, setformSubmitted} = useForm({
        username:'',
    }, formValidations)

    const onSubmitForm = async (e:FormEvent) => {
        e.preventDefault();
        setformSubmitted(true);
        if(!isFormValid) return;

        const isUsernameAlreadyExists = await startVerificationUserNameValid(username);
        console.log(isUsernameAlreadyExists);
        
        if(isUsernameAlreadyExists){
            setUsernameAlreadyExists('El Usuario ya existe, ingrese otro')
        }else{
            const user = {
                ...userCreating,
                username: username,
            }
            startCreateUserForGoogleSignIn(user)
            startLoginWithGoogle(user);
            setformSubmitted(false);
        }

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
            Crea tu Usuario
            </Typography>

            <form
                onSubmit={(e)=>onSubmitForm(e)}
                style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "1.5rem",
                    width: "100%",
                }}
            >

            <FormControl fullWidth>
                <InputLabel htmlFor="username">Usuario</InputLabel>
                <Input id="username" 
                    type="username" 
                    name="username"
                    value={username}
                    onChange={onInputChange}
                    error={!!usernameValid && formSubmitted}
                />
                <FormHelperText error>{ (!!usernameValid && formSubmitted)? usernameValid: ''}</FormHelperText>
                <FormHelperText error>{ (!!usernameAlreadyExists && formSubmitted)? usernameAlreadyExists: ''}</FormHelperText>
            </FormControl>

            <Button
                type="submit"
                variant="contained"
                color="primary"
                fullWidth
                sx={{ mt: 2 }}
            >
                Crear Usuario
            </Button>

            </form>

        </Box>
        </Grid>
    );
};
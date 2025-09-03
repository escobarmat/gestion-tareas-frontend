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
import { ErrorMessage } from "../../dashboard";

export const CreateUserPage = () => {
    
    const location = useLocation();
    const userCreating = location.state;

    if (!userCreating) {
        return <Navigate to="/auth/login" />;
    }

    const [isSending, setIsSending] = useState(false);


    
    const { startCreateUserForGoogleSignIn, startVerificationUserNameValid } = useAuthStore();
    

    const formValidations = {
        username: [ (value: string) => value.length >= 6, 'El usuario debe tener al menos 6 caracteres.'] as [(value: string) => boolean, string],
    };

    const [usernameAlreadyExists, setUsernameAlreadyExists] = useState('');

    const {username, onInputChange, isFormValid, usernameValid, formSubmitted, setformSubmitted} = useForm({
        username:'',
    }, formValidations);


    const onSubmitForm = async (e:FormEvent) => {
        e.preventDefault();
        setformSubmitted(true);
        setIsSending(true)
        if(!isFormValid){ 
            setIsSending(false);
            return
        };
        try {
            const isUsernameAlreadyExists = await startVerificationUserNameValid(username);
            
            if(isUsernameAlreadyExists){
                setIsSending(false);
                return setUsernameAlreadyExists('El Usuario ya existe, ingrese otro');
            }else{
                const user = {
                    ...userCreating,
                    username: username,
                }
                startCreateUserForGoogleSignIn(user);
                setIsSending(false);
                setformSubmitted(false);
            }
            
        } catch (error) {
            console.log(error);
            setUsernameAlreadyExists('Error al crear usuario, intente más tarde');            
            setIsSending(false);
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
                disabled={isSending}
            >
                Crear Usuario
            </Button>

            </form>

        </Box>
        </Grid>
    );
};
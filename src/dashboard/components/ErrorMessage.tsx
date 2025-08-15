import { Alert, Box } from "@mui/material";
import { useAuthStore } from "../../hooks";

export const ErrorMessage = () => {
    const { errorMessage, type } = useAuthStore();

    return (
        <Box sx={{ display: 'flex', justifyContent:'center', alignItems: 'center', m:0, p:0 }}>
            <Alert severity={type || 'error'} sx={{ 
                visibility: errorMessage ? 'visible' : 'hidden', m: 0, p: 1, justifyContent: 'center', alignItems: 'center', display: 'flex'}}>
            {errorMessage}
            </Alert>
        </Box>
    );
};

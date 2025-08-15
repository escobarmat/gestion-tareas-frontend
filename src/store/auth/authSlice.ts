import { createSlice } from '@reduxjs/toolkit';
import type { AuthState } from '../../interfaces';

const initialState: AuthState = {
    status: 'not-authenticated',
    isLoading: false,
    user: null,
    errorMessage: null,
    type: 'error',
};


export const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        onChecking: ( state ) => {
            state.isLoading= true;
            state.status = 'checking';
            state.user = null;
            state.errorMessage = null;
        },
        onLogin: ( state, { payload } ) => {
            state.isLoading = false;
            state.status = 'authenticated';
            state.user = payload;
            state.errorMessage = null;
        },
        onLogout: ( state, { payload } ) => {
            state.status = 'not-authenticated';
            state.user = null;            
            state.errorMessage = payload;
            state.isLoading = false;
        },
        clearErrorMessage: ( state ) => {
            state.errorMessage = null;
            state.type = 'error';
        },
        onCheckingLoadingTrue: (state) =>{
            state.isLoading = true;
        },
        onCheckingLoadingFalse: (state) =>{
            state.isLoading = false;
        },
        onSetErrorMessage: (state, { payload }) => {
            const { msg, type} = payload;
            if(!msg && !type){
                state.errorMessage = payload;
                return;
            }                
            state.errorMessage = msg;
            state.type = type;
        }
    }
});

// Action creators are generated for each case reducer function
export const { 
    onChecking,
    onLogin,
    onLogout,
    clearErrorMessage,
    onCheckingLoadingTrue,
    onCheckingLoadingFalse,
    onSetErrorMessage,
} = authSlice.actions;
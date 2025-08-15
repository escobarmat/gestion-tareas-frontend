import { createSlice } from '@reduxjs/toolkit';
import type { UiState } from '../../interfaces/interfaces';

const initialState:UiState = {
        isTaskModalOpen: false,
        sideBarShow: false,
        isSaving: false,
}

export const uiSlice = createSlice({
    name: 'ui',
    initialState,
    reducers: {
        onOpenTaskModal: (state) => {
            state.isTaskModalOpen = true;
        },
        onCloseTaskModal: (state) => {
            state.isTaskModalOpen = false;
        },
        toggleSideBarShow: (state) =>{
            state.sideBarShow = !state.sideBarShow;
        },
        onIsSavingTrue: (state) =>{
            state.isSaving = true;
        },
        onIsSavingFalse: (state) =>{
            state.isSaving = false;
        },
    }
});

// Action creators are generated for each case reducer function
export const { onOpenTaskModal, onCloseTaskModal, toggleSideBarShow, onIsSavingTrue, onIsSavingFalse  } = uiSlice.actions;
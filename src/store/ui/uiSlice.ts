import { createSlice } from '@reduxjs/toolkit';
import type { UiState } from '../../interfaces/interfaces';

const initialState:UiState = {
        isTaskModalOpen: false,
        sideBarShow: false,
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
    }
});

// Action creators are generated for each case reducer function
export const { onOpenTaskModal, onCloseTaskModal, toggleSideBarShow,  } = uiSlice.actions;
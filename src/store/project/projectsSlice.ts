import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Project, ProjectsState } from '../../interfaces';

const initialState: ProjectsState = {
    projects: [
        {
            id: '1',
            name: 'Proyecto de ejemplo',
            createdBy: 'Matias',
        },
        {
            id: '2',
            name: 'Proyecto de ejemplo 2',
            createdBy: 'Laura',
        },
        {
            id: '3',
            name: 'Proyecto de ejemplo 3',
            createdBy: 'Carlos',
        },
        {
            id: '4',
            name: 'Proyecto de ejemplo 4',
            createdBy: 'Ana',
        },
    ],
    selectedProject:null, // Optional, in case a project is selected
    isLoading: false, // To indicate if projects are being loaded
    isEditing: false, // To indicate if a project is being edited
};

export const projectsSlice = createSlice({
    name: 'projects',
    initialState,
    reducers: {
        onAddProject: (state, action: PayloadAction<Project>) => {
            state.projects.unshift(action.payload);
        },
        onRemoveProject: (state, action: PayloadAction<string>) => {
            state.projects = state.projects.filter(p => p.id !== action.payload);
            if (state.selectedProject?.id === action.payload) {
                state.selectedProject = state.projects[0] ?? null; // selecciona el primero o null si no queda nada
            }
        },
        onUpdateProject: (state, action: PayloadAction<Project>) => {
            const index = state.projects.findIndex(p => p.id === action.payload.id);
            if (index !== -1) {
                state.projects[index] = action.payload;
            }
        },
        onSetProjects: (state, action: PayloadAction<Project[]>) => {
            state.projects  = action.payload;
        },
        onSetActiveProject: (state, action: PayloadAction<Project>) => {
            state.selectedProject = action.payload;
        },
        onClearSelectedProject: (state) => {
            state.selectedProject = null; // Reset to null or initial state
        },
        onSetEditing: (state) => {
            state.isEditing = !state.isEditing; // Toggle editing state
        },
        onEditing: (state) => {
            state.isEditing = true // Toggle editing state
        },
        
        onCancelEditing: (state) => {
            state.isEditing = false // Toggle editing state
        },
    },
});

export const { onAddProject, onRemoveProject, onUpdateProject, onSetProjects, onSetActiveProject, onClearSelectedProject, onSetEditing, onEditing, onCancelEditing } = projectsSlice.actions;
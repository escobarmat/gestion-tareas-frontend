import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Project, ProjectsState } from '../../interfaces';

const initialState: ProjectsState = {
    projects: [],
    collaboratorsProjects:[],
    selectedProject:null, // Optional, in case a project is selected
    isSaving: false, // To indicate if projects are being loaded
    isEditing: false, // To indicate if a project is being edited
    isLoadingProjects: false,
};

export const projectsSlice = createSlice({
    name: 'projects',
    initialState,
    reducers: {
        onAddProject: (state, action: PayloadAction<Project>) => {
            state.projects.push(action.payload);
        },
        onRemoveProject: (state, action: PayloadAction<string>) => {
            state.projects = state.projects.filter(p => p.id !== action.payload);
            if (state.selectedProject?.id === action.payload) {
                state.selectedProject = state.projects[state.projects.length-1] ?? null; // selecciona el primero o null si no queda nada
            }
        },
        onRemoveProjectCollaborator: (state, action: PayloadAction<string>) => {
            state.collaboratorsProjects = state.collaboratorsProjects.filter(p => p.id !== action.payload);
            if (state.selectedProject?.id === action.payload) {
                state.selectedProject = state.projects[-1] ?? null; // selecciona el ultimo o null si no queda nada
            }
        },
        onUpdateProject: (state, action: PayloadAction<Project>) => {
            const index = state.projects.findIndex(p => p.id === action.payload.id);
            if (index !== -1) {
                state.projects[index] = action.payload;
            }
        },
        onUpdateProjectCollaborator: (state, action: PayloadAction<Project>) => {
            const index = state.collaboratorsProjects.findIndex(p => p.id === action.payload.id);
            if (index !== -1) {
                state.collaboratorsProjects[index] = action.payload;
            }
        },
        removeCollaboratorProjectById: (state, action: PayloadAction<string>) => {
            state.collaboratorsProjects = state.collaboratorsProjects.filter(
                project => project.id !== action.payload
            );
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
        onSavingProjectTrue: (state) => {
            state.isSaving = true;
        },
        onSavingProjectFalse: (state) => {
            state.isSaving = false;
        },
        onLoadprojectsUser: (state, {payload}) => {
            state.projects = payload;
        },
        onLoadprojectsUserCollaborators: (state, {payload}) => {
            state.collaboratorsProjects = payload;
        },
        onLoadProjectsTrue: (state) => {
            state.isLoadingProjects= true;
        },
        onLoadProjectsFalse: (state) => {
            state.isLoadingProjects= false;
        },
        onClearProjects: (state) => {
            state.projects = [];
            state.collaboratorsProjects = [];
            state.selectedProject = null;
            state.isSaving = false;
            state.isEditing = false;
            state.isLoadingProjects = false;
        },
    },
});

export const { onAddProject, onRemoveProject, onUpdateProject, onSetProjects, onSetActiveProject, onClearSelectedProject, onSetEditing, onEditing, onCancelEditing, onSavingProjectTrue, onSavingProjectFalse, onLoadprojectsUser, onLoadprojectsUserCollaborators, onUpdateProjectCollaborator, onRemoveProjectCollaborator, onLoadProjectsTrue, onLoadProjectsFalse, onClearProjects, removeCollaboratorProjectById } = projectsSlice.actions;
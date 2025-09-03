export interface User{
    id: string;
    name: string;
    email: string;
    username: string;
    password?: string; // Optional for cases where password is not needed
    role: 'admin' | 'user';
    isGoogleAuthenticated: boolean;
}

export interface UiState{
    isTaskModalOpen: boolean; // To control the visibility of the task modal
    sideBarShow: boolean;
    isSaving: boolean;
}

export interface AuthState {
    status: 'checking' | 'authenticated' | 'not-authenticated';
    isLoading: boolean;
    user: User | null; // User can be null if not authenticated
    errorMessage?: string| null;
    type?: 'success' | 'info' | 'warning' | 'error';
}
export interface ProjectsState{
    projects: Project[]; // Array of projects, can be empty if no projects exist
    collaboratorsProjects: Project[];
    selectedProject: Project | null; // Optional, in case a project is selected
    isSaving: boolean; // To indicate if projects are being saved
    isEditing: boolean; // To indicate if a project is being edited
    isLoadingProjects: boolean;
}

export interface Project {
    id: string;
    name: string;
    createdBy: string; // User ID of the creator
    collaboratingProyectUsernames?: string[];
}
export interface TaskState {// Name of the project to which the tasks belong
    tasks: Task[];
    selectedTask: Task | null; // Optional, in case a task is selected
    selectedProjectTasks: Task[]; // Optional, in case tasks are filtered by project
    isLoading: boolean; // To indicate if tasks are being loaded
    isLoadingTasks:boolean;
}

export interface Task {
    id: string;
    name: string;
    status: 'no-seleccion'|'in-progress' | 'done'|'review';
    createdBy: string;
    modifiedBy:'no_modified'| string;
    projectId: string;
    comments: Comment[];
}

export interface Comment{
    id?: string,
    text: string,
    createdBy?: string, // User ID of the creator
}


export interface User{
    id: string;
    name: string;
    email: string;
    username: string;
    password?: string; // Optional for cases where password is not needed
    role: 'admin' | 'user';
    tasks?: Task[]; // Optional, in case the user has tasks assigned
    collaboratingTasks?: Task[]; // Optional, in case the user is collaborating on tasks

}

export interface UiState{
    isTaskModalOpen: boolean; // To control the visibility of the task modal
    sideBarShow: boolean;
}

export interface authState {
    status: 'checking' | 'authenticated' | 'not-authenticated';
    user: User | null; // User can be null if not authenticated
    errorMessage?: string| null;
}
export interface ProjectsState{
    projects: Project[]; // Array of projects, can be empty if no projects exist
    selectedProject: Project | null; // Optional, in case a project is selected
    isLoading: boolean; // To indicate if projects are being loaded
    isEditing: boolean; // To indicate if a project is being edited
}

export interface Project {
    id: string;
    name: string;
    createdBy: string; // User ID of the creator
}
export interface TaskState {// Name of the project to which the tasks belong
    tasks: Task[];
    selectedTask: Task | null; // Optional, in case a task is selected
    selectedProjectTasks: Task[]; // Optional, in case tasks are filtered by project
    isLoading: boolean; // To indicate if tasks are being loaded
}

export interface Task {
    id: string;
    name: string;
    status: 'no-seleccion'|'in-progress' | 'done'|'review';
    createdBy: string;
    projectId: string;
    comments: Comment[];
}

export interface Comment{
    id: string,
    text: string
}


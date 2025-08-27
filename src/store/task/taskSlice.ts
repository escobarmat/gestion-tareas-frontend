import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Task, TaskState } from '../../interfaces';

const initialState: TaskState = {
    tasks: [
    ],
    selectedProjectTasks: [], // Optional, in case tasks are filtered by project
    isLoading: false, // To indicate if tasks are being loaded
    selectedTask: null, // Optional, in case a task is selected
    isLoadingTasks: false,
};





export const taskSlice = createSlice({
    name: 'task',
    initialState,
    reducers: {
        onUpdateTaskStatus: (
        state,
        action: PayloadAction<{ id: string; status: Task['status'] }>
        ) => {
            const { id, status } = action.payload;

            // Actualizar en tasks
            const task = state.tasks.find(t => t.id === id);
            if (task) {
                task.status = status;
            }

        // Actualizar en selectedProjectTasks
            const selected = state.selectedProjectTasks.find(t => t.id === id);
            if (selected) {
                selected.status = status;
            }
        },

        onAddNewTask(state, { payload }: PayloadAction<Task>) {
            state.tasks.push(payload);
            if (state.selectedProjectTasks && payload.projectId === state.selectedProjectTasks[0]?.projectId) {
                state.selectedProjectTasks.push(payload);
            }
        },
        onDeleteTask(state, { payload }: PayloadAction<string>) {
            state.tasks = state.tasks.filter(task => task.id !== payload);
            state.selectedProjectTasks = state.selectedProjectTasks.filter(task => task.id !== payload);
        },
        onUpdateTask(state, { payload }: PayloadAction<Task>) {
            const index = state.tasks.findIndex(task => task.id === payload.id);
            if (index !== -1) {
                state.tasks[index] = payload;
            }
            // Update selectedProjectTasks if it exists
            const selectedIndex = state.selectedProjectTasks.findIndex(task => task.id === payload.id);
            if (selectedIndex !== -1) {
                state.selectedProjectTasks[selectedIndex] = payload;
            }
        },
        onSelectTask(state, { payload }: PayloadAction<string>) {
            state.selectedTask = state.tasks.find(t => t.id === payload) || null;
        },
        onClearSelectedTask(state) {
            state.selectedTask = null;
        },
        onSelectedActiveTask: (state, {payload}) => {
            state.selectedTask = payload;
        },
        onLoadTasksByProjectId(state, { payload }: PayloadAction<string>) {
            state.isLoading = true;
            const projectId = payload;
            state.selectedProjectTasks = state.tasks.filter(task => task.projectId === projectId);
            state.isLoading = false;
        },
        onClearSelectedProjectTasks(state) {
            state.selectedProjectTasks = [];
            state.selectedTask = null;
        },
        onLoadTasks: (state, {payload}) =>{
            state.tasks = payload;
        },
        onLoadingTaskTrue: (state) =>{
            state.isLoadingTasks = true;
        },
        onLoadingTaskFalse: (state) =>{
            state.isLoadingTasks = false;
        },
        onClearTasks: (state) => {
            state.tasks = [];
            state.selectedProjectTasks = [];
            state.selectedTask = null;
        },
        onUpdateTaskComment:(state, {payload}) =>{
            const task = state.tasks.find(t => t.id === payload.taskId);
            if (!task) return;                       

            const comment = task.comments.find(c => c.id === payload.commentId);
            if (comment) {
                comment.text = payload.commentText;
            }

            const taskSelected = state.selectedProjectTasks.find(t => t.id === payload.taskId);
            if (!taskSelected) return;                      

            const commentSelected = taskSelected.comments.find(c => c.id === payload.commentId);
            if (commentSelected) {
                commentSelected.text = payload.commentText;
            }
            // También actualizá selectedTask si lo estás usando
            if(!state.selectedTask) return; 
            if (state.selectedTask?.id === payload.taskId) {
                const selectedComment = state.selectedTask.comments.find(c => c.id === payload.commentId);
                if (selectedComment) {
                selectedComment.text = payload.commentText;
                }
            }
        },
        onAddTaskComment: (state, {payload}) => {
            if (!payload.comment || !payload.comment.id) return;
            const task = state.selectedProjectTasks.find(t => t.id === payload.taskId);
            if (!task) return;
            
            task.comments.push(payload.comment);

            const taskArray = state.tasks.find(t => t.id === payload.taskId);
            if (!taskArray) return;            
            taskArray.comments.push(payload.comment);


            if(!state.selectedTask) return;
            if (state.selectedTask?.id === payload.taskId) {
                state.selectedTask.comments.push(payload.comment)
            }
        },
        onDeleteTaskComment: (state, {payload}) => {
            const task = state.selectedProjectTasks.find(t => t.id === payload.taskId);
            if (!task) return;
            
            task.comments = task.comments.filter(c => {
                return(c.id !== payload.commentId)
            })

            const taskArray = state.tasks.find(t => t.id === payload.taskId);
            if (!taskArray) return;            
            taskArray.comments = taskArray.comments.filter(c => {
                return(c.id !== payload.commentId)
            })


            if(!state.selectedTask) return;
            if (state.selectedTask?.id === payload.taskId) {
                state.selectedTask.comments = state.selectedTask.comments.filter(
                    c => c.id !== payload.commentId
                );
            }
        },
    }
});

// Action creators are generated for each case reducer function
export const { onUpdateTaskStatus, onAddNewTask, onDeleteTask, onSelectTask, onUpdateTask, onClearSelectedTask, onLoadTasksByProjectId, onClearSelectedProjectTasks, onSelectedActiveTask, onLoadTasks, onLoadingTaskTrue, onLoadingTaskFalse, onClearTasks, onUpdateTaskComment, onDeleteTaskComment, onAddTaskComment } = taskSlice.actions;
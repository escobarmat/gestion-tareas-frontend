import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Task, TaskState } from '../../interfaces';

const initialState: TaskState = {
    tasks: [
        {
            id: '1',
            name: 'Reclamar el mundo',
            status: 'in-progress',
            createdBy: 'matias123',
            projectId: '1', // Assuming this task belongs to the first project
        comments: [
        { id: 'c1', text: 'Revisar estrategia global' },
        { id: 'c2', text: 'Definir roadmap' },
        ],
        },
        {
            id: '2',
            name: 'Pagar cuentas',
            status: 'in-progress',
            createdBy: 'matias123',
            projectId: '1', // Assuming this task belongs to the second project
            comments: [
            { id: 'c3', text: 'Factura de energía pendiente' },
            { id: 'c4', text: 'Confirmar monto con finanzas' },
            ],
        },
        {
            id: '3',
            name: 'Enviar informe',
            status: 'done',
            createdBy: 'matias123',
            projectId: '1',
            comments: [
            { id: 'c5', text: 'Enviado el 01/07' },
            { id: 'c6', text: 'Recibido feedback' },
            ],
        },
        {
            id: '4',
            name: 'Revisar código',
            status: 'review',
            createdBy: 'Laura',
            projectId: '3',
            comments: [
            { id: 'c7', text: 'Faltan tests unitarios' },
            { id: 'c8', text: 'Optimizar función X' },
            ],
        },
        {
            id: '5',
            name: 'Sin categoría',
            status: 'no-seleccion',
            createdBy: 'Carlos',
            projectId: '2',
            comments: [],
        },
    ],
    selectedProjectTasks: [], // Optional, in case tasks are filtered by project
    isLoading: false, // To indicate if tasks are being loaded
    selectedTask: null, // Optional, in case a task is selected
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
        }
    }
});

// Action creators are generated for each case reducer function
export const { onUpdateTaskStatus, onAddNewTask, onDeleteTask, onSelectTask, onUpdateTask, onClearSelectedTask, onLoadTasksByProjectId, onClearSelectedProjectTasks, onSelectedActiveTask } = taskSlice.actions;
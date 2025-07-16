import { authSlice, taskSlice, uiSlice, projectsSlice } from './';
import { configureStore } from '@reduxjs/toolkit';


export const store = configureStore({
    reducer: {
        task: taskSlice.reducer,
        projects: projectsSlice.reducer,
        auth: authSlice.reducer,
        ui: uiSlice.reducer,
    },
});

// Tipos derivados del store
export type RootState   = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;


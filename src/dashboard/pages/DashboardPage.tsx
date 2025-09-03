// src/pages/DashboardPage.tsx
import { useCallback, useEffect } from 'react';
import Grid from '@mui/material/Grid';
import { ErrorMessage, NavBar, SideBar, TaskModal } from '../../dashboard';
import { DroppableList } from '../components/DroppableList';

import { CircularProgress, Typography } from '@mui/material';
import { useAuthStore, useProjectsStore, useTasksStore } from '../../hooks';

import type { Task } from '../../interfaces';
import './DashBoardPage.css';

const STATUS_ORDER: Task['status'][] = [
    'no-seleccion',
    'in-progress',
    'review',
    'done',
];

const STATUS_COLORS: Record<Task['status'], string> = {
  'no-seleccion': '#9e9e9e',     // gris
  'in-progress': '#2196f3',      // azul
  'review': '#ff9800',           // naranja
  'done': '#4caf50',             // verde
};


export const DashboardPage = () => {
    
    // Tomo todas las tareas
    const { tasks , isLoading, selectedTask, selectedProjectTasks, startUpdateTaskStatus, loadTasksByProjectId, startLoadTasks, isLoadingTasks } = useTasksStore();
    const {user} = useAuthStore();
    const { selectedProject, startLoadProjectUser, isLoadingProjects } = useProjectsStore();


    useEffect(() => {
        startLoadProjectUser();
    }, [user]);

    useEffect(() => {
        if (!isLoadingProjects) {
            startLoadTasks();
        }
    }, [isLoadingProjects]);
    
    
    useEffect(() => {
        if (!selectedProject?.id) return;
        if (tasks.length === 0) return;

        const loadTasks = async () => {
            const tasksOnLoad = selectedProjectTasks.some(task => task.projectId === selectedProject.id);

            if (!tasksOnLoad) {
            await loadTasksByProjectId(selectedProject.id); // ✅ espera que termine
            }
        };

        loadTasks();
    }, [selectedProject?.id, selectedTask]);

    


    // Filtro por cada status

    const tasksByStatus = {
        'no-seleccion': selectedProjectTasks.filter(t => t.status === 'no-seleccion'),
        'in-progress': selectedProjectTasks.filter(t => t.status === 'in-progress'),
        review:         selectedProjectTasks.filter(t => t.status === 'review'),
        done:           selectedProjectTasks.filter(t => t.status === 'done'),
    };

    // Handler que despacha la acción para cambiar status
    const handleDrop = useCallback(
        (id: string, from: Task['status'], to: Task['status']) => {
        if (from !== to) {
            startUpdateTaskStatus({ id, status: to });
            
        }
        },
        [startUpdateTaskStatus]
    );


    if ( isLoadingTasks || isLoadingProjects || isLoading) {
        return (
            <Grid
            container
            justifyContent="center"
            alignItems="center"
            height="100vh"
            direction="column"
            >
            <CircularProgress color="primary" />
            <Typography
                variant="h6"
                color="textSecondary"
                sx={{ mt: 2 }}
            >
                Cargando proyectos y tareas...
            </Typography>
            </Grid>
        );
    }


    return (
        <>
            <SideBar drawerWidth={240} />
            <Grid container
                sx={{
                    width: { sm: `calc(100% - ${240}px)` },
                    marginLeft: { sm: `${240}px` },
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mb: '1rem',
                }}>
                <ErrorMessage/>
                <Typography
                    variant="h3"
                    sx={{
                        width: '100%',
                        textAlign: 'center',
                        marginTop: '1rem',
                        marginBottom: '1rem',
                        fontWeight: 'bold',
                        color: 'primary.main',
                    }}
                >
                    {selectedProject ? selectedProject.name : 'Seleccione o cree un proyecto'}
                </Typography>
            </Grid>

            <Typography
                variant="body2"
                sx={{
                    width:{sm:`calc(100% - ${ 240 }px)`},
                    marginLeft:{sm:`${ 240 }px`},
                    textAlign: 'center',
                    color: 'text.secondary',
                    mb: '1rem',
                }}
                >
                Hacé clic y arrastrá las tareas para cambiar su estado.
            </Typography>



            <Grid container spacing={1}
                sx={{
                    width:{sm:`calc(100% - ${ 240 }px)`},
                    marginLeft:{sm:`${ 240 }px`},
                    mb: '1rem',
                }}
            
            >
            {STATUS_ORDER.map((status, idx) => (
                <Grid
                    size={{xs:12,sm:6,md:4,lg:3}}
                    key={status}>
                {idx === 0 && <NavBar />}

                <DroppableList
                    status={status}
                    tasks={tasksByStatus[status]}
                    onDrop={handleDrop}
                    color={STATUS_COLORS[status]}
                />
                <TaskModal/>
                </Grid>
            ))}
            </Grid>
        </>
    );
};

// src/pages/DashboardPage.tsx
import { useCallback, useEffect } from 'react';
import Grid from '@mui/material/Grid';
import { NavBar, SideBar, TaskModal } from '../../dashboard';
import { DroppableList } from '../components/DroppableList';

import { Typography } from '@mui/material';
import { useProjectsStore, useTasksStore } from '../../hooks';

import type { Task } from '../../interfaces';
import './DashBoardPage.css';

const STATUS_ORDER: Task['status'][] = [
    'no-seleccion',
    'in-progress',
    'review',
    'done',
];

export const DashboardPage = () => {
    
    // Tomo todas las tareas
    const { selectedTask, selectedProjectTasks, startUpdateTaskStatus, loadTasksByProjectId } = useTasksStore();
    const { selectedProject } = useProjectsStore();
    
    useEffect(() => {
        if (selectedProject?.id) {
            loadTasksByProjectId(selectedProject.id); // carga nuevas tareas
        }        
    }, [ selectedProject, selectedTask ]);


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

    return (
        <>
            <SideBar drawerWidth={220} />
            <Grid container
                sx={{
                    width: { sm: `calc(100% - ${220}px)` },
                    marginLeft: { sm: `${220}px` },
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mb: '1rem',
                }}>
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

            <Grid container spacing={1}
                sx={{
                    width:{sm:`calc(100% - ${ 220 }px)`},
                    marginLeft:{sm:`${ 220 }px`},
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

                />
                <TaskModal/>
                </Grid>
            ))}
            </Grid>
        </>
    );
};

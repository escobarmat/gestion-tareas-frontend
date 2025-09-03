// src/components/DraggableTask.tsx
import type { FC } from 'react';

import { useDrag } from 'react-dnd';
import { CircularProgress, ListItem, Grid, Typography } from '@mui/material';
import type { Task } from '../../interfaces';       
import { TaskCard } from '../';
import {  useTasksStore, useUiStore } from '../../hooks';
import Swal from 'sweetalert2';

interface Props { task: Task; color:string }

export const DraggableTask: FC<Props> = ({ task, color }) => {

    const { startOpenTaskModal } = useUiStore();
    const { isLoading, isLoadingTasks, setActiveTask, startDeletingTask } = useTasksStore();

    const [{ isDragging }, dragRef] = useDrag({
        type: 'TASK',
        item: { id: task.id, status: task.status },
        collect: monitor => ({ isDragging: monitor.isDragging() }),
    });

    const onDeleteTaskCard = async() => {
        const result = await Swal.fire({
            title: '¿Estás seguro?',
            text: `Eliminaras la tarea "${task.name}"`,
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#1976d2',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Sí, eliminar',
            cancelButtonText: 'Cancelar',
        });

        if (!result.isConfirmed) return;
        setActiveTask(task);
        startDeletingTask(task);
    }
    const onEditTaskCard = () => {
        startOpenTaskModal();
        setActiveTask(task);
    };

    return (
        <ListItem
            component="div"
            ref={(node: HTMLDivElement | null) => {dragRef(node)}}
            disablePadding
            sx={{
                opacity: isDragging ? 0.4 : 1,
                cursor: 'move',
                borderLeft: `4px solid ${color}80 `,
                borderTopLeftRadius: '8px',
                borderBottomLeftRadius: '8px',
                mt: 2,
                boxShadow: (theme) => theme.shadows[3],
                minHeight: '100px', // asegura espacio mientras carga
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                
            }}
            >
            {isLoading || isLoadingTasks ? (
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
                        Cargando tarea...
                    </Typography>
                </Grid>
            ) : (
                <TaskCard
                task={task}
                onEdit={onEditTaskCard}
                onDelete={onDeleteTaskCard}
                color={color}
                />
            )}
            </ListItem>

    );
};

// src/components/DroppableList.tsx
import type { FC } from 'react';
import { useState } from 'react';
import { useDrop, type ConnectableElement } from 'react-dnd';
import { Box, Grid, List, Typography, Button } from '@mui/material';
import type { Task } from '../../interfaces';
import { DraggableTask } from './DraggableTask';
import { getStatusLabel } from '../../helpers';
import { useProjectsStore, useUiStore } from '../../hooks';

interface Props {
    status: Task['status'];
    tasks: Task[];
    onDrop: (id: string, from: Task['status'], to: Task['status']) => void;
    color: string;
}

export const DroppableList: FC<Props> = ({
    status, tasks, onDrop, color
}) => {
    const { selectedProject, isEditing } = useProjectsStore();
    const { startOpenTaskModal } = useUiStore();

    const [visibleCount, setVisibleCount] = useState(3);

    const onOpenModal = () => {
        startOpenTaskModal();
    };

    const [{ isOver }, dropRef] = useDrop({
        accept: 'TASK',
        drop: (item: { id: string; status: Task['status'] }) => {
            onDrop(item.id, item.status, status);
        },
        collect: monitor => ({ isOver: monitor.isOver() }),
    });

    const visibleTasks = tasks.slice(0, visibleCount);
    const hasMore = visibleCount < tasks.length;

    return (
        <Box
            ref={(node:ConnectableElement) => {
                dropRef(node);
                // cualquier otra lógica adicional
                }}

            sx={{
                background: isOver ? 'rgba(25,118,210,0.1)' : 'transparent',
                border: `1px dashed ${color}`,
                borderRadius: 1,
                p: 1,
                minHeight: 280,
            }}
        >
            <Grid
                component="div"
                sx={{
                    mt: 2,
                    display: 'flex',
                    justifyContent: 'center',
                    flexWrap: 'wrap',
                    textTransform: 'capitalize',
                    gap: 1,
                    color: 'text.primary'
                }}
            >
                {getStatusLabel(status, onOpenModal, !selectedProject, isEditing)}
            </Grid>

            <List disablePadding>
                {visibleTasks.length === 0 ? (
                    <Grid sx={{ p: 2, textAlign: 'center', width: '100%' }}>
                        <Typography variant="body2" color="text.secondary">
                            No hay tareas en este estado
                        </Typography>
                    </Grid>
                ) : (
                    visibleTasks.map((task) => (
                        <DraggableTask key={task.id} task={task} color={color} />
                    ))
                )}
            </List>

            {hasMore && (
                <Box sx={{ textAlign: 'center', mt: 1 }}>
                    <Button variant="text" onClick={() => setVisibleCount(prev => prev + 3)}>
                        Ver más tareas...
                    </Button>
                </Box>
            )}
        </Box>
    );
};
// src/components/DroppableList.tsx
import type { FC } from 'react';
import { useDrop } from 'react-dnd';
import { Box, Grid, List, Typography } from '@mui/material';
import type { Task } from '../../interfaces';
import { DraggableTask } from './DraggableTask';
import { getStatusLabel } from '../../helpers';
import { useAppDispatch, onClearSelectedTask } from '../../store';
import { useProjectsStore, useUiStore } from '../../hooks';

interface Props {
    status: Task['status'];
    tasks: Task[];
    onDrop: (id: string, from: Task['status'], to: Task['status']) => void;
}

export const DroppableList: FC<Props> = ({
    status, tasks, onDrop
    }) => {

        const dispatch = useAppDispatch();
        const { selectedProject, isEditing } = useProjectsStore();
        const { startOpenTaskModal } = useUiStore();

        const onOpenModal = () =>{
            dispatch(onClearSelectedTask());
            startOpenTaskModal();
        }
        const [{ isOver }, dropRef] = useDrop({
            accept: 'TASK',
            drop: (item: { id: string; status: Task['status'] }) => {
            onDrop(item.id, item.status, status);
            },
            collect: monitor => ({ isOver: monitor.isOver() }),
        });


    return (
        <Box
        ref={(node: HTMLDivElement | null) => {dropRef(node)}}
        sx={{
            background: isOver ? 'rgba(25,118,210,0.1)' : 'transparent',
            border: '1px dashed #1976d2',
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
            gap: 1,              // espacio entre texto y botón
            color: 'text.primary'
        }}
        >
        {getStatusLabel(status, onOpenModal, !selectedProject, isEditing)}

        </Grid>

        <List disablePadding>
            {tasks.length === 0 ? (
                <Grid sx={{ p: 2, textAlign: 'center', width: '100%' }}>
                    <Typography variant="body2" color="text.secondary">
                    No hay tareas en este estado
                    </Typography>
                </Grid>
                ) : (
                tasks.map((task) => (
                    <DraggableTask key={task.id} task={task} />
                ))
            )}

        </List>
        </Box>
    );
};

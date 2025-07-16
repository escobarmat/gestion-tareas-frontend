// src/components/DraggableTask.tsx
import React from 'react';
import { useDrag } from 'react-dnd';
import { Grid, ListItem } from '@mui/material';
import type { Task } from '../../interfaces';       
import { TaskCard } from '../';
import {  useTasksStore, useUiStore } from '../../hooks';

interface Props { task: Task; }

export const DraggableTask: React.FC<Props> = ({ task }) => {

    const { startOpenTaskModal } = useUiStore();
    const { setActiveTask, startDeletingTask, startSavingTask } = useTasksStore();

    const [{ isDragging }, dragRef] = useDrag({
        type: 'TASK',
        item: { id: task.id, status: task.status },
        collect: monitor => ({ isDragging: monitor.isDragging() }),
    });

    const onDeleteTaskCard = () => {
        setActiveTask(task);
        startDeletingTask(task);
    }
    const onEditTaskCard = () => {
        setActiveTask(task);
        startSavingTask(task);
        startOpenTaskModal();
    };

    return (
        <ListItem
        component="div"
        ref={(node: HTMLDivElement | null) => {dragRef(node)}}
        disablePadding
        sx={{
            opacity: isDragging ? 0.4 : 1,
            cursor: 'move',
            borderLeft: '4px solid #9bcedf',
            borderTopLeftRadius: '8px',
            borderBottomLeftRadius: '8px',
            mt:2,
            boxShadow: (theme) => theme.shadows[3],
        }}
        >
            <Grid>
                {/* <ListItemText 
                primary={<strong>{task.name}</strong>} /> */}
                <TaskCard 
                    task={task}
                    onEdit={onEditTaskCard}
                    onDelete={onDeleteTaskCard}
                />
            </Grid>
        </ListItem>
    );
};

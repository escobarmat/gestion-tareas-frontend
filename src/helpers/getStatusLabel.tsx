// src/utils/getStatusLabel.tsx
import AddIcon from '@mui/icons-material/Add';
import { IconButton, Box, Typography } from '@mui/material';
import type { Task } from '../interfaces';
import type { ReactNode } from 'react';



export const getStatusLabel = (
  status: Task['status'],
    onOpenModal: () => void,
  disabled: boolean = false,
  isEditing: boolean,
): ReactNode => {

  const onAddNewTask = () => {
    onOpenModal();
  }
  switch (status) {
    case 'in-progress':
      return <Typography
        
          variant='h4'
        sx={{
          fontWeight:'bold'
        }}
      >En Progreso</Typography>;
    case 'review':
      return <Typography
        
          variant='h4'
        sx={{
          fontWeight:'bold'
        }}
      >En Revisión</Typography>;
    case 'done':
      return <Typography
        
          variant='h4'
        sx={{
          fontWeight:'bold'
        }}
      >Hechas</Typography>;
    case 'no-seleccion':
      return (
        <Box display="flex" alignItems="center" gap={1}>
          <Typography 
            variant='h4'
          sx={{
            fontWeight:'bold'
          }}>Tareas</Typography>
          <IconButton
            size="small"            // <-- ejecuta el callback
            sx={{
              bgcolor: 'success.main',
              color: 'common.white',
              width: 32,
              height: 32,
              '&:hover': { bgcolor: 'success.dark' },
            }}
            aria-label="Agregar nueva tarea"
            disabled={ disabled|| isEditing }
            onClick={onAddNewTask}
          >
            <AddIcon fontSize="small" />
          </IconButton>
        </Box>
      );
    default:
      return <Typography>{status}</Typography>;
  }
};

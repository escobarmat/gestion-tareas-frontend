// src/components/TaskCard.tsx
import {
Card,
CardHeader,
CardContent,
CardActions,
IconButton,
Avatar,
Typography,
List,
ListItem,
Divider,
Box,
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import CommentIcon from '@mui/icons-material/Comment';
import type { Task } from '../../interfaces';
import { Fragment, type FC } from 'react';
import { useProjectsStore } from '../../hooks';

interface Props {
task: Task;
onEdit: (id: string) => void;
onDelete: (id: string) => void;
}

export const TaskCard: FC<Props> = ({ task, onEdit, onDelete }) => {
    
    const { isEditing } = useProjectsStore();

    return(<Card
        elevation={0}
        sx={{
        maxWidth: 320,
        boxShadow: 'none',
        }}
    >
        {/* Encabezado con avatar y botones */}
        <CardHeader
        avatar={
            <Avatar sx={{ bgcolor: 'primary.light' }}>
            {task.createdBy.charAt(0).toUpperCase()}
            </Avatar>
        }
        title={
            <Typography variant="h6" sx={{ textTransform: 'capitalize' }}>
            {task.name}
            </Typography>
        }
        subheader={`Creado por ${task.createdBy}`}
        action={
            <Box
                sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 1
                }}
            >
                <IconButton
                    disabled={isEditing}
                    aria-label="editar" onClick={() => onEdit(task.id)}>
                    <EditIcon />
                </IconButton>
                <IconButton
                    disabled={isEditing}
                    aria-label="eliminar" onClick={() => onDelete(task.id)}>
                    <DeleteIcon />
                </IconButton>
            </Box>

        }
        />

        {/* Contenido: lista de comentarios */}
        <CardContent sx={{ pt: 0 }}>
        <Typography variant="subtitle2" gutterBottom>
            Comentarios
        </Typography>
        <List dense disablePadding>
            {task.comments.length === 0 ? (
            <ListItem>
                <Typography variant="body2" color="text.secondary">
                No hay comentarios
                </Typography>
            </ListItem>
            ) : (
            task.comments.map(({id, text}, index) => (
                <Fragment key={id}>
                {index > 0 && <Divider component="li" />}
                <ListItem>
                    <CommentIcon fontSize="small" sx={{ mr: 1 }} />
                    <Typography variant="body2">{text}</Typography>
                </ListItem>
                </Fragment>
            ))
            )}
        </List>
        </CardContent>

        {/* Acciones adicionales si las necesitás */}
        <CardActions disableSpacing>
        {/* Podrías añadir aquí más botones o información */}
        </CardActions>
    </Card>
)};

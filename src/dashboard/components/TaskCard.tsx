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
TextField,
Button,
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import CommentIcon from '@mui/icons-material/Comment';
import type { Task } from '../../interfaces';
import { Fragment, useEffect, useState, type FC } from 'react';
import { useAuthStore, useProjectsStore, useTasksStore } from '../../hooks';
import Swal from 'sweetalert2';

interface Props {
task: Task;
onEdit: (id: string) => void;
onDelete: (id: string) => void;
}

export const TaskCard: FC<Props> = ({ task, onEdit, onDelete }) => {
    
    const { isEditing, startOnEditing, startCancelEditing } = useProjectsStore();

    const { user } = useAuthStore();

    const { selectedTask, startEditComment, startOnDeleteComment, setActiveTask } = useTasksStore();

    
    const [editingCommentId, setEditingCommentId] = useState<string | null>(null);
    const [editedText, setEditedText] = useState('');

    useEffect(() => {
        startCancelEditing()
        
    }, [task.comments, selectedTask?.comments]);


    const onEditComment = (id:string, text: string) => {
        setActiveTask(task);
        setEditingCommentId(id);
        setEditedText(text);
        startOnEditing()
    }

    const onDeleteComment = async(id:string, text: string) => {
        setActiveTask(task);
        const result = await Swal.fire({
            title: '¿Estás seguro?',
            text: `Eliminaras el comentario`,
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#1976d2',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Sí, eliminar',
            cancelButtonText: 'Cancelar',
        });
        if (!result.isConfirmed) return;
        if(!selectedTask) return;
        startOnDeleteComment(selectedTask?.id, id, text)
    }

    const onSaveEditedComment = () => {

        if (!selectedTask || !editingCommentId) return;
        console.log('paso');
        startEditComment(selectedTask.id, editingCommentId, editedText);
        setEditingCommentId(null);
        setEditedText('');
        startCancelEditing()
    };

    const onCancelEdit = () => {
        setEditingCommentId(null);
        setEditedText('');
        startCancelEditing()
    };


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
            task.comments.map(({ id, text, createdBy }, index) => (
                <Fragment key={id}>
                    {index > 0 && <Divider component="li" />}
                    <ListItem
                    sx={{
                        position: 'relative',
                        '&:hover .comment-actions': {
                        opacity: 1,
                        pointerEvents: 'auto',
                        },
                    }}
                    >
                    {/* Contenido del comentario */}
                    <Box sx={{ display: 'flex', alignItems: 'center', flexGrow: 1 }}>
                    <CommentIcon fontSize="small" sx={{ mr: 1 }} />
                        {editingCommentId === id ? (
                            <Box sx={{ flexGrow: 1 }}>
                            <TextField
                                fullWidth
                                size="small"
                                value={editedText}
                                onChange={(e) => setEditedText(e.target.value)}
                                variant="outlined"
                                autoFocus
                                />
                                <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 1, gap: 1 }}>
                                <Button size="small" variant="contained" onClick={onSaveEditedComment}>
                                    Guardar
                                </Button>
                                <Button size="small" variant="outlined" onClick={onCancelEdit}>
                                    Cancelar
                                </Button>
                                </Box>
                            </Box>
                            ) : (
                            <Typography variant="body2">
                                <Box
                                component="span"
                                color={user?.username === createdBy ? '#1976d2' : 'text.primary'}
                                >
                                <strong>@{createdBy} </strong>
                                </Box>
                                {text}
                            </Typography>
                            )}
                        </Box>

                        {/* Íconos superpuestos */}
                        <Box
                            className="comment-actions"
                            sx={{
                            position: 'absolute',
                            top: 4,
                            right: 4,
                            visibility: (user?.username === createdBy && !editingCommentId) ? 'visible' : 'hidden',
                            gap: 0.5,
                            opacity: 0,
                            pointerEvents: 'none',
                            transition: 'opacity 0.3s ease',
                            backgroundColor: 'background.paper',
                            borderRadius: 1,
                            boxShadow: 1,
                            zIndex: 1,
                            transform: 'scale(0.95)',
                            '&:hover': {
                                transform: 'scale(1)',
                            },
                            '&:hover .comment-actions, &:focus-within .comment-actions': {
                                opacity: 1,
                                pointerEvents: 'auto',
                            }

                        }}
                        >
                        <IconButton 
                            size="small" 
                            aria-label="editar comentario"
                            disabled={isEditing}
                            onClick={()=>onEditComment(id, text)}
                        >
                            <EditIcon fontSize="small" />
                        </IconButton>
                        <IconButton 
                            size="small"   
                            color="error" aria-label="eliminar comentario"
                            disabled={isEditing}
                            onClick={()=>onDeleteComment(id, text)}      
                        >
                            <DeleteIcon fontSize="small" />
                        </IconButton>
                    </Box>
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

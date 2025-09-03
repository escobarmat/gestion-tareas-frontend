// src/components/TaskCard.tsx
import {
Card,
CardHeader,
CardContent,
IconButton,
Avatar,
Typography,
List,
ListItem,
Divider,
Box,
Button,
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import CommentIcon from '@mui/icons-material/Comment';
import type { Task } from '../../interfaces';
import { Fragment, useEffect, useState, type FC } from 'react';
import { useAuthStore, useProjectsStore, useTasksStore } from '../../hooks';
import Swal from 'sweetalert2';
import { CommentEditor } from './CommentEditor';

interface Props {
task: Task;
onEdit: (id: string) => void;
onDelete: (id: string) => void;
color: string;
}

export const TaskCard: FC<Props> = ({ task, onEdit, onDelete, color }) => {
    
    const { isEditing, startOnEditing, startCancelEditing } = useProjectsStore();

    const { user } = useAuthStore();

    const { selectedTask, startEditComment, startOnDeleteComment, setActiveTask, startAddComment } = useTasksStore();

    
    const [editingCommentId, setEditingCommentId] = useState<string | null>(null);
    const [editedText, setEditedText] = useState('');

    const [isAddingComment, setIsAddingComment] = useState(false);

    const [visibleCount, setVisibleCount] = useState(2);


    const [newComment, setNewComment] = useState('');
    const [errorComment, setErrorComment] = useState('');


    useEffect(() => {
        setErrorComment('')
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
        if (editedText.trim().length < 4) {
            setErrorComment('El comentario debe tener mínimo 4 caracteres');
            return;
        }
        if (!selectedTask || !editingCommentId) return;
        startEditComment(selectedTask.id, editingCommentId, editedText);
        setErrorComment('')
        setEditingCommentId(null);
        setEditedText('');
        startCancelEditing()
    };

    const onCancelEdit = () => {
        setErrorComment('')
        setEditingCommentId(null);
        setEditedText('');
        startCancelEditing()
    };

    const onAddComment = () => {
        if (newComment.trim().length < 6) {
            setErrorComment('El comentario debe tener mínimo 6 caracteres');
            return;
        }
        if (!newComment.trim() || !task) return;
        setActiveTask(task);
        startAddComment(task.id, newComment.trim());
        setNewComment('');
        setErrorComment('')
        startCancelEditing();
        setIsAddingComment(false);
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
            <Avatar sx={{ bgcolor: `${color}` }}>
            {task.createdBy.charAt(0).toUpperCase()}
            </Avatar>
        }
        title={
            <Typography variant="h6" sx={{ textTransform: 'capitalize' }}>
            {task.name}
            </Typography>
        }
        subheader={
            task.modifiedBy === 'no-modified'
            ? `Creado por ${task.createdBy}`
            : `Modificado por ${task.modifiedBy}`
        }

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
                    task.comments.slice(0, visibleCount).map(({ id, text, createdBy }, index) => (
                    (id)&&<Fragment key={id}>
                        {index > 0 && <Divider component="li" />}
                        <ListItem
                        sx={{
                            position: 'relative',
                            py: editingCommentId === id ? 0 : 1,
                            px: editingCommentId === id ? 0 : 2,
                            '&:hover .comment-actions': {
                            opacity: 1,
                            pointerEvents: 'auto',
                            },
                        }}
                        >
                        <Box sx={{ display: 'flex', alignItems: 'center', flexGrow: 1 }}>
                            {editingCommentId === id ? (
                            <CommentEditor
                                mode="edit"
                                value={editedText}
                                onChange={(value) => setEditedText(value)}
                                onCancel={onCancelEdit}
                                onSave={onSaveEditedComment}
                                error={errorComment}
                            />
                            ) : (
                            <>
                                <CommentIcon fontSize="small" sx={{ mr: 1 }} />
                                <Typography variant="body2">
                                <Box
                                    component="span"
                                    color={user?.username === createdBy ? '#1976d2' : 'text.primary'}
                                >
                                    <strong>@{createdBy} </strong>
                                </Box>
                                {text}
                                </Typography>
                            </>
                            )}
                        </Box>

                        <Box
                            className="comment-actions"
                            sx={{
                            position: 'absolute',
                            top: 4,
                            right: 4,
                            visibility:
                                user?.username === createdBy && !editingCommentId ? 'visible' : 'hidden',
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
                            },
                            }}
                        >
                            <IconButton
                            size="small"
                            aria-label="editar comentario"
                            disabled={isEditing}
                            onClick={() => {
                                onEditComment(id, text);
                                startOnEditing();
                            }}
                            >
                            <EditIcon fontSize="small" />
                            </IconButton>
                            <IconButton
                            size="small"
                            color="error"
                            aria-label="eliminar comentario"
                            disabled={isEditing}
                            onClick={() => onDeleteComment(id, text)}
                            >
                            <DeleteIcon fontSize="small" />
                            </IconButton>
                        </Box>
                        </ListItem>
                    </Fragment>
                    ))
                )}
            </List>
            {visibleCount < task.comments.length && (
                <Box sx={{ mt: 1, display: 'flex', justifyContent: 'center' }}>
                    <Button
                    variant="text"
                    size="small"
                    onClick={() => setVisibleCount((prev) => prev + 2)}
                    >
                    Leer más...
                    </Button>
                </Box>
            )}

            {!isAddingComment && (
                <Box sx={{ mt: 2, display: 'flex', justifyContent: 'flex-end' }}>
                    <Button
                        variant="outlined"
                        size="small"
                        onClick={() =>{
                            setIsAddingComment(true)
                            startOnEditing();
                        }}
                        disabled={isEditing}
                    >
                        Agregar comentario
                    </Button>
                </Box>
            )}
            {isAddingComment && (
                <CommentEditor
                    mode={'add'}
                    value={newComment}
                    error={errorComment}
                    onCancel={() => {
                        setNewComment('');
                        setIsAddingComment(false);
                        setErrorComment('');
                        startCancelEditing();
                    }}
                    onSave={onAddComment}
                    onChange={(value) => setNewComment(value)}
                />
            )}

        </CardContent>
    </Card>
)};

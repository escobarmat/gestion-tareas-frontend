import { useEffect } from 'react';
import { Button, Dialog, DialogContent, FormControl, FormHelperText, Input, InputLabel, Typography } from '@mui/material';
import Grid from '@mui/material/Grid';
import { SaveOutlined } from "@mui/icons-material";
import { useAuthStore, useForm, useProjectsStore, useTasksStore, useUiStore } from '../../hooks';
import type { Task } from '../../interfaces';

interface TaskForm {
    name: string;
    comments: {id?: string, text: string, createdBy?: string }[];
    formValidations?: {
        name: [(value: string) => boolean, string];
        comments: [(value: { text: string, createdBy: string }[]) => boolean, string];
    };
}



export const TaskModal = () => {

    const {user} = useAuthStore();
    const { isTaskModalOpen, isSaving, startIsSavingTrue, startIsSavingFalse } = useUiStore();
    const {startSavingTask, selectedTask, onClosingTaskModal} = useTasksStore();

    const isEditing = !!selectedTask;
    
    const {selectedProject} = useProjectsStore();
    
    const formValidations = {
        name: [ (value: string) => value.length >= 1, 'El nombre es obligatorio.'] as [(value: string) => boolean, string],
        comments: [
            (value: { text: string }[]) =>
                value.every(c => c.text.trim().length >= 6) &&
                new Set(value.map(c => c.text.trim())).size === value.length,
            'Cada comentario debe tener al menos 6 caracteres y no estar duplicado.'
        ] as [(value: { text: string}[]) => boolean, string],
    };
    
    
    const {
        name, comments, onInputChange, onAddComment, onRemoveComment, onResetForm, nameValid, isFormValid, commentErrors, validateComments, formSubmitted, setformSubmitted
    } = useForm<TaskForm>(  {
        name: selectedTask?.name || '', // Si hay una tarea seleccionada, usar su nombre
        comments: [],
    }, formValidations);
    
    useEffect(() => {
        if (selectedTask) {
            onResetForm({
                name: selectedTask.name,
                comments: [...selectedTask.comments],
            });
        } else {
            onResetForm({
                name: '',
                comments: [{ text: '' }],
            });
        }
    }, [selectedTask]);

    useEffect(() => {
    if (isTaskModalOpen) {
        onResetForm();
    }
    }, [isTaskModalOpen]);

    
    
    const onCloseModal = () => {
        onResetForm();
        setformSubmitted(false);        
        onClosingTaskModal();
    }
    const onSubmitTask = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        startIsSavingTrue()
        setformSubmitted(true);
        const areCommentsValid = validateComments(comments);
        if (!isFormValid || !areCommentsValid){
            startIsSavingFalse();
            return
        }
        const newComments = comments.map(c =>{
            return {
                text:c.text,
                createdBy: user?.username,
            }
        })

        const wasModified =
        name !== selectedTask?.name;

        const modifiedBy = isEditing && wasModified
        ? user?.username ?? 'no-modified'
        : 'no-modified';

        
        const taskFormState: Task = {
            id: isEditing ? selectedTask!.id : '',
            name,
            comments:(selectedTask?.comments)?[...selectedTask.comments,...newComments] : newComments , 
            createdBy: (selectedTask?.createdBy)? selectedTask.createdBy : user?.username || 'Invitado',
            modifiedBy: modifiedBy,
            projectId: selectedProject?.id || '', // Asegúrate de que el proyecto esté definido
            status: isEditing ? selectedTask!.status : 'no-seleccion',
        };
        startSavingTask(taskFormState); 

        onResetForm(); // Reiniciar el formulario después de guardar
        onCloseModal(); // Cerrar el modal después de guardar
        setformSubmitted(false);
        startIsSavingFalse();
    };

    

    return (
        <Dialog 
            open={isTaskModalOpen}
            fullWidth
            onClose={onCloseModal}
            PaperProps={{ sx: { height: 'calc(100vh - 20%)' } }}
            sx={{ 
                overflowY: 'auto',
            }}
        >
            <DialogContent sx={{ 
                backgroundColor: 'white',
                    height:'100%',
                    display: 'flex',
                    alignContent: 'center',
                }}>
                <Grid container>
                    <Typography
                        variant="h4"
                        fontWeight='bold'
                        sx={{
                            width:'100%',
                            margin:'1rem',
                            display: 'flex',
                            justifyContent: 'center',
                            mb:'1.5rem'
                        }}
                    >{(isEditing) ? 'Editar tarea' : 'Nueva tarea'}</Typography>

                    <form
                        onSubmit={onSubmitTask}
                        style={{ width: '100%' }}
                    >
                        <FormControl fullWidth >
                            <InputLabel id="select-label">Título</InputLabel>
                            <Input
                                name="name"
                                value={name}
                                onChange={onInputChange}
                                placeholder="Ingrese título de la tarea"
                                error={!!nameValid && formSubmitted}
                            />
                            <FormHelperText
                                error
                            >{ (!!nameValid && formSubmitted) ? nameValid : '' }</FormHelperText>
                        </FormControl>
                        {comments.map((comment, index) => (
                        <FormControl fullWidth key={index} sx={{ mb: 2, mt: 2 }}>
                            <InputLabel>Comentario #{index + 1}</InputLabel>
                                <Input
                                    name={`comments.${index}.text`}
                                    value={comment.text}
                                    onChange={onInputChange}
                                    error={!!commentErrors[index] && formSubmitted}
                                />
                            <FormHelperText
                                error
                            >{(!!commentErrors[index] && formSubmitted) ? commentErrors[index] : '' }</FormHelperText>
                            <FormHelperText>
                            <Button color="error" size="small" onClick={() => onRemoveComment(index)}>
                                Eliminar
                            </Button>
                            </FormHelperText>
                        </FormControl>
                        ))}
                        <Button variant="outlined" onClick={()=>{
                            onAddComment(user?.username);
                            setformSubmitted(false);
                            }} sx={{ mb: 2 }}>
                            Agregar comentario
                        </Button>
                        <Grid
                            sx={{
                                display:'flex',
                                justifyContent:'end',
                                width:'100%',
                                mr:'2rem',
                                mt:'2rem',
                                mb:'2rem'
                            }}
                        >                        
                            <Button
                                variant="contained"
                                color="primary"
                                type="submit"
                                startIcon={<SaveOutlined />}
                                disabled={ isSaving }
                                >
                                {isSaving ? 'Guardando...' : 'Guardar'}
                            </Button>
                        </Grid>
                    </form>
                </Grid>
            </DialogContent>
        </Dialog>
    );
};


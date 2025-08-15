import { Add } from '@mui/icons-material';
import { ListItem, Input, Button, Grid, Typography, FormHelperText } from '@mui/material';
import { useRef, useState, type FormEvent } from 'react';
import { useAuthStore, useClickOutside, useForm, useProjectsStore, useUiStore } from '../../hooks';
import type { Project } from '../../interfaces';
import { SearchCollaboratingUsers } from './SearchCollaboratingUsers';

interface FormState {
    projectName: string;
    formCollaborators: string[];
}

export const NewProjectItem = () => {

    const formValidations = {
        projectName: [ (value: string) => value.length >= 1, 'El nombre es obligatorio.'] as [(value: string) => boolean, string],
    };
    
    const [showInput, setShowInput] = useState(false);
    const {projectName, onInputChange, projectNameValid, isFormValid, formSubmitted, setformSubmitted, onResetForm, formCollaborators, setCustomValue } = useForm<FormState>({
        projectName: '',
        formCollaborators: [],
    }, formValidations);

    const { startSavingProject, isEditing, startOnEditing, startCancelEditing } = useProjectsStore();
    const { user } = useAuthStore();
    const { startToggleSideBar } = useUiStore();
    
    const formRef = useRef<HTMLFormElement>(null);
    
    useClickOutside(formRef, () => {
        if (!isEditing && !showInput) return;
        setformSubmitted(false);
        setShowInput(false);
        startCancelEditing()
        onResetForm();
    });
    
    const onCreateProject = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setformSubmitted(true)
        if (!projectName.trim()) return;
        if(!isFormValid) return;
        
        startToggleSideBar();
        startCancelEditing();
        startSavingProject({ name: projectName, createdBy: user?.username, collaboratingProyectUsernames: formCollaborators } as Project);
        setShowInput(false);
        onResetForm();
        setformSubmitted(false)

    };

    const onNewProyect = () => {
        setShowInput(true)
        startOnEditing();
    }

    const onCancelNewProyect = () => {
        setShowInput(false);
        startCancelEditing();
    }

    return (
        <ListItem disablePadding sx={{ px: 2, pb:1 }}>
        {showInput ? (
            <form 
                ref={formRef}
            onSubmit={onCreateProject} style={{ width: '100%' }}>
                <Grid
                container alignItems="center" spacing={1}>
                    <Grid  
                        sx={{
                            width:'100%',
                            mt:2,
                        }}
                        size={{}}>
                        <Input
                            sx={{
                                width:'100%'
                            }}
                            placeholder="Nuevo proyecto"
                            name="projectName"
                            value={projectName}
                            onChange={onInputChange}
                            autoFocus
                            error={!!projectNameValid && formSubmitted}
                        />
                        <FormHelperText
                            error
                        >{ (!!projectNameValid && formSubmitted) ? projectNameValid : '' }</FormHelperText>
                    </Grid>
                <SearchCollaboratingUsers
                    collaboratorsUsers={ formCollaborators }
                    onCollaboratorsChange={updatedList => setCustomValue('formCollaborators', updatedList)}
                />
                <Grid 
                    sx={{
                        width:'100%',
                        display:'flex',
                        justifyContent:'space-around'
                    }}
                >
                    <Button type="submit" size="small" variant="contained">
                        Crear
                    </Button>
                    <Button
                        sx={{ 
                            ml: 1,
                            backgroundColor: 'error.main', 
                        }}
                        type="button" size="small" variant="contained" onClick={onCancelNewProyect}>
                        Cancelar
                    </Button>
                </Grid>
            </Grid>
            </form>
        ) : (
            <Grid container alignItems="center" justifyContent="center" sx={{ width: '100%', mb:1 }}>
                <Button
                    onClick={onNewProyect}
                    disabled={isEditing}
                    endIcon={<Add />}
                    sx={{
                        opacity: isEditing ? 0.5 : 1,
                        pointerEvents: isEditing ? 'none' : 'auto',
                        cursor: isEditing ? 'not-allowed' : 'pointer',
                        transition: 'opacity 0.3s ease',
                    }}
                    >
                    <Typography
                        variant="h6"
                        sx={{
                        color: 'primary.main',
                        fontWeight: 'bold',
                        mt: { sm: 3 },
                        }}
                    >
                        Nuevo Proyecto
                    </Typography>
                </Button>


            </Grid>
        )}
        </ListItem>
    );
};
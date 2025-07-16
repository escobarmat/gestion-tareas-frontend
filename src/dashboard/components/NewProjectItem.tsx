import { Add } from '@mui/icons-material';
import { ListItem, IconButton, Input, Button, Grid, Typography, FormHelperText } from '@mui/material';
import { useRef, useState, type FormEvent } from 'react';
import { useAuthStore, useClickOutside, useForm, useProjectsStore, useUiStore } from '../../hooks';
import type { Project } from '../../interfaces';

export const NewProjectItem = () => {

    const formValidations = {
        projectName: [ (value: string) => value.length >= 1, 'El nombre es obligatorio.'] as [(value: string) => boolean, string],
    };
    
    const [showInput, setShowInput] = useState(false);
    const {projectName, onInputChange, projectNameValid, isFormValid, formSubmitted, setformSubmitted, onResetForm } = useForm({
        projectName: ''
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
        startSavingProject({ name: projectName, createdBy: user?.username } as Project);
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
        <ListItem disablePadding sx={{ px: 2, py: 1 }}>
        {showInput ? (
            <form 
                ref={formRef}
            onSubmit={onCreateProject} style={{ width: '100%' }}>
                <Grid container alignItems="center" spacing={1}>
                    <Grid  size={{}}>
                        <Input
                            fullWidth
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
                <Grid >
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
            <Grid container alignItems="center" justifyContent="center" sx={{ width: '100%' }}>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    Nuevo proyecto
                </Typography>
                <IconButton
                    disabled={isEditing}
                    onClick={onNewProyect} sx={{ color: 'text.secondary' }}>
                <Add />
                </IconButton>
            </Grid>
        )}
        </ListItem>
    );
};
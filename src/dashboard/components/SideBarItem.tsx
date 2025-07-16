import { Assignment, DeleteOutline, EditOutlined } from '@mui/icons-material'
import { Button, FormHelperText, Grid, IconButton, Input, ListItem, ListItemButton, ListItemIcon, ListItemText } from '@mui/material'
import { useMemo, useRef, useState } from 'react'
import type { Project } from '../../interfaces'
import { useClickOutside, useForm, useProjectsStore, useUiStore } from '../../hooks'


export const SideBarItem = ({id, name , createdBy }: Project) => {
    
    const [showForm, setShowForm] = useState(false);

    const formValidations = {
        formName: [ (value: string) => value.length >= 1, 'El nombre es obligatorio.'] as [(value: string) => boolean, string],
    };

    const newName = useMemo(() => {
        return name.length > 17
        ? name.substring(0, 17) + '...' 
        : name;
    },[name])

    const { formName, onInputChange, formNameValid, isFormValid, onResetForm, formSubmitted, setformSubmitted } = useForm({
        formName: name,
    }, formValidations);

    const { isEditing, selectedProject, setActiveProject, startDeletingProject, startSavingProject, toggleEditing } = useProjectsStore();

    const { startToggleSideBar } = useUiStore()


    const formRef = useRef<HTMLFormElement>(null);

    useClickOutside(formRef, () => {
        if ( id !== selectedProject?.id ) return;
        if (!isEditing || !showForm) return;
        setShowForm(false);
        setformSubmitted(false)
        onResetForm();
        toggleEditing();        
    });
    
    const onClickOnEditProject = () => {
        if(!isEditing){
            toggleEditing();
            
        }
        setShowForm(!showForm);
        setActiveProject({ id, name, createdBy });
    }
    const onSelectProject = () => {
        setActiveProject({ id, name, createdBy });
        startToggleSideBar();
    }

    const onEditProject = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setformSubmitted(true)
        if(!isFormValid) return;
        startToggleSideBar();
        setShowForm(false);
        toggleEditing();        
        startSavingProject({
            id,
            name: formName,
            createdBy,
        });
    }

    const onDeleteProject = () => {
        setActiveProject({ id, name, createdBy });
        startDeletingProject(id)
    }

    return (
        <ListItem
            disablePadding
                sx={{
                    backgroundColor: selectedProject?.id === id ? 'rgba(25,118,210,0.16)' : 'transparent',
                    borderRadius: 1,
                    transition: 'background-color 0.3s ease'
                }}
        >
            <form 
                ref={formRef}
            onSubmit={ (e) => onEditProject(e) }
                style={{ 
                    display: `${ showForm ? 'flex' : 'none' }`, 
                    width: '100%',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '1rem',
                }}
            >
                <Grid container
                    sx={{ 
                        width: '100%',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: 1,
                    }}                
                >
                    <Input 
                        type="text" 
                        placeholder="Editar Nombre"
                        name="formName"
                        autoFocus
                        value={formName}
                        onChange={ onInputChange }
                        error={!!formNameValid && formSubmitted}
                    />
                    <FormHelperText
                        error
                    >{ (!!formNameValid && formSubmitted) ? formNameValid : '' }
                    </FormHelperText>
                    <Button type="submit">Guardar</Button>
                </Grid>

            </form>
            <ListItemButton
                sx={{
                    display: `${ showForm ? 'none' : 'flex'}`,
                }}
                onClick={ onSelectProject }
            >
                <ListItemIcon>
                    <Assignment/>
                </ListItemIcon>
                <Grid container>
                    <ListItemText
                        primary={ newName }
                    />
                </Grid>
            </ListItemButton>
            {/* <ListItemText
                secondary={ `Creado por: ${ createdBy }` }
                sx={{ textAlign: 'right', flexGrow: 1 }}
            /> */}
            <ListItemButton

                sx={{ 
                    display: `${ showForm ? 'none' : 'flex'}`, 
                    flexDirection: 'column', alignItems: 'center', gap: 1 }}
            >
                <IconButton
                    sx={{ color: 'text.secondary' }}
                    onClick={ onClickOnEditProject }
                    disabled={ isEditing }
                >
                    <EditOutlined />
                </IconButton>
                <IconButton
                    sx={{ color: 'text.secondary' }}
                    onClick={ onDeleteProject }
                    disabled={ isEditing }
                >
                    <DeleteOutline />
                </IconButton>
            </ListItemButton>
        </ListItem>
    )
}

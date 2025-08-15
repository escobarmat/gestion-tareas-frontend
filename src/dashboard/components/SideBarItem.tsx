import { Assignment, DeleteOutline, EditOutlined, ExitToApp } from '@mui/icons-material'
import { Button, FormHelperText, Grid, IconButton, Input, ListItem, ListItemButton, ListItemIcon, ListItemText } from '@mui/material'
import { useMemo, useRef, useState } from 'react'
import type { Project } from '../../interfaces'
import { useAuthStore, useClickOutside, useForm, useProjectsStore, useUiStore } from '../../hooks'
import { SearchCollaboratingUsers } from './SearchCollaboratingUsers'
import Swal from 'sweetalert2'

interface FormState {
    formName: string;
    formcollaboratingProyectUsernames: string[];
}



export const SideBarItem = ({id, name , createdBy, collaboratingProyectUsernames }: Project) => {
    
    const [showForm, setShowForm] = useState(false);

    
    
    const formValidations = {
        formName: [ (value: string) => value.length >= 1, 'El nombre es obligatorio.'] as [(value: string) => boolean, string],
    };
    
    const newName = useMemo(() => {
        return name.length > 23
        ? name.substring(0, 17) + '...' 
        : name;
    },[name])
    
    const { formName, onInputChange, formNameValid, isFormValid, onResetForm, formSubmitted, formcollaboratingProyectUsernames, setformSubmitted, setCustomValue } = useForm<FormState>({
        formName: name,
        formcollaboratingProyectUsernames: collaboratingProyectUsernames ?? [],
    }, formValidations);
    
    const { isEditing, selectedProject, setActiveProject, startDeletingProject, startSavingProject, toggleEditing, isSaving, startExitProject } = useProjectsStore();
    
    const { startToggleSideBar } = useUiStore()
    
    const { user } = useAuthStore();
    
    const isAutor = user?.username === createdBy;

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
        setActiveProject({ id, name, createdBy, collaboratingProyectUsernames });
    }
    const onSelectProject = () => {
        setActiveProject({ id, name, createdBy, collaboratingProyectUsernames });
        startToggleSideBar();
    }

    const onEditProject = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setformSubmitted(true)
        if(!isFormValid) return;
        startToggleSideBar();
        setShowForm(false);
        toggleEditing(); 
        if (createdBy !== user?.username) return;       
        startSavingProject({
            id,
            name: formName,
            createdBy,
            collaboratingProyectUsernames: formcollaboratingProyectUsernames,
        });
    }

    const onDeleteProject = async() => {
        const result = await Swal.fire({
            title: '¿Estás seguro?',
            text: `Eliminaras El proyecto "${name}"`,
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#1976d2',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Sí, eliminar',
            cancelButtonText: 'Cancelar',
        });

        if (!result.isConfirmed) return;
        setActiveProject({ id, name, createdBy, collaboratingProyectUsernames });
        if (createdBy !== user?.username) return;
        startDeletingProject(id)
    }

    const onClickOnExitProject = async() => {
        const result = await Swal.fire({
            title: '¿Estás seguro?',
            text: 'Esta acción te eliminará como colaborador del proyecto.',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#1976d2',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Sí, salir',
            cancelButtonText: 'Cancelar',
        });

        if (!result.isConfirmed) return;

        startExitProject(id);
    }


    return (
        <ListItem
            disablePadding
                sx={{
                    backgroundColor: selectedProject?.id === id ? 'rgba(25,118,210,0.16)' : 'transparent',
                    borderRadius: 1,
                    transition: 'background-color 0.3s ease',
                    margin:0,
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
                        flexDirection:'column',
                        gap: 1,
                    }}                
                >
                    <Input 
                        sx={{
                            width:'100%',
                            margin:2,
                            mr: 2,
                        }}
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
                    <SearchCollaboratingUsers
                        collaboratorsUsers={formcollaboratingProyectUsernames}
                        onCollaboratorsChange={updatedList => setCustomValue('formcollaboratingProyectUsernames', updatedList)}
                    />
                    <Button 
                        type="submit"
                        disabled={ isSaving }
                    >Guardar</Button>
                </Grid>

            </form>
            <ListItemButton
                sx={{
                    display: `${ showForm ? 'none' : 'flex'}`,
                    textAlign:'center'
                }}
                onClick={ onSelectProject }
            >
                <ListItemIcon
                    sx={{
                        mb:4,
                        mt:4,
                    }}
                >
                    <Assignment/>
                </ListItemIcon>
                <Grid
                    sx={{
                        textAlign:'center',
                        width:'100%',
                    }}
                    container>
                    <ListItemText
                        sx={{
                            mb:3,
                            mt:3,
                        }}
                        primary={ newName }
                    />
                </Grid>
            </ListItemButton>
            <ListItemButton
                sx={{ 
                    display: `${showForm ? 'none' : 'flex'}`,
                    flexDirection: 'column', alignItems: 'center', gap: 1 
                }}
            >
                <IconButton sx={{ 
                        display: `${isAutor? 'none': 'flex'}`,
                        mt: 3,
                        mb:3, 
                        color: 'text.secondary' 
                    }} 
                    onClick={onClickOnExitProject} 
                    disabled={isEditing}>
                    <ExitToApp/>
                </IconButton>
                <IconButton sx={{ 
                    display: `${isAutor? 'flex': 'none'}`, 
                    color: 'text.secondary',
                    }} 
                    onClick={onClickOnEditProject} disabled={isEditing}>
                    <EditOutlined />
                </IconButton>
                <IconButton sx={{ 
                    display: `${isAutor? 'flex': 'none'}`,
                    color: 'text.secondary' }} onClick={onDeleteProject} disabled={isEditing}>
                    <DeleteOutline />
                </IconButton>
            </ListItemButton>
        </ListItem>
    )
}

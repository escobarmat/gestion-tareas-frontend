import { Assignment, DeleteOutline, EditOutlined, ExitToApp } from '@mui/icons-material'
import { Button, FormHelperText, Grid, IconButton, Input, ListItem, ListItemButton, ListItemIcon, ListItemText } from '@mui/material'
import { useMemo, useRef, useState, type FormEvent, type MouseEvent } from 'react'
import type { Project } from '../../interfaces'
import { useAuthStore, useClickOutside, useForm, useProjectsStore, useUiStore } from '../../hooks'
import { SearchCollaboratingUsers } from './SearchCollaboratingUsers'
import Swal from 'sweetalert2'

interface FormState {
    formName: string;
    formcollaboratingProyectUsernames: string[];
}

interface SideBarItemProps extends Project {
    handleClick?: (id:string) => void;
}




export const SideBarItem = ({id, name , createdBy, collaboratingProyectUsernames, handleClick }:SideBarItemProps) => {
    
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
    
    const { isEditing, selectedProject, setActiveProject, startDeletingProject, startSavingProject, toggleEditing, isSaving, startExitProject, startCancelEditing } = useProjectsStore();
    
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
    
    const onClickOnEditProject = (e:MouseEvent<HTMLButtonElement>) => {
        e.stopPropagation();
        if(!isEditing){
            toggleEditing();
            
        }
        setShowForm(!showForm);
        setActiveProject({ id, name, createdBy, collaboratingProyectUsernames });
    }
    const onSelectProject = () => {
        setActiveProject({ id, name, createdBy, collaboratingProyectUsernames });
        startToggleSideBar();
        if(!handleClick) return;
        handleClick(id)
    }

    const onEditProject = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setformSubmitted(true)
        if(!isFormValid) return;
        startToggleSideBar();
        setShowForm(false);
        if (createdBy !== user?.username) return;    
        startCancelEditing();   
        startSavingProject({
            id,
            name: formName,
            createdBy,
            collaboratingProyectUsernames: formcollaboratingProyectUsernames,
        });
    }

    const onDeleteProject = async(e:MouseEvent) => {
        e.stopPropagation();
        setActiveProject({ id, name, createdBy, collaboratingProyectUsernames });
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
        if (createdBy !== user?.username) return;
        startDeletingProject(id)
    }

    const onClickOnExitProject = async(e:MouseEvent) => {
        e.stopPropagation();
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
            <Grid
                sx={{
                    display: showForm ? 'flex' : 'none',
                    m: 2,
                    alignItems:'center'
                }}
            >
            <form
                ref={formRef}
                onSubmit={onEditProject}
                style={{ width: '100%' }}
            >
                <Grid container spacing={2} sx={{ width: '100%' }}>
                    <Grid  size={{xs:12}}>
                    <Input
                        fullWidth
                        type="text"
                        placeholder="Editar Nombre"
                        name="formName"
                        autoFocus
                        value={formName}
                        onChange={onInputChange}
                        error={!!formNameValid && formSubmitted}
                    />
                    <FormHelperText error>
                        {formNameValid && formSubmitted ? formNameValid : ''}
                    </FormHelperText>
                    </Grid>

                    <Grid size={{xs:12}}>
                    <SearchCollaboratingUsers
                        collaboratorsUsers={formcollaboratingProyectUsernames}
                        onCollaboratorsChange={(updatedList) =>
                        setCustomValue('formcollaboratingProyectUsernames', updatedList)
                        }
                    />
                    </Grid>

                    <Grid size={{xs:12}}>
                    <Button type="submit" fullWidth disabled={isSaving}>
                        Guardar
                    </Button>
                    </Grid>
                </Grid>
                </form>
            </Grid>
            <Grid
                onClick={ onSelectProject }
                sx={{
                    display: `${ showForm ? 'none' : 'flex'}`,
                    flexDirection:'row',
                    alignContent:'space-around',
                    width:'100%'
                }}
            >
                <ListItemButton
                    sx={{
                        textAlign:'center'
                    }}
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
                                mb:0,
                                mt:0,
                            }}
                            primary={ newName }
                        />
                    </Grid>
                </ListItemButton>
                    <ListItemButton
                        sx={{ 
                            display: `${showForm ? 'none' : 'flex'}`,
                            flexDirection: 'column', alignItems: 'center',
                            justifyContent: 'center', 
                            gap: 1 
                        }}
                    >
                        <IconButton sx={{ 
                                display: `${isAutor? 'none': 'flex'}`,
                                mt: 3,
                                mb:3, 
                                color: 'text.secondary' 
                            }} 
                            onClick={(e) =>onClickOnExitProject(e)} 
                            disabled={isEditing}>
                            <ExitToApp/>
                        </IconButton>
                        <IconButton sx={{ 
                            display: `${isAutor? 'flex': 'none'}`, 
                            color: 'text.secondary',
                            }} 
                            onClick={(e)=>onClickOnEditProject(e)} 
                            disabled={isEditing}>
                            <EditOutlined />
                        </IconButton>
                        <IconButton sx={{ 
                            display: `${isAutor? 'flex': 'none'}`,
                            color: 'text.secondary' }} 
                            onClick={(e)=>onDeleteProject(e)} 
                            disabled={isEditing}>
                            <DeleteOutline />
                        </IconButton>
                    </ListItemButton>
                </Grid>
        </ListItem>
    )
}

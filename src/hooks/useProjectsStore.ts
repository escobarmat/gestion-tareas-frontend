import { v4 as uuidv4 } from 'uuid';
import type { Project, ProjectsState } from "../interfaces";
import { onAddProject, onCancelEditing, onClearSelectedProjectTasks, onClearSelectedTask, onEditing, onLoadTasksByProjectId, onRemoveProject, onSetActiveProject, onSetEditing, onUpdateProject, useAppDispatch, useAppSelector } from '../store';


export const useProjectsStore = () => {

    const dispatch = useAppDispatch();

    const { projects, selectedProject, isEditing } = useAppSelector((state): ProjectsState => state.projects);
    const {  } = useAppSelector((state) => state.auth);

    const setActiveProject = ( project:Project ) => {
        dispatch( onSetActiveProject( project ) );        
        dispatch( onClearSelectedTask() );
        dispatch( onLoadTasksByProjectId(project.id) );
    }

    const startSavingProject = async(project: Project ) => {
        try {
            if( project.id ) {
                // Actualizando
                // await calendarApi.put(`/Projects/${calendarProject.id}`, calendarProject);                       
                dispatch( onUpdateProject( project ) );
                return;
            }
            //Creando
            // const { data } = await calendarApi.post('/Projects', calendarProject);
            const newProyect = { ...project,
                id: uuidv4(),
            }
            dispatch( onSetActiveProject( newProyect ) );
            dispatch( onAddProject( newProyect ) );
            
        } catch (error) {
            console.log(error);
            // Swal.fire('Error al guardar', error.response.data.msg, 'error');            
        }

    }

    const startDeletingProject = async(id: string) => {
        try {
            // await calendarApi.delete(`/Projects/${activeProject.id}`);            
            dispatch(onRemoveProject(id));
            // dispatch(onClearSelectedProject());
            dispatch(onClearSelectedProjectTasks())

        } catch (error) {
            console.log(error);
            // Swal.fire('Error al eliminar', error.response.data.msg, 'error');
            return;
            
        }    
    }

    const startLoadingProjects = async() => {
        try {
            // const { data } = await calendarApi.get('/Projects');
            // dispatch( onLoadProjects(Projects) );           
            
        } catch (error) {
            console.log('Error al cargar Projectos', error);
            console.log(error);
                        
        }
    }
    
    const toggleEditing = () => {
        dispatch( onSetEditing() );
    }

    const startOnEditing = () => {
        dispatch( onEditing() );
    }

    const startCancelEditing = () => {
        dispatch( onCancelEditing() );
    }


    return{
        //*Propiedades
        projects,
        isEditing,
        selectedProject,
        hasProjectSelected: !!selectedProject,

        //* Métodos
        toggleEditing,
        startDeletingProject,
        setActiveProject,
        startSavingProject,
        startLoadingProjects,
        startOnEditing,
        startCancelEditing,
    }
}
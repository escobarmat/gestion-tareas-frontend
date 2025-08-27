import type { Project, ProjectsState } from "../interfaces";
import { clearErrorMessage, onAddProject, onCancelEditing, onClearSelectedProject, onClearSelectedProjectTasks, onClearSelectedTask, onEditing, onLoadProjectsFalse, onLoadProjectsTrue, onLoadprojectsUser, onLoadprojectsUserCollaborators, onLoadTasksByProjectId, onRemoveProject, onRemoveProjectCollaborator, onSavingProjectFalse, onSavingProjectTrue, onSetActiveProject, onSetEditing, onUpdateProject, onUpdateProjectCollaborator, removeCollaboratorProjectById, useAppDispatch, useAppSelector } from '../store';
import { tasksApi } from '../api';
import { setMessage, mapProjectResponseToProject } from '../helpers';

interface ProjectResponse {
    id: string;
    name: string;
    createdBy: {
        _id: string;
        username: string;
    };
    collaborators: {
        _id: string;
        username: string;
    }[];
}

export const useProjectsStore = () => {

    const dispatch = useAppDispatch();

    const { projects, collaboratorsProjects, selectedProject, isEditing, isSaving, isLoadingProjects } = useAppSelector((state): ProjectsState => state.projects);
    const { user } = useAppSelector((state) => state.auth);
    const { tasks } = useAppSelector((state) => state.task);

    const setActiveProject = ( project:Project ) => {
        dispatch( onSetActiveProject( project ) );
        localStorage.setItem('ultimo_proyecto', JSON.stringify(project));
        dispatch( onClearSelectedTask() );
        if(tasks.length !== 0){
            dispatch( onLoadTasksByProjectId(project.id) );
        }
    }

    const startLoadProjectUser = async () => {
        if (!user?.username) return;
        dispatch(onLoadProjectsTrue());
        const rawProject = localStorage.getItem('ultimo_proyecto');
        const lastProject = rawProject ? JSON.parse(rawProject) : null;

        try {
            const { data } = await tasksApi.get(`/project/?username=${user.username}`);

            const { ok, collaboratorsProjects, createdProjects } = data;

            if(!ok){
                setMessage('Error al cargar proyectos', 10000, dispatch);   
            }
            
            if( !createdProjects && !collaboratorsProjects) {
                console.log('No hay proyectos creados por este usuario ni colaboraciones en otros proyectos.');
                dispatch(onLoadprojectsUser([]));
                dispatch(onLoadprojectsUserCollaborators([]));
                dispatch(onLoadProjectsFalse());
                setMessage({msg:'No tiene Proyectos creados', type:'info'}, 5000, dispatch);
                return;
            }else{
                const projectsUser = createdProjects.map(mapProjectResponseToProject);
                const projectsUserCollaborator = collaboratorsProjects.map(mapProjectResponseToProject);

                const allProjects = [...projectsUser, ...projectsUserCollaborator];
                allProjects.find((project) => project.id === lastProject?.id)
                    ? setActiveProject(allProjects.find((project) => project.id === lastProject?.id)!)
                    : setActiveProject(allProjects[0]);
                

                dispatch(onLoadprojectsUser(projectsUser));
                dispatch(onLoadprojectsUserCollaborators(projectsUserCollaborator));
                dispatch(onLoadProjectsFalse());
            }


        }catch (error) {
            console.error('Error al cargar proyectos:', error);
            dispatch(onLoadProjectsFalse());
            setTimeout(() => {
                dispatch(clearErrorMessage());
            }, 10000);
        }


    };


    const startSavingProject = async(projectValue: Project ) => {
        dispatch(onSavingProjectTrue())
        try {
            if(user?.username !== projectValue.createdBy ){
                dispatch(onUpdateProjectCollaborator(projectValue));
                dispatch(onRemoveProjectCollaborator(projectValue.id));
                dispatch(onClearSelectedProject());
            }
            if( projectValue?.id ) {
                // Actualizando
                const { data } = await tasksApi.put(`/project/${projectValue.id}`, projectValue);
                const { projectUpdated }: { projectUpdated: ProjectResponse } = data;
                const updatedProject = {
                    id: projectUpdated.id,
                    name: projectUpdated.name,
                    createdBy: projectUpdated.createdBy.username,
                    collaborators: projectUpdated.collaborators.map((collaborator) => ({
                        username: collaborator.username
                    })),
                };

                if(!data.ok) return;
                setMessage({msg:data.msg, type:'success'}, 5000, dispatch);
                dispatch( onUpdateProject( updatedProject ) );
                dispatch(onSavingProjectFalse());
                return;
            }
            //Creando 
            const { data } = await tasksApi.post('/project/new', projectValue);
            console.log(data);

            const { project }: { project: ProjectResponse } = data;
            console.log(project);
            const newCreatedProject = {
                id: project.id,
                name: project.name,
                createdBy: project.createdBy.username,
                collaborators: project.collaborators.map((collaborator) => ({
                    username: collaborator.username
                })),
            };                        
            dispatch( onSetActiveProject( newCreatedProject ) );
            localStorage.setItem('ultimo_proyecto', JSON.stringify(newCreatedProject));
            dispatch( onAddProject( newCreatedProject ) );
            dispatch(onSavingProjectFalse());
            setMessage({msg:'Proyecto creado correctamente', type:'success'}, 5000, dispatch);

        } catch (error:unknown) {
            console.log(error);
            if((error as any).response?.data?.ok === false){
                setMessage((error as any).response.data.msg, 5000, dispatch);
            }
            dispatch(onSavingProjectFalse());
        }
    }

    const startDeletingProject = async(id: string) => {
        try {
            const { data } = await tasksApi.delete(`/project/${id}`
            );
            if(!data.ok) return;
            setMessage({msg:data.msg, type:'success'}, 5000, dispatch);
            dispatch(onRemoveProject(id));
            dispatch(onClearSelectedProjectTasks())

        } catch (error) {
            console.log(error);
            if((error as any).response?.data?.ok === false){
                setMessage((error as any).response.data.msg, 5000, dispatch);
            }
            return;
            
        }    
    }

    const startExitProject = async (projectId: string) => {
        try {
            const { data } = await tasksApi.delete(`/project/${projectId}/collaborator`);
            if (data.ok) {
                dispatch(removeCollaboratorProjectById(projectId))
                dispatch(onClearSelectedProject());
                dispatch(onClearSelectedProjectTasks());
                setMessage({ msg: data.msg, type: 'success' }, 5000, dispatch);
            }
        } catch (error) {
            console.error(error);
            setMessage('No se pudo salir del proyecto', 5000, dispatch);
        }
    };
    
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
        collaboratorsProjects,
        isEditing,
        selectedProject,
        isSaving,
        hasProjectSelected: !!selectedProject,
        isLoadingProjects,

        //* Métodos
        toggleEditing,
        startDeletingProject,
        setActiveProject,
        startSavingProject,
        startOnEditing,
        startCancelEditing,
        startLoadProjectUser,
        startExitProject,
    }
}
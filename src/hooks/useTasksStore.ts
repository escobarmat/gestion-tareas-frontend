import Swal from "sweetalert2";
import { tasksApi } from "../api";
import { setMessage } from "../helpers";
import type { Task } from "../interfaces";
import { onAddNewTask, onAddTaskComment, onCloseTaskModal, onDeleteTask, onDeleteTaskComment, onLoadingTaskFalse, onLoadingTaskTrue, onLoadTasks, onLoadTasksByProjectId, onSelectedActiveTask, onSelectTask, onUpdateTask, onUpdateTaskComment, onUpdateTaskStatus, useAppDispatch, useAppSelector } from "../store";

interface TaskReturn {
    id: string;
    name: string;
    status: 'no-seleccion'|'in-progress' | 'done'|'review'; // Podés ajustar los estados válidos
    comments: Comment[];
    modifiedBy: string,
    createdBy: string;
    project: ProjectReturn;
}

interface Comment {
    text: string;
    createdBy: UserReturn;
    createdAt: string; // ISO 8601 format
    updatedAt: string;
    id: string;
}

interface UserReturn {
    _id: string;
    username: string;
}
interface ProjectReturn {
    name: string;
    createdBy: string;
    collaborators: string[];
    createdAt: string;
    updatedAt: string;
    id: string;
}


export const useTasksStore = () => {

    const dispatch = useAppDispatch();

    const { tasks, selectedTask, selectedProjectTasks, isLoadingTasks, isLoading } = useAppSelector((state) => state.task);
    const {  } = useAppSelector((state) => state.auth);
    const { projects, collaboratorsProjects, selectedProject } = useAppSelector((state) => state.projects);


    const startLoadTasks = async () => {
        dispatch(onLoadingTaskTrue());
        try {
            if(projects.length === 0 && collaboratorsProjects.length === 0){
                dispatch(onLoadTasks([]));
                dispatch(onLoadTasksByProjectId(''));
                dispatch(onLoadingTaskFalse());
                return;
            }
            const allProjects = [...projects, ...collaboratorsProjects];
            const projectIds = allProjects.map(project => project.id).join(',')

            const { data } = await tasksApi.post('/task', {projectIds});

            const { ok, tasks } = data;            
            
            if(!ok) {
                dispatch(onLoadTasks([]));
                dispatch(onLoadTasksByProjectId(''));

                setMessage('Error al cargar tareas', 10000, dispatch);
                dispatch(onLoadingTaskFalse());
            }
            
            if(!tasks || tasks.length === 0) {
                dispatch(onLoadTasks([]));
                dispatch(onLoadTasksByProjectId(''));
                dispatch(onLoadingTaskFalse());
                return;
            }


            const projectTasks: Task[] = tasks.map((task: Task)  => ({
                id: task.id,
                name: task.name,
                status: task.status,
                createdBy: task.createdBy,
                modifiedBy: task.modifiedBy,
                projectId: task.projectId,
                comments: task.comments.map(comment => ({
                    id: comment.id,
                    text: comment.text,
                    createdBy: comment.createdBy ||'<invitado>',
                }))
            }));
                        

            dispatch(onLoadTasks(projectTasks));
            if(selectedProject?.id){                
                dispatch(onLoadTasksByProjectId(selectedProject.id))
            }
            dispatch(onLoadingTaskFalse());   
        } catch (error) {
            console.error('Error al cargar tareas:', error);
            dispatch(onLoadingTaskFalse());
        }
    };



    const setActiveTask = ( task: Task ) => {
        dispatch( onSelectTask( task.id ) );
    }

    const startSavingTask = async(taskValue: Task ) => {
        console.log(taskValue.id);
        
        
        try {
            if( taskValue.id ) {
                try {
                    // Actualizando
                    const updatedTask = {
                        name: taskValue.name,
                        projectId: taskValue.projectId,
                        createdBy: taskValue.createdBy,
                        modifiedBy: taskValue.modifiedBy,
                        comments: taskValue.comments,
                    }
                    const { data } = await tasksApi.put(`/task/${taskValue.id}`, updatedTask);
                    const { task } = data;                 
                    const returnTask:Task ={ 
                        id: task.id,
                        name: task.name,
                        status: task.status,
                        createdBy: task.createdBy,
                        modifiedBy: task.modifiedBy,
                        projectId: task.projectId,
                        comments: task.comments,
                    }                
                    dispatch( onUpdateTask( returnTask ) );
                    Swal.fire('Tarea actualizada correctamente', task.name, 'success');
                    return;                    
                } catch (error) {
                    console.log(error);
                    setMessage({msg: (error as any).response.data.msg || 'Error al actualizar tarea', type: 'error'}, 5000, dispatch);
                    
                }
                return;
            }
            //Creando
            setMessage({msg:'Creando Tarea...', type:'info'}, 3000, dispatch);
            const { data } = await tasksApi.post('/task/new', taskValue);
            const { task }: { task: TaskReturn } = data;
            
            if(!data.ok) return setMessage({msg: 'Error al crear tarea', type: 'error'}, 5000, dispatch);

            const newTask:Task ={ 
                id: task.id,
                name: task.name,
                status: task.status,
                createdBy: task.createdBy,
                modifiedBy: task.modifiedBy ?? 'no-modified',
                projectId: task.project.id,
                comments: task.comments.map(comment => ({
                    id: comment.id,
                    text: comment.text,
                    createdBy: comment.createdBy?.username||'<invitado>',
                }))
            }
            Swal.fire('Tarea creada correctamente', task.name, 'success');
            dispatch(onSelectedActiveTask(newTask))
            dispatch( onAddNewTask(newTask));
            
        } catch (error) {
            console.log(error);
            setMessage({msg: (error as any).response.data.msg || 'Error al crear tarea', type: 'error'}, 5000, dispatch);
        }

    }

    const startDeletingTask = async(task:Task) => {
        try {
            console.log(task);
            const { data } = await tasksApi.delete(`/task/${task.id}`, { params: { projectId: task.projectId } });
            if(!data.ok) return setMessage({msg: 'Error al eliminar tarea', type: 'error'}, 10000, dispatch);
            Swal.fire(data.msg, task.name, 'success');
            dispatch( onDeleteTask(task.id) );

        } catch (error: unknown) {
            console.log(error);
            setMessage({msg: (error as any).response.data.msg || 'Error al eliminar tarea', type: 'error'}, 10000, dispatch);
            return;
            
        }    
    }

    const startUpdateTaskStatus = async({ id, status: to }: { id: string; status: Task['status'] }) => {
        dispatch( onUpdateTaskStatus({ id, status: to }) );
        const task = tasks.find(t => t.id === id);
        if (!task) return;

        const statusTask = {
            ...task,
            status: to
        }
        try {
            await tasksApi.patch(`/task/${id}/status`, statusTask);
            setMessage({msg: 'Estado de tarea actualizado', type: 'success'}, 5000, dispatch);
        } catch (error) {
            setMessage({msg: (error as any).response.data.msg || 'Error al actualizar estado de la tarea', type: 'error'}, 10000, dispatch);
            // Revertir el cambio en caso de error
            if(!selectedTask) return;
            dispatch( onUpdateTaskStatus({ id, status: selectedTask.status }) );
        }
    }

    const onClosingTaskModal = () => {
        dispatch( onCloseTaskModal() );
    }

    const loadTasksByProjectId = (projectId: string) => {
    // fetch o filtra tareas según el proyecto
        if(tasks.length === 0) return;
        dispatch(onLoadTasksByProjectId(projectId));
    }

    const startEditComment = async(taskId:string, commentId: string, commentText: string) => {
        try {
            const { data } = await tasksApi.patch(`/task/comments/${taskId}/edit`,{ commentId, commentText});
            if(!data.ok){
                return setMessage(data.msg ||'Hubo un error el actualizar el comentario', 5000, dispatch);
            }
            dispatch(onUpdateTaskComment({taskId,commentId, commentText}));
            setMessage({msg:data.msg ||'El comentario se actualizo correctamente.', type:'success'}, 5000, dispatch);
        } catch (error: unknown) {
            setMessage((error as any).response.data.msg ||'Hubo un error el actualizar el comentario', 5000, dispatch);
        }
    }

    const startOnDeleteComment = async(taskId:string, commentId: string, text: string) => {
        try {
            const { data } = await tasksApi.delete(`/task/comments/${taskId}/delete`,{
                params:{ commentId }
            });

            if(!data.ok){
                return setMessage(data.msg ||'Hubo un error el eliminar el comentario', 5000, dispatch);
            }
            dispatch(onDeleteTaskComment({taskId,commentId}));
            Swal.fire(data.msg||'Comentario eliminado correctamente', text, 'success');
            
        } catch (error:unknown) {
            setMessage((error as any).response.data.msg ||'Hubo un error el eliminar el comentario', 5000, dispatch);
        }
    }

    const startAddComment = async(taskId: string, commentText: string) => {
        try {
            const { data } = await tasksApi.patch(`/task/comments/${taskId}/new`, {commentText});
            if(!data.ok){
                return setMessage(data.msg ||'Hubo un error el actualizar el comentario', 5000, dispatch);
            }
            const { comment } = data

            dispatch(onAddTaskComment({taskId, comment}));
            setMessage({msg:data.msg ||'Comentario Agregado correctamente.', type:'success'}, 5000, dispatch);
        } catch (error: unknown) {
            setMessage((error as any).response.data.msg ||'Hubo un error el crear el comentario', 5000, dispatch);
        }
    }


    return{
        //*Propiedades
        tasks,
        selectedTask,
        selectedProjectTasks,
        hasTaskSelected: !!selectedTask,
        isLoadingTasks,
        isLoading,

        //* Métodos
        loadTasksByProjectId,
        startUpdateTaskStatus,
        onClosingTaskModal,
        startDeletingTask,
        setActiveTask,
        startSavingTask,
        startLoadTasks,
        startEditComment,
        startOnDeleteComment,
        startAddComment,
    }
}

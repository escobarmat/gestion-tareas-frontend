import type { Task } from "../interfaces";
import {  onAddNewTask, onCloseTaskModal, onDeleteTask, onLoadTasksByProjectId, onSelectedActiveTask, onSelectTask, onUpdateTask, onUpdateTaskStatus, useAppDispatch, useAppSelector } from "../store";
import { v4 as uuidv4 } from 'uuid';


export const useTasksStore = () => {

    const dispatch = useAppDispatch();

    const { tasks, selectedTask, selectedProjectTasks } = useAppSelector((state) => state.task);
    const {  } = useAppSelector((state) => state.auth);

    const setActiveTask = ( task: Task ) => {
        dispatch( onSelectTask( task.id ) );
    }

    const startSavingTask = async(task: Task ) => {
        
        try {
            if( task.id ) {
                // Actualizando
                // await calendarApi.put(`/Tasks/${calendarTask.id}`, calendarTask);         
                dispatch( onUpdateTask( task ) );
                return;
            }
            //Creando
            // const { data } = await calendarApi.post('/Tasks', calendarTask);
            const newTask ={ ...task,
                id: uuidv4(),
            }
            dispatch(onSelectedActiveTask(newTask))
            dispatch( onAddNewTask(newTask));
            
        } catch (error) {
            console.log(error);
            // Swal.fire('Error al guardar', error.response.data.msg, 'error');            
        }

    }

    const startDeletingTask = async(task:Task) => {
        try {
            // await calendarApi.delete(`/Tasks/${activeTask.id}`);
            dispatch( onDeleteTask(task.id) );

        } catch (error) {
            console.log(error);
            // Swal.fire('Error al eliminar', error.response.data.msg, 'error');
            return;
            
        }    
    }

    const startLoadingTasks = async() => {
        try {
            // const { data } = await calendarApi.get('/Tasks');
            // dispatch( onLoadTasks(Tasks) );           
            
        } catch (error) {
            console.log('Error al cargar Taskos', error);
            console.log(error);
                        
        }
    }

    const startUpdateTaskStatus = ({ id, status: to }: { id: string; status: Task['status'] }) => {
        dispatch( onUpdateTaskStatus({ id, status: to }) );
    }

    const onClosingTaskModal = () => {
        dispatch( onCloseTaskModal() );
    }

    const loadTasksByProjectId = (projectId: string) => {
    // fetch o filtra tareas según el proyecto
        dispatch(onLoadTasksByProjectId(projectId));
    }

    return{
        //*Propiedades
        tasks,
        selectedTask,
        selectedProjectTasks,
        hasTaskSelected: !!selectedTask,

        //* Métodos
        loadTasksByProjectId,
        startUpdateTaskStatus,
        onClosingTaskModal,
        startDeletingTask,
        setActiveTask,
        startSavingTask,
        startLoadingTasks,
    }
}

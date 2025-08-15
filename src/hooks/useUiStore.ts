
import { onClearSelectedTask, onCloseTaskModal, onIsSavingFalse, onIsSavingTrue, onOpenTaskModal, toggleSideBarShow, useAppDispatch, useAppSelector } from "../store";
import type { UiState } from "../interfaces";

export const useUiStore = () => {

    const dispatch = useAppDispatch();

    const {
        isTaskModalOpen, sideBarShow, isSaving
    } = useAppSelector((state: { ui: UiState }) => state.ui);

    const startOpenTaskModal = () => {
        dispatch( onOpenTaskModal() );
        dispatch( onClearSelectedTask());
    };

    const startCloseTaskModal = () => {
        dispatch( onCloseTaskModal() );
    };
    const toggleTaskModal = () => {
        (isTaskModalOpen) 
        ? startCloseTaskModal()
        : startOpenTaskModal();
    }

    const startToggleSideBar = () => {    
        dispatch(toggleSideBarShow());
    }

    const startIsSavingTrue = () => {
        dispatch( onIsSavingTrue() );
    }
    
    const startIsSavingFalse = () => {
        dispatch( onIsSavingFalse() );
    }

    return {
        //*Propiedades
        isTaskModalOpen,
        sideBarShow,
        isSaving,

        //*Métodos
        startOpenTaskModal,
        startCloseTaskModal,
        toggleTaskModal,
        startToggleSideBar,
        startIsSavingTrue,
        startIsSavingFalse,
    };
}
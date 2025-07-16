
import { onCloseTaskModal, onOpenTaskModal, toggleSideBarShow, useAppDispatch, useAppSelector } from "../store";
import type { UiState } from "../interfaces";

export const useUiStore = () => {

    const dispatch = useAppDispatch();

    const {
        isTaskModalOpen, sideBarShow
    } = useAppSelector((state: { ui: UiState }) => state.ui);

    const startOpenTaskModal = () => {
        dispatch( onOpenTaskModal() );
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

    return {
        //*Propiedades
        isTaskModalOpen,
        sideBarShow,

        //*Métodos
        startOpenTaskModal,
        startCloseTaskModal,
        toggleTaskModal,
        startToggleSideBar,
    };
}
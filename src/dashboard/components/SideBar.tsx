import { Box, Divider, Drawer, List, Toolbar, Typography, IconButton, useMediaQuery, Button } from '@mui/material';
import { useAuthStore, useProjectsStore, useUiStore } from "../../hooks";
import { ErrorMessage, NewProjectItem, SearchProjects, SideBarItem } from "../";
import { Close } from '@mui/icons-material';
import { useState } from 'react';

interface Props {
    drawerWidth: number;
}

export const SideBar = ({ drawerWidth }: Props) => {
    const { user } = useAuthStore();
    const { projects, collaboratorsProjects, selectedProject } = useProjectsStore();
    const { sideBarShow, startToggleSideBar } = useUiStore();

    const isMobile = useMediaQuery('(max-width:600px)');

    const [visibleProjectsCount, setVisibleProjectsCount] = useState(5);
    const [visibleCollaboratorsCount, setVisibleCollaboratorsCount] = useState(5);

    const onCloseSideBar = () => {
        startToggleSideBar();
    };

    return (
        <Box
            component="nav"
            sx={{
                width: { xs: '100%', sm: drawerWidth },
                flexShrink: { sm: 0 },
                display: { xs: sideBarShow ? 'block' : 'none', sm: 'block' },
                "& .MuiDrawer-paper": {
                    boxSizing: "border-box",
                    width: { xs: '100%', sm: drawerWidth },
                }
            }}
        >
            <Drawer
                variant={isMobile ? 'temporary' : 'permanent'}
                open={sideBarShow}
                onClose={onCloseSideBar}
                ModalProps={{ keepMounted: true }}
                sx={{
                    '& .MuiDrawer-paper': {
                        boxSizing: 'border-box',
                        width: isMobile ? '100%' : drawerWidth,
                    },
                }}
            >
                <Toolbar
                    sx={{
                        display: { xs: 'flex' },
                        justifyContent: { xs: 'space-between', sm: 'center' },
                        alignItems: { xs: 'center', sm: 'center' },
                    }}
                >
                    <Typography variant="h6" noWrap component="div">
                        {user?.name || 'Usuario'}
                    </Typography>
                    <IconButton sx={{ display: { xs: 'flex', sm: 'none' } }} onClick={onCloseSideBar}>
                        <Close />
                    </IconButton>
                </Toolbar>
                <Divider />
                {/* Proyecto seleccionado */}
                <Typography variant="subtitle2" sx={{ px: 0, pt: 2, textAlign: 'center' }}>
                    Proyecto seleccionado
                </Typography>
                <Box sx={{ px: 0, py: 2 }}>
                    {selectedProject ? (
                        <SideBarItem key={selectedProject.id} {...selectedProject} />
                    ) : (
                        <Typography sx={{ textAlign: 'center', color: 'text.secondary' }}>
                            No hay proyecto seleccionado
                        </Typography>
                    )}
                </Box>

                <SearchProjects />
                {isMobile && <ErrorMessage />}
                <NewProjectItem />

                {/* Proyectos propios */}
                <Typography variant="subtitle2" sx={{ px: 2, mb: 2, pt: 2, textAlign: 'center' }}>Proyectos Creados</Typography>
                <List>
                    {projects.length === 0 && (
                        <Typography sx={{ px: 2, py: 1, mb: 2, textAlign: 'center' }}>
                            No hay proyectos propios que mostrar
                        </Typography>
                    )}

                    {projects.slice().reverse().slice(0, visibleProjectsCount).map((project) => (
                        <SideBarItem key={project.id} {...project} />
                    ))}
                </List>
                {visibleProjectsCount < projects.length && (
                    <Box sx={{ textAlign: 'center', mb: 2 }}>
                        <Button variant="text" onClick={() => setVisibleProjectsCount(prev => prev + 5)}>
                            Cargar más...
                        </Button>
                    </Box>
                )}

                <Divider />

                {/* Proyectos colaborativos */}
                <Typography variant="subtitle2" sx={{ px: 2, mb: 2, pt: 2, textAlign: 'center' }}>Proyectos colaborativos</Typography>
                <List>
                    {collaboratorsProjects.length === 0 && (
                        <Typography sx={{ textAlign: 'center', px: 2, py: 1 }}>
                            No hay proyectos colaborativos
                        </Typography>
                    )}

                    {collaboratorsProjects.slice(0, visibleCollaboratorsCount).map((project) => (
                        <SideBarItem key={project.id} {...project} />
                    ))}
                </List>
                {visibleCollaboratorsCount < collaboratorsProjects.length && (
                    <Box sx={{ textAlign: 'center', mb: 2 }}>
                        <Button variant="text" onClick={() => setVisibleCollaboratorsCount(prev => prev + 5)}>
                            Cargar más...
                        </Button>
                    </Box>
                )}
            </Drawer>
        </Box>
    );
};
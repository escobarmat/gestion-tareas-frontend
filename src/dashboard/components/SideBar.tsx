
import { Box, Divider, Drawer, List, Toolbar, Typography, IconButton, useMediaQuery } from '@mui/material';
import { useAuthStore, useProjectsStore, useUiStore } from "../../hooks";
import { ErrorMessage, NewProjectItem, SideBarItem } from "../";
import { Close } from '@mui/icons-material';

interface Props {
    drawerWidth: number;
}

export const SideBar = ({drawerWidth}: Props) => {

    const { user } = useAuthStore();

    const { projects, collaboratorsProjects } = useProjectsStore();
    const { sideBarShow,startToggleSideBar } = useUiStore();

    const isMobile = useMediaQuery('(max-width:600px)');


    const onCloseSideBar = () => {
        startToggleSideBar();
    }    
    return (
        <Box
            component="nav"
            sx={{
                width: {xs:'100%',sm: drawerWidth},
                flexShrink: {sm: 0},
                display: {xs:(sideBarShow)? 'block': 'none',
                    sm:'block'
                },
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
                ModalProps={{
                keepMounted: true, // Mejora performance en móviles
                }}
                sx={{
                '& .MuiDrawer-paper': {
                    boxSizing: 'border-box',
                    width: isMobile ? '100%' : drawerWidth,
                },
                }}
            >

                <Toolbar
                sx={{
                    display: {xs:'flex'},
                    justifyContent:{xs:'space-between',sm:'center'},
                    alignItems:{xs:'center',sm:'center'},
                }}
                >
                    <Typography
                        variant="h6"
                        noWrap
                        component="div"
                    >
                        { user?.name || 'Usuario' }
                    </Typography>
                    <IconButton
                        sx={{
                            display:{xs:'flex', sm:'none'}
                        }}
                        onClick={onCloseSideBar}
                    >
                        <Close/>
                    </IconButton>
                </Toolbar>
                <Divider/>
                {(isMobile) && (
                    <ErrorMessage/>
                )}
                <NewProjectItem/>
                        <Typography variant="subtitle2" sx={{ px: 2, mb:2, pt: 2, textAlign:'center' }}>Proyectos Creados</Typography>

                <List>
                    {projects.length === 0 && (
                        <Typography sx={{ px: 2, py: 1, mb:2, textAlign:'center' }}>No hay proyectos propios que mostrar</Typography>
                    )}

                    {projects.slice().reverse().map((project) => (
                        <SideBarItem key={project.id} {...project} />
                    ))}

                </List>
                <Divider/>
                <Typography variant="subtitle2" sx={{ px: 2, mb:2, pt: 2, textAlign:'center' }}>Proyectos colaborativos</Typography>
                <List>
                    {collaboratorsProjects.length === 0 && (
                        <Typography sx={{ textAlign:'center', px: 2, py: 1 }}>No hay proyectos colaborativos</Typography>
                    )}

                    {collaboratorsProjects.map((project) => (
                        <SideBarItem key={project.id} {...project} />
                    ))}

                </List>

            </Drawer>

        </Box>
    )
}

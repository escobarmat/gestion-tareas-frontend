
import { Box, Divider, Drawer, List, Toolbar, Typography, IconButton } from '@mui/material';
import { useAuthStore, useProjectsStore, useUiStore } from "../../hooks";
import { NewProjectItem, SideBarItem } from "../";
import { Close } from '@mui/icons-material';

interface Props {
    drawerWidth: number;
}

export const SideBar = ({drawerWidth}: Props) => {

    const { user } = useAuthStore();

    const { projects } = useProjectsStore();
    const { sideBarShow,startToggleSideBar } = useUiStore();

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
                variant="permanent"
                open
                sx={{
                    display: {xs:"block"},
                    "& .MuiDrawer-paper": {
                        boxSizing: "border-box",
                        width: drawerWidth,
                    }
                }}
            >
                <Toolbar
                sx={{
                    display: {xs:'flex', sm:'block'},
                    justifyContent:{xs:'space-between'},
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
                <NewProjectItem/>

                <List>
                    {
                        projects.map( project => (
                            <SideBarItem
                            key={project.id} { ...project }/>
                        ))
                    }
                </List>

            </Drawer>

        </Box>
    )
}

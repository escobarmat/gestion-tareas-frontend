import { AppBar, Grid, IconButton, Toolbar, Typography } from "@mui/material"
import { LogoutOutlined, MenuOutlined } from "@mui/icons-material"
import { useAuthStore, useUiStore } from "../../hooks"
export const NavBar = ({drawerWidth=240}) => {

    const { startToggleSideBar } = useUiStore();
    
    const { startLogout } = useAuthStore();

    const ShowSideBar = () => {        
        startToggleSideBar();
    }

    const onLogout = () => {
        startLogout();
    }

    return (
        <AppBar
            position="fixed"
            sx={{
                width:{sm:`calc(100% - ${ drawerWidth }px)`},
                ml:{sm:`${drawerWidth}px`},
            }}
        >
            <Toolbar>
                <IconButton
                    color="inherit"
                    edge="start"
                    sx={{
                        mr: 2,
                        display: {
                            sm:"none"
                        }
                    }}
                    onClick={ShowSideBar}
                >
                    <MenuOutlined/>
                </IconButton>
                <Grid
                    container
                    alignItems="center"
                    width="100%"
                    direction="row"
                    justifyContent="space-between"
                >
                    <Typography
                        variant="h6"
                        noWrap
                        component="div"
                    >
                    Manejo De Tareas</Typography>
                    <IconButton
                        color="error"
                        onClick={onLogout}
                    >
                        <LogoutOutlined/>
                    </IconButton>
                </Grid>
            </Toolbar>
        </AppBar>
    )
}
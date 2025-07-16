import type { ReactNode } from "react";
import { ThemeProvider } from "@emotion/react"
import { CssBaseline } from "@mui/material"
import { theme } from "./theme"

interface AppThemeProps {
    children: ReactNode;
}



export const AppTheme = ({children}:AppThemeProps) => {
    return (
        <ThemeProvider theme={theme}>
            <CssBaseline/>
                {children}
        </ThemeProvider>
    )
}
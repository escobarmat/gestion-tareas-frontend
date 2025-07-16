import { BrowserRouter } from "react-router-dom"
import { AppRouter } from "./routes/AppRouter"
import { DndProvider } from "react-dnd"
import { HTML5Backend } from "react-dnd-html5-backend"


export const TaskManagementApp = () => {
  return (
    <DndProvider backend={HTML5Backend}>
      <BrowserRouter>
        <AppRouter/>
      </BrowserRouter>        
    </DndProvider>
  )
}

import { Box, Button, FormHelperText, TextField } from "@mui/material";
import type { FC } from "react";

interface CommentEditorProps {
    mode: 'add' | 'edit';
    value: string;
    error?: string;
    onChange: (value: string) => void;
    onSave: () => void;
    onCancel: () => void;
}


export const CommentEditor: FC<CommentEditorProps> = ({ mode, value, error, onChange, onSave, onCancel }) => (
    <Box sx={{ mt: 2, ml:0 }}>
        <TextField
        fullWidth
        size="small"
        label={mode === 'add' ? 'Nuevo comentario' : 'Editar comentario'}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        variant="outlined"
        autoFocus
        />
        <FormHelperText error>{error}</FormHelperText>
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 1, gap: 1 }}>
        <Button variant="contained" size="small" onClick={onSave}>
            Guardar
        </Button>
        <Button variant="outlined" size="small" onClick={onCancel}>
            Cancelar
        </Button>
        </Box>
    </Box>
);
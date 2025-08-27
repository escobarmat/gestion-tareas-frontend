import { Search } from '@mui/icons-material';
import { Box, Input, Typography } from '@mui/material';
import { useEffect, useMemo, useState, type ChangeEvent } from 'react';
import { useProjectsStore } from '../../hooks';
import type { Project } from '../../interfaces';

export const SearchProjects = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [searchResults, setSearchResults] = useState<Project[]>([]);

    const { isEditing ,projects, collaboratorsProjects, setActiveProject } = useProjectsStore();
    
    const allProjects = useMemo(() => {
        return [...projects, ...collaboratorsProjects];
    }, [projects, collaboratorsProjects]); 


    const onSearchChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setSearchTerm(e.target.value);
    };

    useEffect(() => {
        if (searchTerm.length < 2) {
            setSearchResults([]);
            return;
        }

        const filtered = allProjects.filter(p =>
            p.name.toLowerCase().includes(searchTerm.toLowerCase())
        );

        setSearchResults(filtered);
    }, [searchTerm, allProjects]);

    const onAddToSelectedProjects = (projectId: string) => {
            const proyectSelected = allProjects.find(project => project.id === projectId)
            if(!proyectSelected) return;
            setActiveProject(proyectSelected);
            setSearchTerm('');

    };



    return (
        <Box sx={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 2 }}>
            {/* Proyectos seleccionados */}

            {/* Buscador */}
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <Search sx={{ mr: 1 }} />
                <Input
                    placeholder="Buscar proyectos por nombre..."
                    value={searchTerm}
                    onChange={onSearchChange}
                    fullWidth
                    disabled={isEditing}
                />
            </Box>

            {/* Resultados */}
            <Box>
                {searchTerm.length >= 2 && searchResults.length === 0 && (
                    <Typography sx={{ textAlign: 'center', mt: 1 }} color="text.secondary">
                        No se encontraron proyectos con ese nombre.
                    </Typography>
                )}

                {searchResults.map(project => (
                    <Box
                        key={project.id}
                        onClick={() => onAddToSelectedProjects(project.id)}
                        sx={{
                        p: 1,
                        border: '1px solid #ccc',
                        borderRadius: 1,
                        mb: 1,
                        cursor: 'pointer',
                        transition: 'background-color 0.2s',
                        '&:hover': {
                            backgroundColor: '#f5f5f5',
                        },
                        textAlign: 'center',
                        }}
                    >
                        <Typography sx={{ fontWeight: 'bold' }}>
                        {project.name}
                        </Typography>
                        <Typography sx={{ fontSize: 14, color: 'text.secondary' }}>
                        Creado por: {project.createdBy}
                        </Typography>
                    </Box>
                ))}
            </Box>
        </Box>
    );
};
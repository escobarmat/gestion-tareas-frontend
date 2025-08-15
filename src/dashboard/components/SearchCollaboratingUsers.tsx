import { Cancel, Search } from '@mui/icons-material';
import { Box, Button, Input, Typography } from '@mui/material';
import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import { useAuthStore } from '../../hooks';
import type { User } from '../../interfaces';

interface Props {
    collaboratorsUsers: string[];
    onCollaboratorsChange?: (usernames: string[]) => void;
}


export const SearchCollaboratingUsers = ({ collaboratorsUsers, onCollaboratorsChange }: Props) => {

    const [searchTerm, setSearchTerm] = useState('');

    const [searchUsers, setSearchUsers] = useState<User[]>([]);

    const [collaborators, setCollaborators] = useState<string[]>([]);

    const [isSearching, setIsSearching] = useState(false);


    const { user, startSearchUserUsername } = useAuthStore();


    const timeoutRef = useRef<number | null>(null);

    const onSearchChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setSearchTerm(e.target.value);
    };

    useEffect(() => {
        setCollaborators(collaboratorsUsers ?? []);
    }, [collaboratorsUsers]);



    useEffect(() => {
        if (searchTerm.length < 2) {
            setSearchUsers([]);
            return;
        }

        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
        }

        timeoutRef.current = window.setTimeout(async () => {
            setIsSearching(true);
            const usersMatched = await startSearchUserUsername(searchTerm);
            setIsSearching(false);
            if (usersMatched.length > 0) {
            setSearchUsers(
                usersMatched.filter(u => 
                u.username !== user?.username && !collaborators.includes(u.username)
                )
            );
            } else {
                setSearchUsers([]);
            }
        }, 500);

        return () => {
            if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
            }
        };
    }, [searchTerm]);


    const onAddToCollaborators = (username: string) => {
        if(username=== user?.username) return;
        if (!collaborators.includes(username)) {
            const updated = [...collaborators, username];
            setCollaborators(updated);
            onCollaboratorsChange?.(updated);
            setSearchTerm('');
        }
    };

    const onDeleteCollaborator = (username: string) => {
        const updated = collaborators.filter(user => user !== username);
        setCollaborators(updated);
        onCollaboratorsChange?.(updated);
    };

    return (
        <Box
        sx={{
            width: '100%',
            pr: 2,
            mr: 1,
            display: 'flex',
            flexDirection: 'column',
            gap: 2,
        }}
        >
        {/* Colaboradores seleccionados */}
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                {collaborators.map(username => (
                <Button
                    key={username}
                    variant="outlined"
                    endIcon={<Cancel onClick={() => onDeleteCollaborator(username)} />}
                >
                    {username}
                </Button>
                ))}
            </Box>

            {/* Buscador */}
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <Search sx={{ mr: 1 }} />
                <Input
                placeholder="Agregar colaboradores..."
                value={searchTerm}
                onChange={onSearchChange}
                fullWidth
                />
            </Box>

            {/* Resultados */}
            <Box>
                {isSearching && (
                    <Typography sx={{ textAlign: 'center', mt: 1 }} color="text.secondary">
                        Buscando usuarios...
                    </Typography>

                )}

                {!isSearching && searchTerm.length >= 2 && searchUsers.length === 0 && (
                    <Typography sx={{ textAlign: 'center', mt: 1 }} color="text.secondary">
                        No se encontraron usuarios con ese nombre.
                    </Typography>
                )}

                { searchUsers.map(user => (
                <Box
                    key={user.id}
                    onClick={() => onAddToCollaborators(user.username)}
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
                    <Typography sx={{ textTransform: 'uppercase', fontWeight: 'bold' }}>
                    @{user.username}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                    {user.name}
                    </Typography>
                </Box>
                ))}
            </Box>
        </Box>
    );
};
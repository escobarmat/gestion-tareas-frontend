import type { Project } from "../interfaces";

interface ProjectResponse {
    id: string;
    name: string;
    createdAt: string;
    createdBy: {
        _id: string;
        name: string;
        email: string;
        username: string;
        role: string;
        isGoogleAuthenticated: boolean;
        createdAt: string;
    };
    collaborators: Array<{
        _id: string;
        name: string;
        email: string;
        username: string;
        role: string;
        isGoogleAuthenticated: boolean;
        createdAt: string;
    }>;
}


export const mapProjectResponseToProject = (project: ProjectResponse): Project => ({
    id: project.id,
    name: project.name,
    createdBy: project.createdBy.username,
    collaboratingProyectUsernames: project.collaborators.map(c => c.username),
});


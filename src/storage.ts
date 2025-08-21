import { Task, Project } from './types.js';

const STORAGE_KEYS = {
    TASKS: 'linear-clone-tasks',
    PROJECTS: 'linear-clone-projects',
} as const;

export class StorageService {
    static saveTasks(tasks: Task[]): void {
        try {
            localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(tasks));
        } catch (error) {
            console.error('Failed to save tasks:', error);
        }
    }

    static loadTasks(): Task[] {
        try {
            const stored = localStorage.getItem(STORAGE_KEYS.TASKS);
            if (!stored) return [];
            
            const tasks = JSON.parse(stored) as Task[];
            return tasks.map(task => ({
                ...task,
                createdAt: new Date(task.createdAt),
                updatedAt: new Date(task.updatedAt)
            }));
        } catch (error) {
            console.error('Failed to load tasks:', error);
            return [];
        }
    }

    static saveProjects(projects: Project[]): void {
        try {
            localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(projects));
        } catch (error) {
            console.error('Failed to save projects:', error);
        }
    }

    static loadProjects(): Project[] {
        try {
            const stored = localStorage.getItem(STORAGE_KEYS.PROJECTS);
            if (!stored) return this.getDefaultProjects();
            
            const projects = JSON.parse(stored) as Project[];
            return projects.map(project => ({
                ...project,
                createdAt: new Date(project.createdAt)
            }));
        } catch (error) {
            console.error('Failed to load projects:', error);
            return this.getDefaultProjects();
        }
    }

    private static getDefaultProjects(): Project[] {
        return [
            {
                id: 'general',
                name: 'General',
                description: 'General tasks and issues',
                color: '#6bcf7f',
                createdAt: new Date()
            }
        ];
    }

    static clearAll(): void {
        localStorage.removeItem(STORAGE_KEYS.TASKS);
        localStorage.removeItem(STORAGE_KEYS.PROJECTS);
    }
}
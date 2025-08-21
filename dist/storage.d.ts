import { Task, Project } from './types.js';
export declare class StorageService {
    static saveTasks(tasks: Task[]): void;
    static loadTasks(): Task[];
    static saveProjects(projects: Project[]): void;
    static loadProjects(): Project[];
    private static getDefaultProjects;
    static clearAll(): void;
}

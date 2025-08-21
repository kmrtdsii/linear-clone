export type TaskStatus = 'backlog' | 'todo' | 'in-progress' | 'done';
export type TaskPriority = 'low' | 'medium' | 'high';

export interface Task {
    id: string;
    title: string;
    description: string;
    status: TaskStatus;
    priority: TaskPriority;
    projectId: string;
    createdAt: Date;
    updatedAt: Date;
}

export interface Project {
    id: string;
    name: string;
    description: string;
    color: string;
    createdAt: Date;
}

export interface TaskFilters {
    search?: string;
    status?: TaskStatus | 'all';
    project?: string;
    priority?: TaskPriority;
}

export interface AppState {
    tasks: Task[];
    projects: Project[];
    currentView: string;
    filters: TaskFilters;
}
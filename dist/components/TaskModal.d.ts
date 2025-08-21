import { Task, TaskStatus, Project } from '../types.js';
export declare class TaskModal {
    private modal;
    private form;
    private onSave;
    private onCancel;
    private currentTask;
    private projects;
    constructor(onSave: (task: Task) => void, onCancel: () => void, projects: Project[]);
    private setupEventListeners;
    openForNew(defaultStatus?: TaskStatus): void;
    openForEdit(task: Task): void;
    private populateForm;
    private resetForm;
    private handleSubmit;
    private showError;
    private show;
    private close;
    private isOpen;
    updateProjects(projects: Project[]): void;
    private updateProjectOptions;
    private get titleInput();
    private get descriptionInput();
    private get statusSelect();
    private get prioritySelect();
    private get projectSelect();
}

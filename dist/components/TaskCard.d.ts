import { Task } from '../types.js';
export declare class TaskCard {
    private task;
    private element;
    private onEdit;
    private onStatusChange;
    constructor(task: Task, onEdit: (task: Task) => void, onStatusChange: (taskId: string, newStatus: Task['status']) => void);
    private createElement;
    private getCardHTML;
    private setupEventListeners;
    private enableInlineEdit;
    updateTask(task: Task): void;
    private updateCard;
    getElement(): HTMLElement;
    getTask(): Task;
}

import { Task } from '../types.js';
import { formatDate, getTaskId, escapeHtml, truncateText } from '../utils.js';

export class TaskCard {
    private task: Task;
    private element: HTMLElement;
    private onEdit: (task: Task) => void;
    private onStatusChange: (taskId: string, newStatus: Task['status']) => void;

    constructor(
        task: Task,
        onEdit: (task: Task) => void,
        onStatusChange: (taskId: string, newStatus: Task['status']) => void
    ) {
        this.task = task;
        this.onEdit = onEdit;
        this.onStatusChange = onStatusChange;
        this.element = this.createElement();
        this.setupEventListeners();
    }

    private createElement(): HTMLElement {
        const card = document.createElement('div');
        card.className = 'task-card';
        card.draggable = true;
        card.dataset.taskId = this.task.id;
        card.innerHTML = this.getCardHTML();
        return card;
    }

    private getCardHTML(): string {
        const taskId = getTaskId(this.task.id, this.task.status);
        const priorityClass = `priority-${this.task.priority}`;
        const description = this.task.description ? 
            escapeHtml(truncateText(this.task.description, 100)) : '';

        return `
            <div class="task-header">
                <span class="task-id">${escapeHtml(taskId)}</span>
                <div class="priority-badge ${priorityClass}"></div>
            </div>
            <h4 class="task-title">${escapeHtml(this.task.title)}</h4>
            ${description ? `<p class="task-description">${description}</p>` : ''}
            <div class="task-meta">
                <span class="project-tag">${escapeHtml(this.task.projectId)}</span>
                <span class="task-date">${formatDate(this.task.updatedAt)}</span>
            </div>
        `;
    }

    private setupEventListeners(): void {
        // Click to edit
        this.element.addEventListener('click', (e) => {
            e.stopPropagation();
            this.onEdit(this.task);
        });

        // Drag start
        this.element.addEventListener('dragstart', (e) => {
            if (e.dataTransfer) {
                e.dataTransfer.setData('text/plain', this.task.id);
                e.dataTransfer.effectAllowed = 'move';
            }
            this.element.classList.add('dragging');
        });

        // Drag end
        this.element.addEventListener('dragend', () => {
            this.element.classList.remove('dragging');
        });

        // Double click to quick edit title
        this.element.addEventListener('dblclick', (e) => {
            e.stopPropagation();
            this.enableInlineEdit();
        });
    }

    private enableInlineEdit(): void {
        const titleElement = this.element.querySelector('.task-title') as HTMLElement;
        if (!titleElement) return;

        const currentTitle = this.task.title;
        const input = document.createElement('input');
        input.type = 'text';
        input.value = currentTitle;
        input.className = 'task-title-edit';
        input.style.cssText = `
            background: var(--color-bg-secondary);
            border: 1px solid var(--color-accent);
            color: var(--color-text-primary);
            padding: 4px 6px;
            border-radius: 3px;
            font-size: 14px;
            font-weight: 500;
            width: 100%;
            outline: none;
        `;

        titleElement.replaceWith(input);
        input.focus();
        input.select();

        const saveEdit = () => {
            const newTitle = input.value.trim();
            if (newTitle && newTitle !== currentTitle) {
                this.task.title = newTitle;
                this.task.updatedAt = new Date();
                this.updateCard();
                this.onStatusChange(this.task.id, this.task.status); // Trigger save
            } else {
                // Revert
                const newTitleElement = document.createElement('h4');
                newTitleElement.className = 'task-title';
                newTitleElement.textContent = currentTitle;
                input.replaceWith(newTitleElement);
            }
        };

        input.addEventListener('blur', saveEdit);
        input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                saveEdit();
            } else if (e.key === 'Escape') {
                const newTitleElement = document.createElement('h4');
                newTitleElement.className = 'task-title';
                newTitleElement.textContent = currentTitle;
                input.replaceWith(newTitleElement);
            }
        });
    }

    public updateTask(task: Task): void {
        this.task = task;
        this.updateCard();
    }

    private updateCard(): void {
        this.element.innerHTML = this.getCardHTML();
    }

    public getElement(): HTMLElement {
        return this.element;
    }

    public getTask(): Task {
        return this.task;
    }
}
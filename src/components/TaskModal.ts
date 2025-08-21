import { Task, TaskStatus, TaskPriority, Project } from '../types.js';
import { generateId } from '../utils.js';

export class TaskModal {
    private modal: HTMLElement;
    private form: HTMLFormElement;
    private onSave: (task: Task) => void;
    private onCancel: () => void;
    private currentTask: Task | null = null;
    private projects: Project[];

    constructor(onSave: (task: Task) => void, onCancel: () => void, projects: Project[]) {
        this.onSave = onSave;
        this.onCancel = onCancel;
        this.projects = projects;
        this.modal = document.getElementById('task-modal') as HTMLElement;
        this.form = document.getElementById('task-form') as HTMLFormElement;
        this.setupEventListeners();
        this.updateProjectOptions();
    }

    private setupEventListeners(): void {
        // Close modal events
        const closeBtn = document.getElementById('close-modal');
        const cancelBtn = document.getElementById('cancel-btn');
        
        closeBtn?.addEventListener('click', () => this.close());
        cancelBtn?.addEventListener('click', () => this.close());
        
        // Close on backdrop click
        this.modal.addEventListener('click', (e) => {
            if (e.target === this.modal) {
                this.close();
            }
        });

        // Close on Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.isOpen()) {
                this.close();
            }
        });

        // Form submission
        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleSubmit();
        });

        // Auto-resize description textarea
        const descriptionTextarea = document.getElementById('task-description') as HTMLTextAreaElement;
        if (descriptionTextarea) {
            descriptionTextarea.addEventListener('input', () => {
                descriptionTextarea.style.height = 'auto';
                descriptionTextarea.style.height = descriptionTextarea.scrollHeight + 'px';
            });
        }
    }

    public openForNew(defaultStatus: TaskStatus = 'todo'): void {
        this.currentTask = null;
        this.resetForm();
        
        // Set default values
        (document.getElementById('task-status') as HTMLSelectElement).value = defaultStatus;
        (document.getElementById('task-priority') as HTMLSelectElement).value = 'medium';
        (document.getElementById('task-project') as HTMLSelectElement).value = 'general';
        
        // Update modal title and button
        (document.getElementById('modal-title') as HTMLElement).textContent = 'New Issue';
        (this.form.querySelector('button[type="submit"]') as HTMLButtonElement).textContent = 'Create Issue';
        
        this.show();
        
        // Focus on title input
        setTimeout(() => {
            (document.getElementById('task-title') as HTMLInputElement)?.focus();
        }, 100);
    }

    public openForEdit(task: Task): void {
        this.currentTask = task;
        this.populateForm(task);
        
        // Update modal title and button
        (document.getElementById('modal-title') as HTMLElement).textContent = 'Edit Issue';
        (this.form.querySelector('button[type="submit"]') as HTMLButtonElement).textContent = 'Save Changes';
        
        this.show();
        
        // Focus on title input and select text
        setTimeout(() => {
            const titleInput = document.getElementById('task-title') as HTMLInputElement;
            titleInput?.focus();
            titleInput?.select();
        }, 100);
    }

    private populateForm(task: Task): void {
        (document.getElementById('task-title') as HTMLInputElement).value = task.title;
        (document.getElementById('task-description') as HTMLTextAreaElement).value = task.description;
        (document.getElementById('task-status') as HTMLSelectElement).value = task.status;
        (document.getElementById('task-priority') as HTMLSelectElement).value = task.priority;
        (document.getElementById('task-project') as HTMLSelectElement).value = task.projectId;
    }

    private resetForm(): void {
        this.form.reset();
        
        // Reset textarea height
        const descriptionTextarea = document.getElementById('task-description') as HTMLTextAreaElement;
        if (descriptionTextarea) {
            descriptionTextarea.style.height = 'auto';
        }
    }

    private handleSubmit(): void {
        const formData = new FormData(this.form);
        const title = (formData.get('title') as string)?.trim();
        const description = (formData.get('description') as string)?.trim() || '';
        const status = formData.get('status') as TaskStatus;
        const priority = formData.get('priority') as TaskPriority;
        const projectId = formData.get('project') as string;

        // Validation
        if (!title) {
            this.showError('Title is required');
            return;
        }

        if (title.length > 200) {
            this.showError('Title must be less than 200 characters');
            return;
        }

        if (description.length > 1000) {
            this.showError('Description must be less than 1000 characters');
            return;
        }

        // Create or update task
        const now = new Date();
        const task: Task = this.currentTask ? {
            ...this.currentTask,
            title,
            description,
            status,
            priority,
            projectId,
            updatedAt: now
        } : {
            id: generateId(),
            title,
            description,
            status,
            priority,
            projectId,
            createdAt: now,
            updatedAt: now
        };

        this.onSave(task);
        this.close();
    }

    private showError(message: string): void {
        // Remove existing error
        const existingError = this.modal.querySelector('.error-message');
        existingError?.remove();

        // Create error element
        const errorEl = document.createElement('div');
        errorEl.className = 'error-message';
        errorEl.style.cssText = `
            color: var(--color-danger);
            font-size: 14px;
            padding: 8px 12px;
            background: rgba(218, 54, 51, 0.1);
            border: 1px solid var(--color-danger);
            border-radius: var(--border-radius);
            margin-bottom: 16px;
        `;
        errorEl.textContent = message;

        // Insert before form
        const modalBody = this.modal.querySelector('.modal-body') as HTMLElement;
        modalBody.insertBefore(errorEl, this.form);

        // Auto-remove after 5 seconds
        setTimeout(() => {
            errorEl.remove();
        }, 5000);
    }

    private show(): void {
        this.modal.classList.add('show');
        document.body.style.overflow = 'hidden';
    }

    private close(): void {
        this.modal.classList.remove('show');
        document.body.style.overflow = '';
        this.onCancel();
    }

    private isOpen(): boolean {
        return this.modal.classList.contains('show');
    }

    public updateProjects(projects: Project[]): void {
        this.projects = projects;
        this.updateProjectOptions();
    }

    private updateProjectOptions(): void {
        const projectSelect = document.getElementById('task-project') as HTMLSelectElement;
        if (!projectSelect) return;

        // Clear existing options
        projectSelect.innerHTML = '';

        // Add project options
        this.projects.forEach(project => {
            const option = document.createElement('option');
            option.value = project.id;
            option.textContent = project.name;
            projectSelect.appendChild(option);
        });
    }

    // Get form elements with proper typing
    private get titleInput(): HTMLInputElement {
        return document.getElementById('task-title') as HTMLInputElement;
    }

    private get descriptionInput(): HTMLTextAreaElement {
        return document.getElementById('task-description') as HTMLTextAreaElement;
    }

    private get statusSelect(): HTMLSelectElement {
        return document.getElementById('task-status') as HTMLSelectElement;
    }

    private get prioritySelect(): HTMLSelectElement {
        return document.getElementById('task-priority') as HTMLSelectElement;
    }

    private get projectSelect(): HTMLSelectElement {
        return document.getElementById('task-project') as HTMLSelectElement;
    }
}
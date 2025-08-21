import { generateId } from '../utils.js';
export class TaskModal {
    constructor(onSave, onCancel, projects) {
        this.currentTask = null;
        this.onSave = onSave;
        this.onCancel = onCancel;
        this.projects = projects;
        this.modal = document.getElementById('task-modal');
        this.form = document.getElementById('task-form');
        this.setupEventListeners();
        this.updateProjectOptions();
    }
    setupEventListeners() {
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
        const descriptionTextarea = document.getElementById('task-description');
        if (descriptionTextarea) {
            descriptionTextarea.addEventListener('input', () => {
                descriptionTextarea.style.height = 'auto';
                descriptionTextarea.style.height = descriptionTextarea.scrollHeight + 'px';
            });
        }
    }
    openForNew(defaultStatus = 'todo') {
        this.currentTask = null;
        this.resetForm();
        // Set default values
        document.getElementById('task-status').value = defaultStatus;
        document.getElementById('task-priority').value = 'medium';
        document.getElementById('task-project').value = 'general';
        // Update modal title and button
        document.getElementById('modal-title').textContent = 'New Issue';
        this.form.querySelector('button[type="submit"]').textContent = 'Create Issue';
        this.show();
        // Focus on title input
        setTimeout(() => {
            document.getElementById('task-title')?.focus();
        }, 100);
    }
    openForEdit(task) {
        this.currentTask = task;
        this.populateForm(task);
        // Update modal title and button
        document.getElementById('modal-title').textContent = 'Edit Issue';
        this.form.querySelector('button[type="submit"]').textContent = 'Save Changes';
        this.show();
        // Focus on title input and select text
        setTimeout(() => {
            const titleInput = document.getElementById('task-title');
            titleInput?.focus();
            titleInput?.select();
        }, 100);
    }
    populateForm(task) {
        document.getElementById('task-title').value = task.title;
        document.getElementById('task-description').value = task.description;
        document.getElementById('task-status').value = task.status;
        document.getElementById('task-priority').value = task.priority;
        document.getElementById('task-project').value = task.projectId;
    }
    resetForm() {
        this.form.reset();
        // Reset textarea height
        const descriptionTextarea = document.getElementById('task-description');
        if (descriptionTextarea) {
            descriptionTextarea.style.height = 'auto';
        }
    }
    handleSubmit() {
        const formData = new FormData(this.form);
        const title = formData.get('title')?.trim();
        const description = formData.get('description')?.trim() || '';
        const status = formData.get('status');
        const priority = formData.get('priority');
        const projectId = formData.get('project');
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
        const task = this.currentTask ? {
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
    showError(message) {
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
        const modalBody = this.modal.querySelector('.modal-body');
        modalBody.insertBefore(errorEl, this.form);
        // Auto-remove after 5 seconds
        setTimeout(() => {
            errorEl.remove();
        }, 5000);
    }
    show() {
        this.modal.classList.add('show');
        document.body.style.overflow = 'hidden';
    }
    close() {
        this.modal.classList.remove('show');
        document.body.style.overflow = '';
        this.onCancel();
    }
    isOpen() {
        return this.modal.classList.contains('show');
    }
    updateProjects(projects) {
        this.projects = projects;
        this.updateProjectOptions();
    }
    updateProjectOptions() {
        const projectSelect = document.getElementById('task-project');
        if (!projectSelect)
            return;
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
    get titleInput() {
        return document.getElementById('task-title');
    }
    get descriptionInput() {
        return document.getElementById('task-description');
    }
    get statusSelect() {
        return document.getElementById('task-status');
    }
    get prioritySelect() {
        return document.getElementById('task-priority');
    }
    get projectSelect() {
        return document.getElementById('task-project');
    }
}
//# sourceMappingURL=TaskModal.js.map
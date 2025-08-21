import { Task, TaskStatus, Project, TaskFilters, AppState } from './types.js';
import { StorageService } from './storage.js';
import { TaskCard } from './components/TaskCard.js';
import { TaskModal } from './components/TaskModal.js';
import { debounce } from './utils.js';

export class LinearCloneApp {
    private state: AppState;
    private taskCards: Map<string, TaskCard> = new Map();
    private taskModal: TaskModal;

    // DOM Elements
    private columns: Map<TaskStatus, HTMLElement> = new Map();
    private searchInput!: HTMLInputElement;
    private filterSelect!: HTMLSelectElement;
    private taskCountEl!: HTMLElement;

    constructor() {
        this.state = {
            tasks: StorageService.loadTasks(),
            projects: StorageService.loadProjects(),
            currentView: 'all',
            filters: { status: 'all' }
        };

        this.initializeDOM();
        this.setupEventListeners();
        this.render();

        // Initialize task modal
        this.taskModal = new TaskModal(
            (task) => this.handleTaskSave(task),
            () => {}, // onCancel - no special handling needed
            this.state.projects
        );
    }

    private initializeDOM(): void {
        // Get column elements
        this.columns.set('backlog', document.getElementById('backlog-column') as HTMLElement);
        this.columns.set('todo', document.getElementById('todo-column') as HTMLElement);
        this.columns.set('in-progress', document.getElementById('in-progress-column') as HTMLElement);
        this.columns.set('done', document.getElementById('done-column') as HTMLElement);

        // Get other elements
        this.searchInput = document.getElementById('search-input') as HTMLInputElement;
        this.filterSelect = document.getElementById('filter-select') as HTMLSelectElement;
        this.taskCountEl = document.getElementById('task-count') as HTMLElement;
    }

    private setupEventListeners(): void {
        // New task button
        const newTaskBtn = document.getElementById('new-task-btn');
        newTaskBtn?.addEventListener('click', () => {
            this.taskModal.openForNew();
        });

        // Search input with debounce
        const debouncedSearch = debounce((query: string) => {
            this.state.filters.search = query.trim() || undefined;
            this.render();
        }, 300);

        this.searchInput.addEventListener('input', (e) => {
            const target = e.target as HTMLInputElement;
            debouncedSearch(target.value);
        });

        // Filter select
        this.filterSelect.addEventListener('change', (e) => {
            const target = e.target as HTMLSelectElement;
            this.state.filters.status = target.value as TaskStatus | 'all';
            this.render();
        });

        // Setup drag and drop for columns
        this.setupDragAndDrop();

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            // Ctrl/Cmd + K for search
            if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
                e.preventDefault();
                this.searchInput.focus();
            }
            
            // Ctrl/Cmd + N for new task
            if ((e.ctrlKey || e.metaKey) && e.key === 'n') {
                e.preventDefault();
                this.taskModal.openForNew();
            }
        });
    }

    private setupDragAndDrop(): void {
        this.columns.forEach((column, status) => {
            // Allow drop
            column.addEventListener('dragover', (e) => {
                e.preventDefault();
                e.dataTransfer!.dropEffect = 'move';
                column.classList.add('drag-over');
            });

            // Remove drag over styling
            column.addEventListener('dragleave', (e) => {
                if (!column.contains(e.relatedTarget as Node)) {
                    column.classList.remove('drag-over');
                }
            });

            // Handle drop
            column.addEventListener('drop', (e) => {
                e.preventDefault();
                column.classList.remove('drag-over');
                
                const taskId = e.dataTransfer?.getData('text/plain');
                if (taskId) {
                    this.handleTaskStatusChange(taskId, status);
                }
            });
        });
    }

    private handleTaskSave(task: Task): void {
        const existingIndex = this.state.tasks.findIndex(t => t.id === task.id);
        
        if (existingIndex >= 0) {
            // Update existing task
            this.state.tasks[existingIndex] = task;
        } else {
            // Add new task
            this.state.tasks.push(task);
        }

        this.saveState();
        this.render();
    }

    private handleTaskEdit(task: Task): void {
        this.taskModal.openForEdit(task);
    }

    private handleTaskStatusChange(taskId: string, newStatus: TaskStatus): void {
        const task = this.state.tasks.find(t => t.id === taskId);
        if (task && task.status !== newStatus) {
            task.status = newStatus;
            task.updatedAt = new Date();
            this.saveState();
            this.render();
        }
    }

    private handleTaskDelete(taskId: string): void {
        if (confirm('Are you sure you want to delete this task?')) {
            this.state.tasks = this.state.tasks.filter(t => t.id !== taskId);
            this.saveState();
            this.render();
        }
    }

    private getFilteredTasks(): Task[] {
        let filtered = [...this.state.tasks];
        const { search, status } = this.state.filters;

        // Filter by search query
        if (search) {
            const query = search.toLowerCase();
            filtered = filtered.filter(task => 
                task.title.toLowerCase().includes(query) ||
                task.description.toLowerCase().includes(query) ||
                task.projectId.toLowerCase().includes(query)
            );
        }

        // Filter by status
        if (status && status !== 'all') {
            filtered = filtered.filter(task => task.status === status);
        }

        // Sort by updatedAt (most recent first)
        filtered.sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime());

        return filtered;
    }

    private render(): void {
        const filteredTasks = this.getFilteredTasks();
        
        // Clear existing task cards
        this.taskCards.clear();
        this.columns.forEach(column => {
            column.innerHTML = '';
        });

        // Group tasks by status
        const tasksByStatus: Map<TaskStatus, Task[]> = new Map();
        ['backlog', 'todo', 'in-progress', 'done'].forEach(status => {
            tasksByStatus.set(status as TaskStatus, []);
        });

        filteredTasks.forEach(task => {
            const statusTasks = tasksByStatus.get(task.status) || [];
            statusTasks.push(task);
        });

        // Render tasks in columns
        tasksByStatus.forEach((tasks, status) => {
            const column = this.columns.get(status);
            if (!column) return;

            if (tasks.length === 0) {
                this.renderEmptyState(column, status);
            } else {
                tasks.forEach(task => {
                    const taskCard = new TaskCard(
                        task,
                        (task) => this.handleTaskEdit(task),
                        (taskId, newStatus) => this.handleTaskStatusChange(taskId, newStatus)
                    );
                    
                    this.taskCards.set(task.id, taskCard);
                    column.appendChild(taskCard.getElement());
                });
            }
        });

        // Update column counts
        this.updateColumnCounts(tasksByStatus);
        
        // Update task count
        this.updateTaskCount(filteredTasks.length);
    }

    private renderEmptyState(column: HTMLElement, status: TaskStatus): void {
        const emptyState = document.createElement('div');
        emptyState.className = 'empty-state';
        
        const messages = {
            'backlog': 'No items in backlog',
            'todo': 'No todos yet',
            'in-progress': 'Nothing in progress',
            'done': 'No completed items'
        };

        emptyState.innerHTML = `
            <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2L2 7v10c0 5.55 3.84 9.74 9 11 5.16-1.26 9-5.45 9-11V7l-10-5z"/>
            </svg>
            <h3>${messages[status]}</h3>
            <p>Drag items here or create a new issue</p>
        `;

        column.appendChild(emptyState);
    }

    private updateColumnCounts(tasksByStatus: Map<TaskStatus, Task[]>): void {
        tasksByStatus.forEach((tasks, status) => {
            const column = this.columns.get(status)?.parentElement;
            const countEl = column?.querySelector('.column-count') as HTMLElement;
            if (countEl) {
                countEl.textContent = tasks.length.toString();
            }
        });
    }

    private updateTaskCount(count: number): void {
        const word = count === 1 ? 'issue' : 'issues';
        this.taskCountEl.textContent = `${count} ${word}`;
    }

    private saveState(): void {
        StorageService.saveTasks(this.state.tasks);
        StorageService.saveProjects(this.state.projects);
    }

    // Public methods for external access
    public addSampleTasks(): void {
        const sampleTasks: Task[] = [
            {
                id: 'sample-1',
                title: 'Set up project structure',
                description: 'Create the basic folder structure and configuration files for the new project.',
                status: 'done',
                priority: 'high',
                projectId: 'general',
                createdAt: new Date(Date.now() - 86400000 * 2), // 2 days ago
                updatedAt: new Date(Date.now() - 86400000 * 1)  // 1 day ago
            },
            {
                id: 'sample-2',
                title: 'Implement user authentication',
                description: 'Add login and registration functionality with proper validation and security measures.',
                status: 'in-progress',
                priority: 'high',
                projectId: 'general',
                createdAt: new Date(Date.now() - 86400000 * 3), // 3 days ago
                updatedAt: new Date(Date.now() - 3600000)       // 1 hour ago
            },
            {
                id: 'sample-3',
                title: 'Design task management UI',
                description: 'Create wireframes and mockups for the task management interface.',
                status: 'todo',
                priority: 'medium',
                projectId: 'general',
                createdAt: new Date(Date.now() - 86400000), // 1 day ago
                updatedAt: new Date(Date.now() - 86400000)
            },
            {
                id: 'sample-4',
                title: 'Write API documentation',
                description: 'Document all API endpoints with examples and usage instructions.',
                status: 'backlog',
                priority: 'low',
                projectId: 'general',
                createdAt: new Date(Date.now() - 3600000 * 2), // 2 hours ago
                updatedAt: new Date(Date.now() - 3600000 * 2)
            },
            {
                id: 'sample-5',
                title: 'Add drag and drop functionality',
                description: 'Implement drag and drop for moving tasks between columns.',
                status: 'todo',
                priority: 'medium',
                projectId: 'general',
                createdAt: new Date(Date.now() - 3600000), // 1 hour ago
                updatedAt: new Date(Date.now() - 3600000)
            }
        ];

        // Only add if no tasks exist
        if (this.state.tasks.length === 0) {
            this.state.tasks = sampleTasks;
            this.saveState();
            this.render();
        }
    }

    public clearAllData(): void {
        if (confirm('Are you sure you want to clear all data? This cannot be undone.')) {
            this.state.tasks = [];
            StorageService.clearAll();
            this.render();
        }
    }

    public exportData(): string {
        return JSON.stringify({
            tasks: this.state.tasks,
            projects: this.state.projects,
            exportDate: new Date().toISOString()
        }, null, 2);
    }
}
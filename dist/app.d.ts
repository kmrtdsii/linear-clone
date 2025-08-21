export declare class LinearCloneApp {
    private state;
    private taskCards;
    private taskModal;
    private columns;
    private searchInput;
    private filterSelect;
    private taskCountEl;
    constructor();
    private initializeDOM;
    private setupEventListeners;
    private setupDragAndDrop;
    private handleTaskSave;
    private handleTaskEdit;
    private handleTaskStatusChange;
    private handleTaskDelete;
    private getFilteredTasks;
    private render;
    private renderEmptyState;
    private updateColumnCounts;
    private updateTaskCount;
    private saveState;
    addSampleTasks(): void;
    clearAllData(): void;
    exportData(): string;
}

import { TaskStatus } from './types.js';
export declare function generateId(): string;
export declare function formatDate(date: Date): string;
export declare function getTaskPrefix(status: TaskStatus): string;
export declare function getTaskId(taskId: string, status: TaskStatus): string;
export declare function debounce<T extends (...args: any[]) => void>(func: T, delay: number): (...args: Parameters<T>) => void;
export declare function escapeHtml(text: string): string;
export declare function truncateText(text: string, maxLength: number): string;

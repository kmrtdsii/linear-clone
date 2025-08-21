import { LinearCloneApp } from './app.js';
// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const app = new LinearCloneApp();
    // Add sample tasks if none exist
    app.addSampleTasks();
    // Expose app to global scope for debugging
    window.linearApp = app;
    // Console welcome message
    console.log('%cLinear Clone App Initialized! 🚀', 'color: #238636; font-size: 16px; font-weight: bold;');
    console.log('Available commands:');
    console.log('- linearApp.addSampleTasks() - Add sample tasks');
    console.log('- linearApp.clearAllData() - Clear all data');
    console.log('- linearApp.exportData() - Export data as JSON');
});
// Service Worker registration for offline support (optional)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', async () => {
        try {
            // Uncomment if you add a service worker
            // const registration = await navigator.serviceWorker.register('/sw.js');
            // console.log('ServiceWorker registered:', registration);
        }
        catch (error) {
            // console.log('ServiceWorker registration failed:', error);
        }
    });
}
//# sourceMappingURL=index.js.map
# Linear Clone - Task Management App

A modern, Linear-inspired task management application built with TypeScript and vanilla web technologies.

![Linear Clone Screenshot](https://via.placeholder.com/800x400/0d1117/f0f6fc?text=Linear+Clone+Task+Management)

## 🚀 Features

### Core Functionality
- ✅ **Kanban Board** - Drag & drop tasks between columns (Backlog, Todo, In Progress, Done)
- ✅ **Task Management** - Create, edit, delete, and organize tasks
- ✅ **Real-time Search** - Search tasks by title, description, or project
- ✅ **Filtering** - Filter tasks by status
- ✅ **Priority System** - High, Medium, Low priority levels
- ✅ **Project Organization** - Organize tasks by projects
- ✅ **Local Storage** - Automatic data persistence
- ✅ **Responsive Design** - Works on desktop and mobile

### User Experience
- 🎨 **Modern UI** - Dark theme inspired by Linear's design
- ⌨️ **Keyboard Shortcuts** - Cmd/Ctrl+K for search, Cmd/Ctrl+N for new task
- 🖱️ **Drag & Drop** - Intuitive task movement between columns
- 📱 **Mobile Friendly** - Responsive design for all screen sizes
- ✨ **Smooth Animations** - Polished interactions and transitions

## 🛠️ Technology Stack

- **TypeScript** - Type-safe JavaScript
- **HTML5 & CSS3** - Modern web standards
- **Vanilla JavaScript** - No frameworks, pure web APIs
- **Local Storage** - Client-side data persistence
- **CSS Grid & Flexbox** - Modern layout techniques
- **Drag & Drop API** - Native browser drag and drop

## 🏗️ Project Structure

```
linear-clone/
├── src/
│   ├── types.ts              # Type definitions
│   ├── storage.ts            # Local storage service
│   ├── utils.ts              # Utility functions
│   ├── app.ts                # Main application class
│   ├── index.ts              # Entry point
│   └── components/
│       ├── TaskCard.ts       # Task card component
│       └── TaskModal.ts      # Task creation/editing modal
├── dist/                     # Compiled JavaScript
├── index.html               # Main HTML file
├── styles.css               # Application styles
├── package.json             # Project configuration
├── tsconfig.json            # TypeScript configuration
└── README.md               # This file
```

## 🚦 Getting Started

### Prerequisites
- Node.js 16+ (for TypeScript compilation)
- Modern web browser
- Python 3 (for local server)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/linear-clone.git
   cd linear-clone
   ```

2. **Install dependencies** (optional - only for TypeScript compilation)
   ```bash
   npm install
   ```

3. **Compile TypeScript**
   ```bash
   npm run build
   ```

4. **Start local server**
   ```bash
   npm start
   # or manually:
   python3 -m http.server 8080
   ```

5. **Open in browser**
   ```
   http://localhost:8080
   ```

## 📖 Usage

### Basic Operations

**Creating Tasks:**
- Click "New Issue" button or press `Cmd/Ctrl+N`
- Fill in task details (title, description, status, priority, project)
- Click "Create Issue"

**Managing Tasks:**
- **Move tasks:** Drag and drop between columns
- **Edit tasks:** Click on any task to edit
- **Quick edit title:** Double-click task title for inline editing
- **Search:** Use search bar or press `Cmd/Ctrl+K`
- **Filter:** Use status dropdown to filter by status

**Keyboard Shortcuts:**
- `Cmd/Ctrl + K` - Focus search
- `Cmd/Ctrl + N` - New task
- `Escape` - Close modals
- `Enter` - Submit forms

### Sample Data

The app includes sample tasks to help you get started. You can:
- Clear all data: `linearApp.clearAllData()` in console
- Add sample tasks: `linearApp.addSampleTasks()` in console
- Export data: `linearApp.exportData()` in console

## 🎨 Design System

### Color Palette
- **Primary Background:** `#0d1117` (GitHub dark)
- **Secondary Background:** `#161b22`
- **Tertiary Background:** `#21262d`
- **Border Color:** `#30363d`
- **Accent Color:** `#238636` (GitHub green)
- **Text Primary:** `#f0f6fc`
- **Text Secondary:** `#8b949e`

### Priority Colors
- **High:** `#ff6b6b` (Red)
- **Medium:** `#ffd93d` (Yellow)
- **Low:** `#6bcf7f` (Green)

### Typography
- **Font Family:** Inter (fallback to system fonts)
- **Weights:** 300, 400, 500, 600, 700

## 🏗️ Architecture

### Component System
- **TaskCard:** Reusable task display component with drag/drop
- **TaskModal:** Modal for creating/editing tasks
- **LinearCloneApp:** Main application controller

### Data Flow
1. **State Management:** Centralized app state with reactive updates
2. **Storage:** Automatic localStorage persistence
3. **Rendering:** Efficient DOM updates with minimal re-rendering

### Type Safety
All components are fully typed with TypeScript interfaces:
- `Task` - Core task data structure
- `Project` - Project organization
- `TaskStatus` - Status enumeration
- `TaskPriority` - Priority levels

## 🔧 Development

### Scripts
```bash
npm run build      # Compile TypeScript
npm run dev        # Watch mode compilation
npm run serve      # Start HTTP server
npm start          # Build and serve
```

### Development Workflow
1. Edit TypeScript files in `src/`
2. Compile with `npm run build` or `npm run dev`
3. Refresh browser to see changes

### Adding Features
1. Define types in `types.ts`
2. Add utility functions in `utils.ts`
3. Create components in `components/`
4. Update main app logic in `app.ts`

## 📱 Browser Support

- **Chrome/Edge:** ✅ Full support
- **Firefox:** ✅ Full support
- **Safari:** ✅ Full support
- **Mobile browsers:** ✅ Responsive design

## 🔮 Future Enhancements

### Planned Features
- [ ] **Team Collaboration** - Multi-user support
- [ ] **Real-time Sync** - WebSocket integration
- [ ] **Advanced Filtering** - Filter by assignee, date, labels
- [ ] **Task Dependencies** - Link related tasks
- [ ] **Time Tracking** - Track time spent on tasks
- [ ] **File Attachments** - Attach files to tasks
- [ ] **Comments System** - Task discussions
- [ ] **Activity Timeline** - Track task changes
- [ ] **Bulk Operations** - Select and modify multiple tasks
- [ ] **Custom Views** - Save filter/sort preferences
- [ ] **Dark/Light Theme Toggle** - Theme customization
- [ ] **Export/Import** - JSON, CSV export/import
- [ ] **Offline Support** - Progressive Web App features

### Technical Improvements
- [ ] **Service Worker** - Offline caching
- [ ] **IndexedDB** - Better local storage
- [ ] **Web Components** - Framework-agnostic components
- [ ] **State Management Library** - Redux/MobX integration
- [ ] **Testing Suite** - Unit and integration tests
- [ ] **CI/CD Pipeline** - Automated testing and deployment

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines
- Use TypeScript for all new code
- Follow existing code style and patterns
- Add comments for complex logic
- Test your changes thoroughly
- Update documentation as needed

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Linear** - Inspiration for the design and user experience
- **GitHub** - Color palette and design patterns
- **Inter Font** - Beautiful typography
- **TypeScript** - Type safety and developer experience

---

**Built with ❤️ and TypeScript**

*This project demonstrates modern web development practices with vanilla JavaScript and TypeScript, showcasing how to build complex applications without heavy frameworks.*
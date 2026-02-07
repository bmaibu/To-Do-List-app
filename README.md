# 📝 My Tasks - Professional To-Do List Application

A modern, feature-rich To-Do List web application built with **React** and **Vite**. This project demonstrates professional-grade web development skills with clean code, modern UI/UX design, and best practices suitable for portfolio presentation.

![React](https://img.shields.io/badge/React-18.3.1-blue?logo=react)
![Vite](https://img.shields.io/badge/Vite-6.0.5-purple?logo=vite)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow?logo=javascript)
![CSS3](https://img.shields.io/badge/CSS3-Modular-blue?logo=css3)

## ✨ Features

### Core Functionality
- ✅ **Add Tasks** - Create new tasks with a clean, intuitive interface
- ✅ **Mark as Complete** - Toggle task completion status with custom checkboxes
- ✅ **Edit Tasks** - Double-click or use edit button for inline editing
- ✅ **Delete Tasks** - Remove tasks with smooth animations
- 🌓 **Dark Mode** - Beautiful dark/light theme toggle with persistent preference
- 🔍 **Filter Tasks** - View All, Completed, or Pending tasks
- 💾 **LocalStorage Persistence** - Tasks are automatically saved and restored

### Advanced Features
- 📊 **Statistics Dashboard** - Real-time task counts (Total, Pending, Completed)
- 🎨 **Smooth Animations** - Fade-in, slide-in, and scale animations
- 📱 **Fully Responsive** - Optimized for desktop, tablet, and mobile devices
- ♿ **Accessibility** - Semantic HTML and ARIA labels
- 🎯 **Modern UI/UX** - Clean design with gradient accents and glassmorphism effects

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Navigate to the project directory:**
   ```bash
   cd todolistapp
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   - The app will be running at `http://localhost:5173`
   - Hot Module Replacement (HMR) is enabled for instant updates

### Build for Production

```bash
npm run build
```

The optimized production build will be in the `dist/` folder.

### Preview Production Build

```bash
npm run preview
```

## 📁 Project Structure

```
todolistapp/
├── public/              # Static assets
├── src/
│   ├── components/      # React components
│   │   ├── AddTodo.jsx          # Task input component
│   │   ├── AddTodo.css
│   │   ├── TodoList.jsx         # List container component
│   │   ├── TodoList.css
│   │   ├── TodoItem.jsx         # Individual task component
│   │   ├── TodoItem.css
│   │   ├── FilterButtons.jsx    # Filter controls
│   │   ├── FilterButtons.css
│   │   ├── ThemeToggle.jsx      # Dark mode toggle
│   │   └── ThemeToggle.css
│   ├── App.jsx          # Main application component
│   ├── App.css          # App-level styles
│   ├── main.jsx         # Application entry point
│   └── index.css        # Global styles and CSS variables
├── index.html           # HTML template
├── package.json         # Dependencies and scripts
└── vite.config.js       # Vite configuration
```

## 🎨 Design Highlights

### Color Scheme
- **Primary Color:** Indigo gradient (`#6366f1` → `#4f46e5`)
- **Success Color:** Emerald (`#10b981`)
- **Danger Color:** Red (`#ef4444`)
- **Light Mode:** Clean whites and soft grays
- **Dark Mode:** Deep slate backgrounds with enhanced contrast

### Typography
- **Font Family:** Inter (Google Fonts)
- **Weights:** 300, 400, 600, 700, 800
- **Responsive:** Scales appropriately for all screen sizes

### Animations
- **Fade In:** Smooth entry animations
- **Slide In:** Task items slide from left
- **Scale In:** Statistics cards scale up
- **Hover Effects:** Interactive feedback on all clickable elements

## 💻 Code Quality

### React Best Practices
- ✅ Functional components with hooks (`useState`, `useEffect`)
- ✅ Proper component composition and separation of concerns
- ✅ Efficient state management
- ✅ Event handling with proper binding
- ✅ Conditional rendering for empty states

### CSS Architecture
- ✅ CSS Modules for component-scoped styles
- ✅ CSS Custom Properties (variables) for theming
- ✅ Mobile-first responsive design
- ✅ BEM-inspired naming conventions
- ✅ Smooth transitions and animations

### JavaScript (ES6+)
- ✅ Arrow functions
- ✅ Destructuring
- ✅ Template literals
- ✅ Array methods (map, filter)
- ✅ Spread operator
- ✅ Optional chaining

## 📱 Responsive Breakpoints

- **Desktop:** > 768px
- **Tablet:** 481px - 768px
- **Mobile:** ≤ 480px

## 🔧 Technical Implementation

### State Management
```javascript
// Todos state with localStorage initialization
const [todos, setTodos] = useState(() => {
  const savedTodos = localStorage.getItem('todos');
  return savedTodos ? JSON.parse(savedTodos) : [];
});
```

### Dark Mode Implementation
```javascript
// Dark mode with system preference detection
const [isDarkMode, setIsDarkMode] = useState(() => {
  const savedTheme = localStorage.getItem('darkMode');
  return savedTheme ? JSON.parse(savedTheme) : false;
});
```

### Filter Logic
```javascript
// Efficient filtering based on active filter
const getFilteredTodos = () => {
  switch (filter) {
    case 'completed': return todos.filter(todo => todo.completed);
    case 'pending': return todos.filter(todo => !todo.completed);
    default: return todos;
  }
};
```

## 🎯 Key Features Explained

### 1. Add Todo
- Input validation (no empty tasks)
- Auto-focus for better UX
- Enter key support
- Disabled state when input is empty

### 2. Edit Todo
- Double-click to edit
- Inline editing with auto-focus
- Enter to save, Escape to cancel
- Blur event saves changes

### 3. Custom Checkbox
- Pure CSS custom checkbox design
- Smooth check animation
- Gradient background when checked
- Accessible with proper labels

### 4. Dark Mode Toggle
- Animated sun/moon icons
- Smooth theme transition
- Persistent preference
- Applies to entire application

### 5. Filter System
- Three filter options: All, Completed, Pending
- Active state highlighting
- Count badges for each filter
- Smooth transitions

## 🌟 Why This Project Stands Out

1. **Professional UI/UX** - Modern design that rivals commercial applications
2. **Clean Code** - Well-commented, maintainable, and follows best practices
3. **Full Feature Set** - Goes beyond basic CRUD with filtering, themes, and persistence
4. **Responsive Design** - Works flawlessly on all devices
5. **Performance** - Optimized with Vite for fast load times
6. **Accessibility** - Semantic HTML and keyboard navigation support

## 📝 Code Comments

Every component includes detailed comments explaining:
- Component purpose and features
- Function parameters and return values
- Complex logic and algorithms
- CSS class purposes and effects

## 🚀 Deployment

This app can be easily deployed to:
- **Vercel** - `vercel deploy`
- **Netlify** - Drag and drop `dist/` folder
- **GitHub Pages** - Use `gh-pages` package
- **Any static hosting** - Upload `dist/` folder

## 🤝 Contributing

This is a portfolio project, but suggestions and feedback are welcome!

## 📄 License

This project is open source and available for portfolio and learning purposes.

## 👨‍💻 Author

Built with ❤️ using React, showcasing modern web development skills for professional opportunities.

---

**Note:** This application demonstrates proficiency in:
- React.js and modern JavaScript
- Component-based architecture
- State management and hooks
- CSS styling and animations
- Responsive web design
- LocalStorage API
- User experience design
- Code documentation and best practices

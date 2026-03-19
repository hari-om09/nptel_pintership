/**
 * React Case Study 4
 * File: rc4.tsx
 * Topic: State Management – Context Providers & Zustand (with TypeScript)
 * Project: TaskFlow Project Management
 *
 * LEARNING OBJECTIVES:
 * - Understand when to use Context vs Zustand
 * - Create type-safe React Context Providers
 * - Build and use Zustand stores with TypeScript
 * - Combine Context and Zustand for scalable state management
 * - Implement selective subscriptions for performance
 * - Handle async actions in Zustand
 * - Separate stores by domain
 *
 * ARCHITECTURE DECISIONS:
 * ✓ Context API → Theme (global, rarely changing)
 * ✓ Zustand → User, Tasks, Notifications (business state, frequent changes)
 * ✓ TypeScript → Full type safety across all stores and components
 * ✓ Selective Subscriptions → Components only re-render for their specific state
 * ✓ Domain Separation → Each store handles one business domain
 *
 * DEMONSTRATES:
 * - Type-safe React Context with custom hooks
 * - Zustand stores with TypeScript interfaces
 * - Async actions (fetchTasks)
 * - Selective subscriptions for performance
 * - Immutable state updates
 * - Domain-based store separation (User, Tasks, Notifications)
 * - Context + Zustand working together
 * - Clear error handling and type safety
 */

import React, { useState, useContext } from "react";
import { create } from "zustand";
import "./rc4.css";

/* ==========================================
   THEME CONTEXT (GLOBAL, RARELY CHANGING)
   
   WHY CONTEXT?
   - Theme changes infrequently
   - Needs to be available throughout the app
   - Simple state, no complex updates
   
   BEST PRACTICES:
   - Type-safe with TypeScript interfaces
   - Custom hook with error handling
   - Provider wraps app at top level
========================================== */

type Theme = "light" | "dark";

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = React.createContext<ThemeContextType | undefined>(
  undefined
);

// Context Provider: Makes theme available to all children
export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({
  children
}) => {
  const [theme, setTheme] = useState<Theme>("light");

  const toggleTheme = () =>
    setTheme((prev: Theme) => (prev === "light" ? "dark" : "light"));

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

// Custom Hook: Safe consumption with clear error messages
export const useTheme = (): ThemeContextType => {
  const ctx = useContext(ThemeContext);
  if (!ctx)
    throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
};

/* ==========================================
   TASK STORE (BUSINESS STATE – ZUSTAND)
========================================== */

interface Task {
  id: string;
  title: string;
  completed: boolean;
}

interface TaskStore {
  tasks: Task[];
  loading: boolean;
  addTask: (title: string) => void;
  toggleTask: (id: string) => void;
  fetchTasks: () => Promise<void>;
}

// Zustand Store with async action support
// Best Practice: Use Zustand for business/domain state that changes frequently
// Performance: Selective subscriptions prevent unnecessary re-renders
export const useTaskStore = create<TaskStore>((set) => ({
  tasks: [],
  loading: false,

  // Sync action: Add task locally
  addTask: (title: string) =>
    set((state: TaskStore) => ({
      tasks: [
        ...state.tasks,
        {
          id: crypto.randomUUID(),
          title,
          completed: false
        }
      ]
    })),

  // Sync action: Toggle task completion
  toggleTask: (id: string) =>
    set((state: TaskStore) => ({
      tasks: state.tasks.map((task: Task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    })),

  // Async action: Fetch tasks from API (demo)
  // Best Practice: Zustand handles async natively without extra middleware
  fetchTasks: async () => {
    set({ loading: true });
    try {
      // Simulated API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      const mockTasks: Task[] = [
        { id: "1", title: "Review PRs", completed: false },
        { id: "2", title: "Update documentation", completed: true },
        { id: "3", title: "Fix bug #123", completed: false }
      ];
      set({ tasks: mockTasks, loading: false });
    } catch (error) {
      set({ loading: false });
      console.error("Failed to fetch tasks:", error);
    }
  }
}));

/* ==========================================
   USER PROFILE STORE (ZUSTAND)
========================================== */

interface User {
  id: string;
  name: string;
  email: string;
}

interface UserStore {
  user: User | null;
  setUser: (user: User) => void;
  clearUser: () => void;
}

// Best Practice: Separate stores by domain (User, Tasks, Notifications)
// This keeps stores focused and easier to maintain
export const useUserStore = create<UserStore>((set) => ({
  user: null,
  setUser: (user: User) => set({ user }),
  clearUser: () => set({ user: null })
}));

/* ==========================================
   NOTIFICATION STORE (CHALLENGE IMPLEMENTED)
   
   CHALLENGE SOLUTION:
   - id: unique identifier
   - message: notification text
   - type: 'info' | 'error' | 'success'
   - read: boolean flag
   
   ACTIONS:
   - addNotification: Create new notification
   - markAsRead: Mark specific notification as read
   - clearNotifications: Remove all notifications
   
   BEST PRACTICE:
   - Immutable updates using spread operator
   - Type-safe actions with TypeScript
   - Domain-specific store (separate from tasks/user)
========================================== */

type NotificationType = "info" | "error" | "success";

interface Notification {
  id: string;
  message: string;
  type: NotificationType;
  read: boolean;
}

interface NotificationStore {
  notifications: Notification[];
  addNotification: (
    message: string,
    type: NotificationType
  ) => void;
  markAsRead: (id: string) => void;
  clearNotifications: () => void;
}

export const useNotificationStore =
  create<NotificationStore>((set) => ({
    notifications: [],

    // Add new notification (always unread initially)
    addNotification: (message: string, type: NotificationType) =>
      set((state: NotificationStore) => ({
        notifications: [
          ...state.notifications,
          {
            id: crypto.randomUUID(),
            message,
            type,
            read: false
          }
        ]
      })),

    // Mark specific notification as read (immutable update)
    markAsRead: (id: string) =>
      set((state: NotificationStore) => ({
        notifications: state.notifications.map((n: Notification) =>
          n.id === id ? { ...n, read: true } : n
        )
      })),

    // Clear all notifications
    clearNotifications: () =>
      set({ notifications: [] })
  }));

/* ==========================================
   COMPONENTS
   
   PERFORMANCE OPTIMIZATION:
   - Selective subscriptions with Zustand selectors
   - Components only re-render when their selected state changes
   - Context used only for stable, rarely-changing data
========================================== */

// Theme Switcher: Uses Context API
const ThemeSwitcher: React.FC = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button 
      onClick={toggleTheme}
      className="btn btn-theme"
    >
      Switch to {theme === "light" ? "🌙 Dark" : "☀️ Light"} Mode
    </button>
  );
};

// Task List: Uses Zustand with selective subscriptions
// Performance: Only re-renders when tasks array changes
const TaskList: React.FC = () => {
  // Selector pattern: Subscribe only to tasks, not the entire store
  const tasks = useTaskStore((state: TaskStore) => state.tasks);
  const toggleTask = useTaskStore((state: TaskStore) => state.toggleTask);
  const loading = useTaskStore((state: TaskStore) => state.loading);

  if (loading) {
    return (
      <div className="card loading-state">
        <span className="spin">🔄</span> Loading tasks...
      </div>
    );
  }

  return (
    <div className="card">
      <h3 className="card-title">📋 Tasks</h3>
      <ul className="task-list">
        {tasks.map((task: Task) => (
          <li key={task.id} className="task-item">
            <label className="task-label">
              <input
                type="checkbox"
                className="task-checkbox"
                checked={task.completed}
                onChange={() => toggleTask(task.id)}
              />
              <span className={`task-title ${task.completed ? 'completed' : ''}`}>
                {task.title}
              </span>
            </label>
          </li>
        ))}
        {tasks.length === 0 && (
          <p className="empty-state">No tasks yet. Add one to get started!</p>
        )}
      </ul>
    </div>
  );
};

// User Profile Display: Uses Zustand
const UserProfile: React.FC = () => {
  const user = useUserStore((state: UserStore) => state.user);
  const clearUser = useUserStore((state: UserStore) => state.clearUser);

  if (!user) return null;

  const initials = user.name.split(' ').map(n => n[0]).join('').toUpperCase();

  return (
    <div className="user-profile fade-in">
      <div className="user-info">
        <div className="user-avatar">{initials}</div>
        <div className="user-details">
          <strong>{user.name}</strong>
          <span>{user.email}</span>
        </div>
      </div>
      <button onClick={clearUser} className="btn btn-error btn-small">
        Logout
      </button>
    </div>
  );
};

// Notification List: Uses Zustand with inline filtering
// Performance: Only re-renders when unread notifications change
const NotificationList: React.FC = () => {
  // Get all notifications and filter in the component to avoid new array reference
  const allNotifications = useNotificationStore(
    (state: NotificationStore) => state.notifications
  );
  const markAsRead = useNotificationStore(
    (state: NotificationStore) => state.markAsRead
  );
  const clearNotifications = useNotificationStore(
    (state: NotificationStore) => state.clearNotifications
  );

  // Filter unread notifications in the component
  const notifications = React.useMemo(
    () => allNotifications.filter((n: Notification) => !n.read),
    [allNotifications]
  );

  if (notifications.length === 0) {
    return null;
  }

  return (
    <div className="card">
      <div className="card-header">
        <h3 className="card-title">
          🔔 Unread Notifications 
          <span className="notification-badge">{notifications.length}</span>
        </h3>
        <button onClick={clearNotifications} className="btn btn-small" style={{ background: '#757575' }}>
          Clear All
        </button>
      </div>
      <div className="notification-list">
        {notifications.map((n: Notification) => (
          <div key={n.id} className={`notification-item ${n.type} fade-in`}>
            <div className="notification-content">
              <div className={`notification-type ${n.type}`}>
                {n.type.toUpperCase()}
              </div>
              <div className="notification-message">{n.message}</div>
            </div>
            <button onClick={() => markAsRead(n.id)} className="btn btn-success btn-small">
              ✓ Read
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ==========================================
   MAIN APP
   
   ARCHITECTURE PATTERNS:
   1. Context Provider at top level (Theme)
   2. Zustand stores used directly in components (no provider needed)
   3. Selective subscriptions for optimal performance
   4. Domain-separated stores (User, Tasks, Notifications)
   5. Type-safe throughout with TypeScript
========================================== */

// Main content component (wrapped by ThemeProvider)
const TaskFlowContent: React.FC = () => {
  // Zustand selectors: Subscribe only to the actions we need
  const addTask = useTaskStore((state: TaskStore) => state.addTask);
  const fetchTasks = useTaskStore((state: TaskStore) => state.fetchTasks);
  const addNotification = useNotificationStore(
    (state: NotificationStore) => state.addNotification
  );
  const setUser = useUserStore((state: UserStore) => state.setUser);
  const user = useUserStore((state: UserStore) => state.user);
  
  // Theme from Context (rarely changes, global setting)
  const { theme } = useTheme();

  // Local state for task input
  const [taskInput, setTaskInput] = React.useState("");

  // Simulate user login
  const handleLogin = () => {
    setUser({
      id: "user-1",
      name: "John Doe",
      email: "john@taskflow.com"
    });
    addNotification("Welcome back, John!", "success");
  };

  // Handle adding a new task
  const handleAddTask = () => {
    if (taskInput.trim()) {
      addTask(taskInput.trim());
      addNotification("Task created successfully", "success");
      setTaskInput(""); // Clear input
    } else {
      addNotification("Please enter a task name", "error");
    }
  };

  return (
    <div className={`taskflow-app ${theme}`}>
      <div className="app-container">
        <header className="app-header">
          <h1 className="app-title">
            🚀 TaskFlow Dashboard
          </h1>
          <p className="app-subtitle">
            State Management with Context + Zustand
          </p>
        </header>

        {/* Theme Switcher (Context API) */}
        <div className="toolbar">
          <ThemeSwitcher />
          
          {/* User Login/Profile Demo */}
          {!user && (
            <button onClick={handleLogin} className="btn btn-success">
              👤 Demo Login
            </button>
          )}
        </div>

        {/* User Profile (Zustand) */}
        <UserProfile />

        {/* Add Task Form */}
        <div className="card">
          <h3 className="card-title">➕ Add New Task</h3>
          <div className="task-form">
            <input
              type="text"
              value={taskInput}
              onChange={(e) => setTaskInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleAddTask()}
              placeholder="Enter task name..."
              className="task-input"
            />
            <button
              onClick={handleAddTask}
              className="btn btn-primary"
            >
              Add Task
            </button>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="toolbar">
          <button
            onClick={() => {
              fetchTasks();
              addNotification("Fetching tasks from server...", "info");
            }}
            className="btn btn-warning"
          >
            🔄 Load Sample Tasks
          </button>
        </div>

        {/* Task List (Zustand with selective subscription) */}
        <TaskList />

        {/* Notification List (Zustand with filtered selector) */}
        <NotificationList />

        {/* Footer with Implementation Notes */}
        <div className="implementation-notes">
          <h4>✅ Implementation Checklist</h4>
          <ul>
            <li>Context Provider for global theme (rarely changes)</li>
            <li>Zustand stores for business state (tasks, user, notifications)</li>
            <li>Type-safe with TypeScript interfaces</li>
            <li>Selective subscriptions for performance</li>
            <li>Async actions with native support</li>
            <li>Domain-separated stores</li>
            <li>Immutable state updates</li>
            <li>Custom hooks for safe Context consumption</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

// App wrapper with ThemeProvider
const TaskFlowApp: React.FC = () => {
  return (
    <ThemeProvider>
      <TaskFlowContent />
    </ThemeProvider>
  );
};

export default TaskFlowApp;

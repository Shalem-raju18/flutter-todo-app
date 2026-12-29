import { TaskCategory, TaskItem } from '../types/todo';

export const ASSET_PATHS = {
  heroBanner: '/src/assets/images/todo_hero_banner_1798545771024.jpg',
  emptyState: '/src/assets/images/todo_empty_state_1798545771290.jpg',
  categoriesBanner: '/src/assets/images/todo_categories_banner_1798545770220.jpg',
} as const;

export const INITIAL_CATEGORIES: TaskCategory[] = [
  {
    id: 'internship',
    name: 'Internship',
    color: '#0553B1',
    tint: '#EBF3FC',
    iconKey: 'briefcase',
    description: 'Codomax module deliverables and reviews',
  },
  {
    id: 'study',
    name: 'Study',
    color: '#0F766E',
    tint: '#E8F6F4',
    iconKey: 'book',
    description: 'Flutter docs, Dart practice, and notes',
  },
  {
    id: 'personal',
    name: 'Personal',
    color: '#B45309',
    tint: '#FEF5E7',
    iconKey: 'user',
    description: 'Daily errands and personal planning',
  },
  {
    id: 'wellness',
    name: 'Wellness',
    color: '#475569',
    tint: '#F1F5F9',
    iconKey: 'heart',
    description: 'Breaks, exercise, and sleep routine',
  },
];

function formatOffsetDate(offsetDays: number): string {
  const date = new Date();
  date.setDate(date.getDate() + offsetDays);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export const INITIAL_TASKS: TaskItem[] = [
  {
    id: 'task-1',
    title: 'Design Home screen task cards',
    description: 'Use Material 3 Card widget with category label, priority text, and delete action.',
    categoryId: 'internship',
    priority: 'High',
    dueDate: formatOffsetDate(0),
    isCompleted: true,
    createdAt: Date.now() - 86400000 * 3,
  },
  {
    id: 'task-2',
    title: 'Add form validation on Add Task screen',
    description: 'Require at least 3 characters for title and verify due date is not empty.',
    categoryId: 'internship',
    priority: 'High',
    dueDate: formatOffsetDate(1),
    isCompleted: false,
    createdAt: Date.now() - 86400000 * 2,
  },
  {
    id: 'task-3',
    title: 'Review LayoutBuilder responsive breakpoints',
    description: 'Switch from bottom NavigationBar on phones to NavigationRail on tablets.',
    categoryId: 'study',
    priority: 'Medium',
    dueDate: formatOffsetDate(2),
    isCompleted: false,
    createdAt: Date.now() - 86400000,
  },
  {
    id: 'task-4',
    title: 'Export screenshots for Module 02 submission',
    description: 'Capture Home, Add Task validation error, Categories grid, and tablet layout.',
    categoryId: 'internship',
    priority: 'Medium',
    dueDate: formatOffsetDate(3),
    isCompleted: false,
    createdAt: Date.now() - 43200000,
  },
  {
    id: 'task-5',
    title: 'Pick up notebooks and desk supplies',
    description: 'Restock grid paper pad for sketching mobile wireframes.',
    categoryId: 'personal',
    priority: 'Low',
    dueDate: formatOffsetDate(4),
    isCompleted: false,
    createdAt: Date.now() - 21600000,
  },
  {
    id: 'task-6',
    title: 'Take a 25-minute evening walk',
    description: 'Step away from the screen after finishing the Flutter widget test run.',
    categoryId: 'wellness',
    priority: 'Low',
    dueDate: formatOffsetDate(0),
    isCompleted: true,
    createdAt: Date.now() - 10800000,
  },
];

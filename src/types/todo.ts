export type TaskPriority = 'Low' | 'Medium' | 'High';

export type AppScreen = 'home' | 'add' | 'categories';

export type WorkspaceTab = 'preview' | 'code' | 'guide' | 'submission';

export type ViewportMode = 'phone' | 'tablet';

export interface TaskCategory {
  id: string;
  name: string;
  color: string;
  tint: string;
  iconKey: 'briefcase' | 'book' | 'user' | 'heart' | 'folder' | 'star';
  description: string;
}

export interface TaskItem {
  id: string;
  title: string;
  description: string;
  categoryId: string;
  priority: TaskPriority;
  dueDate: string; // YYYY-MM-DD
  isCompleted: boolean;
  createdAt: number;
}

export interface FlutterSourceFile {
  id: string;
  path: string;
  folder: string;
  filename: string;
  language: 'dart' | 'yaml' | 'markdown';
  summary: string;
  code: string;
}

export interface ScreenshotItem {
  id: string;
  filename: string;
  screen: string;
  purpose: string;
  tip: string;
}

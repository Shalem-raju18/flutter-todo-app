/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from 'react';
import { FlutterPreview } from './components/FlutterPreview';
import { Header } from './components/Header';
import { ProjectGuideView } from './components/ProjectGuideView';
import { SourceCodeView } from './components/SourceCodeView';
import { SubmissionKitView } from './components/SubmissionKitView';
import { INITIAL_CATEGORIES, INITIAL_TASKS } from './data/initialTasks';
import { README_CONTENT } from './data/projectGuide';
import { TaskCategory, TaskItem, WorkspaceTab } from './types/todo';
import { downloadTextFile } from './utils/download';

const TASKS_STORAGE_KEY = 'taskflow_preview_tasks_v1';
const CATS_STORAGE_KEY = 'taskflow_preview_categories_v1';

interface ToastState {
  message: string;
  undoTask?: { task: TaskItem; index: number };
}

export default function App() {
  const [activeTab, setActiveTab] = useState<WorkspaceTab>('preview');

  const [categories, setCategories] = useState<TaskCategory[]>(() => {
    try {
      const saved = localStorage.getItem(CATS_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as TaskCategory[]) : INITIAL_CATEGORIES;
    } catch {
      return INITIAL_CATEGORIES;
    }
  });

  const [tasks, setTasks] = useState<TaskItem[]>(() => {
    try {
      const saved = localStorage.getItem(TASKS_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as TaskItem[]) : INITIAL_TASKS;
    } catch {
      return INITIAL_TASKS;
    }
  });

  const [toast, setToast] = useState<ToastState | null>(null);
  const toastTimer = useRef<number | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(tasks));
    } catch {
      // Ignore storage quota errors
    }
  }, [tasks]);

  useEffect(() => {
    try {
      localStorage.setItem(CATS_STORAGE_KEY, JSON.stringify(categories));
    } catch {
      // Ignore storage quota errors
    }
  }, [categories]);

  const showToast = (next: ToastState) => {
    if (toastTimer.current) {
      window.clearTimeout(toastTimer.current);
    }
    setToast(next);
    toastTimer.current = window.setTimeout(() => {
      setToast(null);
    }, 4500);
  };

  const handleAddTask = (input: Omit<TaskItem, 'id' | 'createdAt' | 'isCompleted'>) => {
    const newTask: TaskItem = {
      ...input,
      id: `task-${Date.now()}`,
      isCompleted: false,
      createdAt: Date.now(),
    };
    setTasks((prev) => [newTask, ...prev]);
    showToast({ message: `Added "${newTask.title}"` });
  };

  const handleToggleTask = (taskId: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId ? { ...task, isCompleted: !task.isCompleted } : task,
      ),
    );
  };

  const handleDeleteTask = (target: TaskItem) => {
    const index = tasks.findIndex((t) => t.id === target.id);
    if (index === -1) return;
    setTasks((prev) => prev.filter((t) => t.id !== target.id));
    showToast({
      message: `Deleted "${target.title}"`,
      undoTask: { task: target, index },
    });
  };

  const handleUndoDelete = () => {
    if (!toast?.undoTask) return;
    const { task, index } = toast.undoTask;
    setTasks((prev) => {
      const next = [...prev];
      const clampedIndex = Math.min(Math.max(index, 0), next.length);
      next.splice(clampedIndex, 0, task);
      return next;
    });
    setToast(null);
  };

  const handleAddCategory = (
    name: string,
    description: string,
    color: string,
    tint: string,
  ) => {
    const next: TaskCategory = {
      id: `cat-${Date.now()}`,
      name,
      description,
      color,
      tint,
      iconKey: 'folder',
    };
    setCategories((prev) => [...prev, next]);
    showToast({ message: `Created category "${name}"` });
  };

  const handleDownloadReadme = () => {
    downloadTextFile('README.md', README_CONTENT, 'text/markdown;charset=utf-8');
    showToast({ message: 'Downloaded README.md' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F8FB] text-[#0F172A]">
      <Header
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onDownloadReadme={handleDownloadReadme}
      />

      <main className="flex-1 pb-12">
        {activeTab === 'preview' && (
          <FlutterPreview
            tasks={tasks}
            categories={categories}
            onAddTask={handleAddTask}
            onToggleTask={handleToggleTask}
            onDeleteTask={handleDeleteTask}
            onAddCategory={handleAddCategory}
            onJumpToCode={() => setActiveTab('code')}
          />
        )}
        {activeTab === 'code' && <SourceCodeView />}
        {activeTab === 'guide' && <ProjectGuideView />}
        {activeTab === 'submission' && <SubmissionKitView />}
      </main>

      <footer className="border-t border-[#E2E8F0] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#64748B]">
          <span>Taskflow · Codomax Digital Solutions Module 02</span>
          <span>Flutter &amp; Dart Material 3 Starter Kit</span>
        </div>
      </footer>

      {/* Floating SnackBar matching Flutter's SnackBar with Undo */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 flex items-center gap-4 px-4 py-3 bg-[#0F172A] text-white text-sm rounded-xl shadow-lg max-w-[92vw]"
        >
          <span className="truncate">{toast.message}</span>
          {toast.undoTask && (
            <button
              type="button"
              onClick={handleUndoDelete}
              className="text-xs font-semibold text-[#7DD3FC] hover:text-white uppercase tracking-wide whitespace-nowrap shrink-0 cursor-pointer"
            >
              Undo
            </button>
          )}
        </div>
      )}
    </div>
  );
}

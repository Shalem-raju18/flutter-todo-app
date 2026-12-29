import { useMemo, useState } from 'react';
import {
  BookOpen,
  Briefcase,
  Calendar,
  Check,
  Folder,
  Heart,
  Home,
  LayoutGrid,
  Plus,
  PlusCircle,
  Search,
  Smartphone,
  Star,
  Tablet,
  Trash2,
  User,
  X,
} from 'lucide-react';
import { ASSET_PATHS } from '../data/initialTasks';
import {
  AppScreen,
  TaskCategory,
  TaskItem,
  TaskPriority,
  ViewportMode,
} from '../types/todo';

interface FlutterPreviewProps {
  tasks: TaskItem[];
  categories: TaskCategory[];
  onAddTask: (task: Omit<TaskItem, 'id' | 'createdAt' | 'isCompleted'>) => void;
  onToggleTask: (taskId: string) => void;
  onDeleteTask: (task: TaskItem) => void;
  onAddCategory: (name: string, description: string, color: string, tint: string) => void;
  onJumpToCode: () => void;
}

function CategoryIcon({ iconKey, color, size = 18 }: { iconKey: TaskCategory['iconKey']; color: string; size?: number }) {
  const props = { style: { color }, width: size, height: size, 'aria-hidden': true as const };
  switch (iconKey) {
    case 'briefcase':
      return <Briefcase {...props} />;
    case 'book':
      return <BookOpen {...props} />;
    case 'user':
      return <User {...props} />;
    case 'heart':
      return <Heart {...props} />;
    case 'star':
      return <Star {...props} />;
    default:
      return <Folder {...props} />;
  }
}

function formatShortDate(dateStr: string): string {
  if (!dateStr) return 'No date';
  const [year, month, day] = dateStr.split('-').map(Number);
  if (!year || !month || !day) return dateStr;
  const date = new Date(year, month - 1, day);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

function getDefaultDueDate(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

const PRIORITY_COLOR: Record<TaskPriority, string> = {
  Low: '#047857',
  Medium: '#B45309',
  High: '#DC2626',
};

const NEW_CAT_SWATCHES = [
  { color: '#0553B1', tint: '#EBF3FC', label: 'Cobalt' },
  { color: '#0F766E', tint: '#E8F6F4', label: 'Teal' },
  { color: '#B45309', tint: '#FEF5E7', label: 'Amber' },
  { color: '#475569', tint: '#F1F5F9', label: 'Slate' },
];

export function FlutterPreview({
  tasks,
  categories,
  onAddTask,
  onToggleTask,
  onDeleteTask,
  onAddCategory,
  onJumpToCode,
}: FlutterPreviewProps) {
  const [screen, setScreen] = useState<AppScreen>('home');
  const [viewport, setViewport] = useState<ViewportMode>('phone');
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [heroImgError, setHeroImgError] = useState(false);
  const [emptyImgError, setEmptyImgError] = useState(false);
  const [catImgError, setCatImgError] = useState(false);

  // Add Task Form state
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [categoryId, setCategoryId] = useState(categories[0]?.id ?? 'internship');
  const [priority, setPriority] = useState<TaskPriority>('Medium');
  const [dueDate, setDueDate] = useState(getDefaultDueDate());
  const [errors, setErrors] = useState<{ title?: string; dueDate?: string; categoryId?: string }>({});
  const [touchedSubmit, setTouchedSubmit] = useState(false);

  // New Category inline modal state
  const [showNewCategory, setShowNewCategory] = useState(false);
  const [newCatName, setNewCatName] = useState('');
  const [newCatDesc, setNewCatDesc] = useState('');
  const [newCatSwatchIdx, setNewCatSwatchIdx] = useState(0);
  const [newCatError, setNewCatError] = useState('');

  const completedCount = tasks.filter((t) => t.isCompleted).length;
  const pendingCount = tasks.length - completedCount;

  const filteredTasks = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return tasks.filter((task) => {
      const matchesCat = selectedCategoryId === null || task.categoryId === selectedCategoryId;
      const matchesSearch =
        !query ||
        task.title.toLowerCase().includes(query) ||
        task.description.toLowerCase().includes(query);
      return matchesCat && matchesSearch;
    });
  }, [tasks, selectedCategoryId, searchQuery]);

  const validateTaskForm = (nextTitle: string, nextDueDate: string, nextCatId: string) => {
    const nextErrors: { title?: string; dueDate?: string; categoryId?: string } = {};
    const trimmed = nextTitle.trim();
    if (!trimmed) {
      nextErrors.title = 'Please enter a task title.';
    } else if (trimmed.length < 3) {
      nextErrors.title = 'Title must be at least 3 characters long.';
    }
    if (!nextDueDate) {
      nextErrors.dueDate = 'Please select a due date.';
    }
    if (!nextCatId) {
      nextErrors.categoryId = 'Please pick a category.';
    }
    return nextErrors;
  };

  const handleTaskSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouchedSubmit(true);
    const formErrors = validateTaskForm(title, dueDate, categoryId);
    setErrors(formErrors);
    if (Object.keys(formErrors).length > 0) return;

    onAddTask({
      title: title.trim(),
      description: description.trim(),
      categoryId,
      priority,
      dueDate,
    });

    setTitle('');
    setDescription('');
    setPriority('Medium');
    setDueDate(getDefaultDueDate());
    setErrors({});
    setTouchedSubmit(false);
    setSelectedCategoryId(null);
    setScreen('home');
  };

  const handleResetForm = () => {
    setTitle('');
    setDescription('');
    setCategoryId(categories[0]?.id ?? 'internship');
    setPriority('Medium');
    setDueDate(getDefaultDueDate());
    setErrors({});
    setTouchedSubmit(false);
  };

  const handleCreateCategory = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newCatName.trim();
    if (trimmed.length < 2) {
      setNewCatError('Enter at least 2 characters.');
      return;
    }
    if (categories.some((c) => c.name.toLowerCase() === trimmed.toLowerCase())) {
      setNewCatError('A category with that name already exists.');
      return;
    }
    const swatch = NEW_CAT_SWATCHES[newCatSwatchIdx];
    onAddCategory(trimmed, newCatDesc.trim() || 'Custom task category', swatch.color, swatch.tint);
    setNewCatName('');
    setNewCatDesc('');
    setNewCatError('');
    setShowNewCategory(false);
  };

  const findCategory = (id: string) =>
    categories.find((c) => c.id === id) ?? categories[0];

  const isTablet = viewport === 'tablet';

  const navItems: { id: AppScreen; label: string; icon: typeof Home }[] = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'add', label: 'Add Task', icon: PlusCircle },
    { id: 'categories', label: 'Categories', icon: LayoutGrid },
  ];

  const screenTitle =
    screen === 'home' ? 'Taskflow' : screen === 'add' ? 'Add Task' : 'Categories';

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left column: Concise context & live checklist */}
        <div className="lg:col-span-4 space-y-6">
          <div>
            <p className="text-xs font-medium text-[#0553B1] mb-2">
              Codomax Digital Solutions · Module 02
            </p>
            <h1 className="text-3xl font-bold tracking-tight text-[#0F172A] leading-tight">
              Flutter To-Do App, built to submit
            </h1>
            <p className="mt-3 text-[15px] leading-relaxed text-[#475569]">
              Try all three screens interactively on the right. Every button, form
              validator, filter, category card, and undo snackbar mirrors the Dart
              source code included in this workspace.
            </p>
          </div>

          <div className="border-t border-[#E2E8F0] pt-5 grid grid-cols-3 gap-4 tabular-nums">
            <div>
              <div className="text-2xl font-bold text-[#0F172A]">{tasks.length}</div>
              <div className="text-xs text-[#64748B] mt-0.5">Total tasks</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-[#0553B1]">{completedCount}</div>
              <div className="text-xs text-[#64748B] mt-0.5">Completed</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-[#0F172A]">{categories.length}</div>
              <div className="text-xs text-[#64748B] mt-0.5">Categories</div>
            </div>
          </div>

          <div className="border-t border-[#E2E8F0] pt-5 space-y-3">
            <h2 className="text-sm font-semibold text-[#0F172A]">
              Preview responsive layout
            </h2>
            <div className="inline-flex items-center p-1 bg-[#EFF3F8] rounded-lg w-full">
              <button
                type="button"
                onClick={() => setViewport('phone')}
                className={`flex-1 inline-flex items-center justify-center gap-2 px-3 py-2 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  viewport === 'phone'
                    ? 'bg-white text-[#0F172A] shadow-sm'
                    : 'text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />
                Phone (NavigationBar)
              </button>
              <button
                type="button"
                onClick={() => setViewport('tablet')}
                className={`flex-1 inline-flex items-center justify-center gap-2 px-3 py-2 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  viewport === 'tablet'
                    ? 'bg-white text-[#0F172A] shadow-sm'
                    : 'text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                <Tablet className="w-3.5 h-3.5" aria-hidden="true" />
                Tablet (NavigationRail)
              </button>
            </div>
            <p className="text-xs text-[#64748B] leading-relaxed">
              Matches <span className="font-mono text-[#0F172A]">LayoutBuilder</span> breakpoint at{' '}
              <span className="font-mono tabular-nums text-[#0F172A]">720px</span> inside{' '}
              <span className="font-mono text-[#0F172A]">main_shell.dart</span>.
            </p>
          </div>

          <div className="border-t border-[#E2E8F0] pt-5 space-y-2.5">
            <h2 className="text-sm font-semibold text-[#0F172A]">Quick tests to try</h2>
            <ul className="space-y-2 text-xs text-[#475569] leading-relaxed">
              <li className="flex items-start gap-2">
                <span className="text-[#0553B1] font-mono font-semibold tabular-nums">1.</span>
                <button
                  type="button"
                  onClick={() => {
                    setScreen('add');
                    setTouchedSubmit(true);
                    setErrors(validateTaskForm('', dueDate, categoryId));
                  }}
                  className="text-left hover:text-[#0553B1] underline underline-offset-2 cursor-pointer"
                >
                  Trigger input validation on Add Task
                </button>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#0553B1] font-mono font-semibold tabular-nums">2.</span>
                <button
                  type="button"
                  onClick={() => setScreen('categories')}
                  className="text-left hover:text-[#0553B1] underline underline-offset-2 cursor-pointer"
                >
                  Browse Categories grid &amp; add a new group
                </button>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#0553B1] font-mono font-semibold tabular-nums">3.</span>
                <button
                  type="button"
                  onClick={onJumpToCode}
                  className="text-left hover:text-[#0553B1] underline underline-offset-2 cursor-pointer"
                >
                  Inspect all 15 Flutter, test &amp; README files
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Right column: Interactive Flutter device preview */}
        <div className="lg:col-span-8 flex justify-center">
          <div
            className={`w-full transition-all duration-200 bg-[#0F172A] rounded-[28px] p-3 shadow-[0_18px_50px_-20px_rgba(15,23,42,0.35)] ${
              isTablet ? 'max-w-[780px]' : 'max-w-[404px]'
            }`}
          >
            {/* Device screen surface */}
            <div className="bg-[#F6F8FB] rounded-[20px] overflow-hidden flex flex-col min-h-[660px] max-h-[700px] border border-[#1E293B]">
              {/* Simulated App Body with optional NavigationRail for Tablet */}
              <div className="flex flex-1 min-h-0">
                {isTablet && (
                  <aside
                    aria-label="Tablet navigation rail"
                    className="w-[88px] bg-white border-r border-[#E2E8F0] flex flex-col items-center py-5 gap-3 shrink-0"
                  >
                    {navItems.map((item) => {
                      const Icon = item.icon;
                      const active = screen === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setScreen(item.id)}
                          className={`w-16 py-2.5 rounded-xl flex flex-col items-center gap-1 transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#EBF3FC] text-[#0553B1]'
                              : 'text-[#64748B] hover:bg-[#F1F5F9] hover:text-[#0F172A]'
                          }`}
                        >
                          <Icon className="w-5 h-5" aria-hidden="true" />
                          <span className="text-[10px] font-semibold whitespace-nowrap">
                            {item.label}
                          </span>
                        </button>
                      );
                    })}
                  </aside>
                )}

                <div className="flex-1 flex flex-col min-w-0 min-h-0">
                  {/* Flutter Material 3 AppBar */}
                  <div className="h-14 px-4 bg-white border-b border-[#E2E8F0] flex items-center justify-between gap-3 shrink-0">
                    <h2
                      className="text-lg font-bold tracking-tight text-[#0F172A] truncate"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {screenTitle}
                    </h2>
                    {screen === 'home' && (
                      <button
                        type="button"
                        onClick={() => setScreen('add')}
                        className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-[#0553B1] hover:bg-[#EBF3FC] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <Plus className="w-4 h-4" aria-hidden="true" />
                        New Task
                      </button>
                    )}
                    {screen === 'categories' && (
                      <button
                        type="button"
                        onClick={() => setShowNewCategory(true)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-[#0553B1] hover:bg-[#EBF3FC] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <Plus className="w-4 h-4" aria-hidden="true" />
                        Add
                      </button>
                    )}
                  </div>

                  {/* Screen Content */}
                  <div className="flex-1 overflow-y-auto phone-scroll p-4 space-y-4">
                    {/* ---------------- HOME SCREEN ---------------- */}
                    {screen === 'home' && (
                      <>
                        {/* Hero Card with local generated Image.asset */}
                        <div className="bg-white border border-[#E2E8F0] rounded-2xl overflow-hidden">
                          <div className={`relative w-full bg-[#EDF3FA] ${isTablet ? 'h-36' : 'h-32'}`}>
                            {!heroImgError ? (
                              <img
                                src={ASSET_PATHS.heroBanner}
                                alt="Minimalist workspace desk with tablet showing completed tasks"
                                referrerPolicy="no-referrer"
                                onError={() => setHeroImgError(true)}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#EBF3FC] to-[#DCE8F8]">
                                <Check className="w-10 h-10 text-[#0553B1]" aria-hidden="true" />
                              </div>
                            )}
                          </div>
                          <div className="px-4 py-3.5 flex items-center justify-between gap-4">
                            <div>
                              <div className="text-sm font-bold text-[#0F172A]">Daily Progress</div>
                              <div className="text-xs text-[#475569] mt-0.5 tabular-nums">
                                {pendingCount} pending · {completedCount} completed
                              </div>
                            </div>
                            <div className="text-xl font-bold text-[#0553B1] font-mono tabular-nums">
                              {completedCount}/{tasks.length}
                            </div>
                          </div>
                        </div>

                        {/* Search input */}
                        <div className="relative">
                          <Search
                            className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                            aria-hidden="true"
                          />
                          <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search tasks..."
                            aria-label="Search tasks"
                            className="w-full pl-9 pr-8 py-2 text-xs bg-white border border-[#E2E8F0] rounded-xl text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#0553B1] focus:outline-none"
                          />
                          {searchQuery && (
                            <button
                              type="button"
                              aria-label="Clear search"
                              onClick={() => setSearchQuery('')}
                              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#0F172A] cursor-pointer"
                            >
                              <X className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                          )}
                        </div>

                        {/* Horizontal Category Filter Bar */}
                        <div className="flex items-center gap-2 overflow-x-auto pb-1">
                          <button
                            type="button"
                            onClick={() => setSelectedCategoryId(null)}
                            className={`px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                              selectedCategoryId === null
                                ? 'bg-[#0553B1] text-white'
                                : 'bg-white border border-[#E2E8F0] text-[#475569] hover:text-[#0F172A]'
                            }`}
                          >
                            All
                          </button>
                          {categories.map((cat) => {
                            const active = selectedCategoryId === cat.id;
                            return (
                              <button
                                key={cat.id}
                                type="button"
                                onClick={() => setSelectedCategoryId(cat.id)}
                                className={`px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                                  active
                                    ? 'bg-[#0553B1] text-white'
                                    : 'bg-white border border-[#E2E8F0] text-[#475569] hover:text-[#0F172A]'
                                }`}
                              >
                                {cat.name}
                              </button>
                            );
                          })}
                        </div>

                        {/* ListView of Task Cards or Empty State */}
                        {filteredTasks.length === 0 ? (
                          <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 text-center">
                            <div className="w-32 h-32 mx-auto rounded-xl overflow-hidden bg-[#F4F7FB] mb-4">
                              {!emptyImgError ? (
                                <img
                                  src={ASSET_PATHS.emptyState}
                                  alt="Clean checklist pad with a blue checkmark"
                                  referrerPolicy="no-referrer"
                                  onError={() => setEmptyImgError(true)}
                                  className="w-full h-full object-cover"
                                />
                              ) : (
                                <div className="w-full h-full flex items-center justify-center">
                                  <Check className="w-10 h-10 text-[#0553B1]" aria-hidden="true" />
                                </div>
                              )}
                            </div>
                            <h3 className="text-sm font-bold text-[#0F172A]">
                              No tasks in this view
                            </h3>
                            <p className="text-xs text-[#64748B] mt-1 max-w-[240px] mx-auto">
                              Add a new task or switch categories to see more items.
                            </p>
                            <button
                              type="button"
                              onClick={() => setScreen('add')}
                              className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#0553B1] hover:bg-[#04418C] rounded-xl cursor-pointer transition-colors"
                            >
                              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                              Add a Task
                            </button>
                          </div>
                        ) : (
                          <div className="space-y-2.5">
                            {filteredTasks.map((task) => {
                              const cat = findCategory(task.categoryId);
                              return (
                                <article
                                  key={task.id}
                                  className="bg-white border border-[#E2E8F0] rounded-2xl p-3.5 flex items-start gap-3 transition-colors hover:border-[#CBD5E1]"
                                >
                                  <button
                                    type="button"
                                    role="checkbox"
                                    aria-checked={task.isCompleted}
                                    aria-label={`Mark "${task.title}" as ${task.isCompleted ? 'incomplete' : 'complete'}`}
                                    onClick={() => onToggleTask(task.id)}
                                    className={`mt-0.5 w-5 h-5 rounded-md flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                                      task.isCompleted
                                        ? 'bg-[#0553B1] text-white'
                                        : 'border border-[#94A3B8] bg-white hover:border-[#0553B1]'
                                    }`}
                                  >
                                    {task.isCompleted && <Check className="w-3.5 h-3.5" strokeWidth={3} aria-hidden="true" />}
                                  </button>

                                  <div className="flex-1 min-w-0">
                                    <h3
                                      className={`text-sm font-semibold leading-snug ${
                                        task.isCompleted
                                          ? 'text-[#64748B] line-through'
                                          : 'text-[#0F172A]'
                                      }`}
                                    >
                                      {task.title}
                                    </h3>
                                    {task.description && (
                                      <p className="text-xs text-[#475569] mt-1 line-clamp-2 leading-relaxed">
                                        {task.description}
                                      </p>
                                    )}
                                    <div className="mt-2 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[11px] tabular-nums">
                                      <span className="font-semibold" style={{ color: cat.color }}>
                                        {cat.name}
                                      </span>
                                      <span aria-hidden="true" className="text-[#94A3B8]">·</span>
                                      <span
                                        className="font-medium"
                                        style={{ color: PRIORITY_COLOR[task.priority] }}
                                      >
                                        {task.priority} priority
                                      </span>
                                      <span aria-hidden="true" className="text-[#94A3B8]">·</span>
                                      <span className="text-[#64748B]">
                                        Due {formatShortDate(task.dueDate)}
                                      </span>
                                    </div>
                                  </div>

                                  <button
                                    type="button"
                                    aria-label={`Delete task "${task.title}"`}
                                    onClick={() => onDeleteTask(task)}
                                    className="w-8 h-8 rounded-lg flex items-center justify-center text-[#64748B] hover:text-[#DC2626] hover:bg-[#FEF2F2] transition-colors shrink-0 cursor-pointer"
                                  >
                                    <Trash2 className="w-4 h-4" aria-hidden="true" />
                                  </button>
                                </article>
                              );
                            })}
                          </div>
                        )}
                      </>
                    )}

                    {/* ---------------- ADD TASK SCREEN ---------------- */}
                    {screen === 'add' && (
                      <form onSubmit={handleTaskSubmit} noValidate className="max-w-lg mx-auto space-y-4">
                        <div className="bg-white border border-[#E2E8F0] rounded-2xl p-4 space-y-4">
                          <div>
                            <label htmlFor="flutter-title" className="block text-xs font-semibold text-[#0F172A] mb-1.5">
                              Task title
                            </label>
                            <input
                              id="flutter-title"
                              type="text"
                              value={title}
                              onChange={(e) => {
                                setTitle(e.target.value);
                                if (touchedSubmit) {
                                  setErrors(validateTaskForm(e.target.value, dueDate, categoryId));
                                }
                              }}
                              placeholder="e.g. Finish Flutter navigation lab"
                              aria-invalid={Boolean(errors.title)}
                              className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-xl text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none ${
                                errors.title
                                  ? 'border-[#DC2626] focus:border-[#DC2626]'
                                  : 'border-[#E2E8F0] focus:border-[#0553B1]'
                              }`}
                            />
                            {errors.title && (
                              <p role="alert" className="mt-1.5 text-xs font-medium text-[#DC2626]">
                                {errors.title}
                              </p>
                            )}
                          </div>

                          <div>
                            <div className="flex items-center justify-between mb-1.5">
                              <label htmlFor="flutter-notes" className="text-xs font-semibold text-[#0F172A]">
                                Notes (optional)
                              </label>
                              <span className="text-[11px] text-[#64748B] font-mono tabular-nums">
                                {description.length}/200
                              </span>
                            </div>
                            <textarea
                              id="flutter-notes"
                              rows={3}
                              maxLength={200}
                              value={description}
                              onChange={(e) => setDescription(e.target.value)}
                              placeholder="Add helpful details or checklist reminders..."
                              className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E2E8F0] rounded-xl text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#0553B1] focus:outline-none resize-none"
                            />
                          </div>

                          <div>
                            <label htmlFor="flutter-category" className="block text-xs font-semibold text-[#0F172A] mb-1.5">
                              Category
                            </label>
                            <select
                              id="flutter-category"
                              value={categoryId}
                              onChange={(e) => setCategoryId(e.target.value)}
                              className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E2E8F0] rounded-xl text-[#0F172A] focus:border-[#0553B1] focus:outline-none"
                            >
                              {categories.map((cat) => (
                                <option key={cat.id} value={cat.id}>
                                  {cat.name}
                                </option>
                              ))}
                            </select>
                          </div>

                          <div>
                            <span className="block text-xs font-semibold text-[#0F172A] mb-1.5">
                              Priority
                            </span>
                            <div className="grid grid-cols-3 gap-1 p-1 bg-[#EFF3F8] rounded-xl">
                              {(['Low', 'Medium', 'High'] as TaskPriority[]).map((level) => (
                                <button
                                  key={level}
                                  type="button"
                                  onClick={() => setPriority(level)}
                                  className={`py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                                    priority === level
                                      ? 'bg-white text-[#0F172A] shadow-sm'
                                      : 'text-[#475569] hover:text-[#0F172A]'
                                  }`}
                                >
                                  {level}
                                </button>
                              ))}
                            </div>
                          </div>

                          <div>
                            <label htmlFor="flutter-date" className="block text-xs font-semibold text-[#0F172A] mb-1.5">
                              Due date
                            </label>
                            <div className="relative">
                              <Calendar
                                className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                                aria-hidden="true"
                              />
                              <input
                                id="flutter-date"
                                type="date"
                                value={dueDate}
                                onChange={(e) => {
                                  setDueDate(e.target.value);
                                  if (touchedSubmit) {
                                    setErrors(validateTaskForm(title, e.target.value, categoryId));
                                  }
                                }}
                                className="w-full pl-9 pr-3 py-2.5 text-sm bg-white border border-[#E2E8F0] rounded-xl text-[#0F172A] font-mono tabular-nums focus:border-[#0553B1] focus:outline-none"
                              />
                            </div>
                            {errors.dueDate && (
                              <p role="alert" className="mt-1.5 text-xs font-medium text-[#DC2626]">
                                {errors.dueDate}
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={handleResetForm}
                            className="flex-1 h-11 text-sm font-semibold text-[#0F172A] bg-white border border-[#E2E8F0] hover:bg-[#F8FAFC] rounded-xl transition-colors cursor-pointer"
                          >
                            Clear
                          </button>
                          <button
                            type="submit"
                            className="flex-[2] h-11 text-sm font-semibold text-white bg-[#0553B1] hover:bg-[#04418C] active:scale-[0.98] rounded-xl transition-all cursor-pointer"
                          >
                            Save Task
                          </button>
                        </div>
                      </form>
                    )}

                    {/* ---------------- CATEGORIES SCREEN ---------------- */}
                    {screen === 'categories' && (
                      <>
                        <div className="rounded-2xl overflow-hidden border border-[#E2E8F0] bg-[#EEF3F9]">
                          <div className={isTablet ? 'h-32' : 'h-28'}>
                            {!catImgError ? (
                              <img
                                src={ASSET_PATHS.categoriesBanner}
                                alt="Neatly stacked colored file folders representing task categories"
                                referrerPolicy="no-referrer"
                                onError={() => setCatImgError(true)}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center">
                                <LayoutGrid className="w-9 h-9 text-[#0553B1]" aria-hidden="true" />
                              </div>
                            )}
                          </div>
                        </div>

                        <div className={`grid gap-3 ${isTablet ? 'grid-cols-3' : 'grid-cols-2'}`}>
                          {categories.map((cat) => {
                            const catTasks = tasks.filter((t) => t.categoryId === cat.id);
                            const done = catTasks.filter((t) => t.isCompleted).length;
                            const pct = catTasks.length === 0 ? 0 : Math.round((done / catTasks.length) * 100);
                            return (
                              <button
                                key={cat.id}
                                type="button"
                                onClick={() => {
                                  setSelectedCategoryId(cat.id);
                                  setScreen('home');
                                }}
                                className="bg-white border border-[#E2E8F0] hover:border-[#CBD5E1] rounded-2xl p-4 text-left flex flex-col justify-between gap-4 transition-colors cursor-pointer"
                              >
                                <div
                                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                                  style={{ backgroundColor: cat.tint }}
                                >
                                  <CategoryIcon iconKey={cat.iconKey} color={cat.color} size={19} />
                                </div>
                                <div>
                                  <div className="text-sm font-bold text-[#0F172A] truncate">
                                    {cat.name}
                                  </div>
                                  <div className="text-[11px] text-[#64748B] mt-0.5 tabular-nums">
                                    {done} of {catTasks.length} done
                                  </div>
                                  <div className="mt-2.5 h-1.5 w-full bg-[#EFF3F8] rounded-full overflow-hidden">
                                    <div
                                      className="h-full rounded-full transition-all duration-200"
                                      style={{ width: `${pct}%`, backgroundColor: cat.color }}
                                    />
                                  </div>
                                </div>
                              </button>
                            );
                          })}
                        </div>

                        {showNewCategory && (
                          <form
                            onSubmit={handleCreateCategory}
                            className="bg-white border border-[#CBD5E1] rounded-2xl p-4 space-y-3"
                          >
                            <div className="flex items-center justify-between">
                              <h3 className="text-sm font-bold text-[#0F172A]">New Category</h3>
                              <button
                                type="button"
                                onClick={() => {
                                  setShowNewCategory(false);
                                  setNewCatError('');
                                }}
                                className="text-[#64748B] hover:text-[#0F172A] cursor-pointer"
                                aria-label="Close new category form"
                              >
                                <X className="w-4 h-4" aria-hidden="true" />
                              </button>
                            </div>
                            <div>
                              <input
                                type="text"
                                value={newCatName}
                                onChange={(e) => {
                                  setNewCatName(e.target.value);
                                  setNewCatError('');
                                }}
                                placeholder="e.g. Portfolio, Errands"
                                className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-xl focus:border-[#0553B1] focus:outline-none"
                              />
                              {newCatError && (
                                <p className="text-xs text-[#DC2626] mt-1">{newCatError}</p>
                              )}
                            </div>
                            <input
                              type="text"
                              value={newCatDesc}
                              onChange={(e) => setNewCatDesc(e.target.value)}
                              placeholder="Short description (optional)"
                              className="w-full px-3 py-2 text-xs border border-[#E2E8F0] rounded-xl focus:border-[#0553B1] focus:outline-none"
                            />
                            <div className="flex items-center gap-2">
                              {NEW_CAT_SWATCHES.map((swatch, idx) => (
                                <button
                                  key={swatch.label}
                                  type="button"
                                  onClick={() => setNewCatSwatchIdx(idx)}
                                  aria-label={`Select ${swatch.label} color`}
                                  className={`w-7 h-7 rounded-full cursor-pointer transition-transform ${
                                    newCatSwatchIdx === idx ? 'ring-2 ring-offset-2 ring-[#0F172A]' : ''
                                  }`}
                                  style={{ backgroundColor: swatch.color }}
                                />
                              ))}
                              <div className="flex-1" />
                              <button
                                type="submit"
                                className="px-4 py-1.5 text-xs font-semibold text-white bg-[#0553B1] hover:bg-[#04418C] rounded-lg cursor-pointer"
                              >
                                Create
                              </button>
                            </div>
                          </form>
                        )}
                      </>
                    )}
                  </div>

                  {/* Flutter Material 3 Bottom NavigationBar (phone only) */}
                  {!isTablet && (
                    <nav
                      aria-label="App bottom navigation"
                      className="h-16 bg-white border-t border-[#E2E8F0] grid grid-cols-3 shrink-0"
                    >
                      {navItems.map((item) => {
                        const Icon = item.icon;
                        const active = screen === item.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => setScreen(item.id)}
                            className="flex flex-col items-center justify-center gap-1 cursor-pointer transition-colors"
                          >
                            <span
                              className={`px-4 py-1 rounded-full transition-colors ${
                                active ? 'bg-[#EBF3FC] text-[#0553B1]' : 'text-[#64748B]'
                              }`}
                            >
                              <Icon className="w-5 h-5" aria-hidden="true" />
                            </span>
                            <span
                              className={`text-[11px] font-medium ${
                                active ? 'text-[#0553B1]' : 'text-[#64748B]'
                              }`}
                            >
                              {item.label}
                            </span>
                          </button>
                        );
                      })}
                    </nav>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

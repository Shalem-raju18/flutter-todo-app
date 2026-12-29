import { FlutterSourceFile } from '../types/todo';
import { README_CONTENT } from './projectGuide';

export const FLUTTER_SOURCE_FILES: FlutterSourceFile[] = [
  {
    id: 'pubspec',
    path: 'pubspec.yaml',
    folder: 'root',
    filename: 'pubspec.yaml',
    language: 'yaml',
    summary: 'Registers Flutter SDK, Material icons, and local image assets under assets/images/.',
    code: `name: codomax_todo_app
description: Taskflow - Responsive Flutter To-Do App for Codomax Digital Solutions Module 02.
publish_to: 'none'
version: 1.0.0+1

environment:
  sdk: '>=3.3.0 <4.0.0'

dependencies:
  flutter:
    sdk: flutter
  cupertino_icons: ^1.0.8

dev_dependencies:
  flutter_test:
    sdk: flutter
  flutter_lints: ^4.0.0

flutter:
  uses-material-design: true

  # Register all local image assets used by Image.asset()
  assets:
    - assets/images/hero_banner.png
    - assets/images/empty_state.png
    - assets/images/categories_banner.png`,
  },
  {
    id: 'main',
    path: 'lib/main.dart',
    folder: 'lib',
    filename: 'main.dart',
    language: 'dart',
    summary: 'Application entry point configuring MaterialApp, theme, and MainShell.',
    code: `import 'package:flutter/material.dart';
import 'screens/main_shell.dart';
import 'theme/app_theme.dart';

void main() {
  runApp(const TaskflowApp());
}

class TaskflowApp extends StatelessWidget {
  const TaskflowApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Taskflow To-Do',
      debugShowCheckedModeBanner: false,
      theme: AppTheme.lightTheme,
      home: const MainShell(),
    );
  }
}`,
  },
  {
    id: 'theme',
    path: 'lib/theme/app_theme.dart',
    folder: 'lib/theme',
    filename: 'app_theme.dart',
    language: 'dart',
    summary: 'Centralized Material 3 color palette, card surface, input fields, and button styles.',
    code: `import 'package:flutter/material.dart';

class AppTheme {
  static const Color primaryBlue = Color(0xFF0553B1);
  static const Color canvasColor = Color(0xFFF6F8FB);
  static const Color surfaceColor = Color(0xFFFFFFFF);
  static const Color inkPrimary = Color(0xFF0F172A);
  static const Color inkSecondary = Color(0xFF475569);
  static const Color borderColor = Color(0xFFE2E8F0);

  static ThemeData get lightTheme {
    final ColorScheme colorScheme = ColorScheme.fromSeed(
      seedColor: primaryBlue,
      brightness: Brightness.light,
      surface: surfaceColor,
    );

    return ThemeData(
      useMaterial3: true,
      colorScheme: colorScheme,
      scaffoldBackgroundColor: canvasColor,
      appBarTheme: const AppBarTheme(
        backgroundColor: surfaceColor,
        foregroundColor: inkPrimary,
        elevation: 0,
        scrolledUnderElevation: 0.5,
        centerTitle: false,
        titleTextStyle: TextStyle(
          color: inkPrimary,
          fontSize: 20,
          fontWeight: FontWeight.w700,
          letterSpacing: -0.3,
        ),
      ),
      inputDecorationTheme: InputDecorationTheme(
        filled: true,
        fillColor: surfaceColor,
        contentPadding: const EdgeInsets.symmetric(
          horizontal: 14,
          vertical: 14,
        ),
        border: OutlineInputBorder(
          borderRadius: BorderRadius.circular(12),
          borderSide: const BorderSide(color: borderColor),
        ),
        enabledBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(12),
          borderSide: const BorderSide(color: borderColor),
        ),
        focusedBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(12),
          borderSide: const BorderSide(color: primaryBlue, width: 1.6),
        ),
        errorBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(12),
          borderSide: const BorderSide(color: Color(0xFFDC2626)),
        ),
      ),
      filledButtonTheme: FilledButtonThemeData(
        style: FilledButton.styleFrom(
          backgroundColor: primaryBlue,
          foregroundColor: Colors.white,
          minimumSize: const Size(0, 48),
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(12),
          ),
          textStyle: const TextStyle(
            fontSize: 15,
            fontWeight: FontWeight.w600,
          ),
        ),
      ),
      outlinedButtonTheme: OutlinedButtonThemeData(
        style: OutlinedButton.styleFrom(
          foregroundColor: inkPrimary,
          minimumSize: const Size(0, 48),
          side: const BorderSide(color: borderColor),
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(12),
          ),
        ),
      ),
    );
  }
}`,
  },
  {
    id: 'model-category',
    path: 'lib/models/task_category.dart',
    folder: 'lib/models',
    filename: 'task_category.dart',
    language: 'dart',
    summary: 'Immutable data model representing a task category with icon and color theme.',
    code: `import 'package:flutter/material.dart';

class TaskCategory {
  const TaskCategory({
    required this.id,
    required this.name,
    required this.description,
    required this.color,
    required this.tint,
    required this.icon,
  });

  final String id;
  final String name;
  final String description;
  final Color color;
  final Color tint;
  final IconData icon;
}`,
  },
  {
    id: 'model-task',
    path: 'lib/models/task_item.dart',
    folder: 'lib/models',
    filename: 'task_item.dart',
    language: 'dart',
    summary: 'Strongly typed TaskItem class with TaskPriority enum and copyWith helper.',
    code: `import 'package:flutter/material.dart';

enum TaskPriority { low, medium, high }

extension TaskPriorityX on TaskPriority {
  String get label {
    switch (this) {
      case TaskPriority.low:
        return 'Low';
      case TaskPriority.medium:
        return 'Medium';
      case TaskPriority.high:
        return 'High';
    }
  }

  Color get color {
    switch (this) {
      case TaskPriority.low:
        return const Color(0xFF047857);
      case TaskPriority.medium:
        return const Color(0xFFB45309);
      case TaskPriority.high:
        return const Color(0xFFDC2626);
    }
  }
}

class TaskItem {
  const TaskItem({
    required this.id,
    required this.title,
    required this.description,
    required this.categoryId,
    required this.priority,
    required this.dueDate,
    this.isCompleted = false,
  });

  final String id;
  final String title;
  final String description;
  final String categoryId;
  final TaskPriority priority;
  final DateTime dueDate;
  final bool isCompleted;

  TaskItem copyWith({
    String? id,
    String? title,
    String? description,
    String? categoryId,
    TaskPriority? priority,
    DateTime? dueDate,
    bool? isCompleted,
  }) {
    return TaskItem(
      id: id ?? this.id,
      title: title ?? this.title,
      description: description ?? this.description,
      categoryId: categoryId ?? this.categoryId,
      priority: priority ?? this.priority,
      dueDate: dueDate ?? this.dueDate,
      isCompleted: isCompleted ?? this.isCompleted,
    );
  }
}`,
  },
  {
    id: 'sample-data',
    path: 'lib/data/sample_data.dart',
    folder: 'lib/data',
    filename: 'sample_data.dart',
    language: 'dart',
    summary: 'Initial starter categories and tasks displayed when the app launches.',
    code: `import 'package:flutter/material.dart';
import '../models/task_category.dart';
import '../models/task_item.dart';

class SampleData {
  static const List<TaskCategory> categories = [
    TaskCategory(
      id: 'internship',
      name: 'Internship',
      description: 'Codomax module deliverables and reviews',
      color: Color(0xFF0553B1),
      tint: Color(0xFFEBF3FC),
      icon: Icons.work_outline_rounded,
    ),
    TaskCategory(
      id: 'study',
      name: 'Study',
      description: 'Flutter docs, Dart practice, and notes',
      color: Color(0xFF0F766E),
      tint: Color(0xFFE8F6F4),
      icon: Icons.menu_book_rounded,
    ),
    TaskCategory(
      id: 'personal',
      name: 'Personal',
      description: 'Daily errands and personal planning',
      color: Color(0xFFB45309),
      tint: Color(0xFFFEF5E7),
      icon: Icons.person_outline_rounded,
    ),
    TaskCategory(
      id: 'wellness',
      name: 'Wellness',
      description: 'Breaks, exercise, and sleep routine',
      color: Color(0xFF475569),
      tint: Color(0xFFF1F5F9),
      icon: Icons.favorite_border_rounded,
    ),
  ];

  static List<TaskItem> initialTasks() {
    final DateTime today = DateTime.now();
    return [
      TaskItem(
        id: 'task-1',
        title: 'Design Home screen task cards',
        description:
            'Use Material 3 Card widget with category label, priority text, and delete action.',
        categoryId: 'internship',
        priority: TaskPriority.high,
        dueDate: today,
        isCompleted: true,
      ),
      TaskItem(
        id: 'task-2',
        title: 'Add form validation on Add Task screen',
        description:
            'Require at least 3 characters for title and verify due date is set.',
        categoryId: 'internship',
        priority: TaskPriority.high,
        dueDate: today.add(const Duration(days: 1)),
      ),
      TaskItem(
        id: 'task-3',
        title: 'Review LayoutBuilder responsive breakpoints',
        description:
            'Switch from bottom NavigationBar on phones to NavigationRail on tablets.',
        categoryId: 'study',
        priority: TaskPriority.medium,
        dueDate: today.add(const Duration(days: 2)),
      ),
      TaskItem(
        id: 'task-4',
        title: 'Export screenshots for Module 02 submission',
        description:
            'Capture Home, Add Task validation error, Categories grid, and tablet layout.',
        categoryId: 'internship',
        priority: TaskPriority.medium,
        dueDate: today.add(const Duration(days: 3)),
      ),
      TaskItem(
        id: 'task-5',
        title: 'Pick up notebooks and desk supplies',
        description: 'Restock grid paper pad for sketching mobile wireframes.',
        categoryId: 'personal',
        priority: TaskPriority.low,
        dueDate: today.add(const Duration(days: 4)),
      ),
      TaskItem(
        id: 'task-6',
        title: 'Take a 25-minute evening walk',
        description:
            'Step away from the screen after finishing the Flutter widget test run.',
        categoryId: 'wellness',
        priority: TaskPriority.low,
        dueDate: today,
        isCompleted: true,
      ),
    ];
  }
}`,
  },
  {
    id: 'widget-task-card',
    path: 'lib/widgets/task_card.dart',
    folder: 'lib/widgets',
    filename: 'task_card.dart',
    language: 'dart',
    summary: 'Reusable Card displaying checkbox toggle, task copy, metadata row, and delete button.',
    code: `import 'package:flutter/material.dart';
import '../models/task_category.dart';
import '../models/task_item.dart';
import '../theme/app_theme.dart';

class TaskCard extends StatelessWidget {
  const TaskCard({
    super.key,
    required this.task,
    required this.category,
    required this.onToggleComplete,
    required this.onDelete,
  });

  final TaskItem task;
  final TaskCategory category;
  final VoidCallback onToggleComplete;
  final VoidCallback onDelete;

  String _formatDate(DateTime date) {
    const List<String> months = [
      'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
      'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
    ];
    return '\${months[date.month - 1]} \${date.day}';
  }

  @override
  Widget build(BuildContext context) {
    return Card(
      elevation: 0,
      margin: EdgeInsets.zero,
      color: AppTheme.surfaceColor,
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(14),
        side: const BorderSide(color: AppTheme.borderColor),
      ),
      child: Padding(
        padding: const EdgeInsets.all(14),
        child: Row(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Checkbox(
              value: task.isCompleted,
              onChanged: (_) => onToggleComplete(),
              activeColor: AppTheme.primaryBlue,
              shape: RoundedRectangleBorder(
                borderRadius: BorderRadius.circular(5),
              ),
            ),
            const SizedBox(width: 6),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    task.title,
                    style: TextStyle(
                      fontSize: 15,
                      fontWeight: FontWeight.w600,
                      color: task.isCompleted
                          ? const Color(0xFF64748B)
                          : AppTheme.inkPrimary,
                      decoration: task.isCompleted
                          ? TextDecoration.lineThrough
                          : null,
                    ),
                  ),
                  if (task.description.isNotEmpty) ...[
                    const SizedBox(height: 4),
                    Text(
                      task.description,
                      maxLines: 2,
                      overflow: TextOverflow.ellipsis,
                      style: const TextStyle(
                        fontSize: 13,
                        height: 1.4,
                        color: AppTheme.inkSecondary,
                      ),
                    ),
                  ],
                  const SizedBox(height: 10),
                  Wrap(
                    spacing: 6,
                    runSpacing: 4,
                    crossAxisAlignment: WrapCrossAlignment.center,
                    children: [
                      Text(
                        category.name,
                        style: TextStyle(
                          fontSize: 12,
                          fontWeight: FontWeight.w600,
                          color: category.color,
                        ),
                      ),
                      const Text(
                        '·',
                        style: TextStyle(color: Color(0xFF94A3B8)),
                      ),
                      Text(
                        '\${task.priority.label} priority',
                        style: TextStyle(
                          fontSize: 12,
                          fontWeight: FontWeight.w500,
                          color: task.priority.color,
                        ),
                      ),
                      const Text(
                        '·',
                        style: TextStyle(color: Color(0xFF94A3B8)),
                      ),
                      Text(
                        'Due \${_formatDate(task.dueDate)}',
                        style: const TextStyle(
                          fontSize: 12,
                          color: Color(0xFF64748B),
                        ),
                      ),
                    ],
                  ),
                ],
              ),
            ),
            IconButton(
              tooltip: 'Delete task',
              onPressed: onDelete,
              icon: const Icon(
                Icons.delete_outline_rounded,
                size: 20,
                color: Color(0xFF64748B),
              ),
            ),
          ],
        ),
      ),
    );
  }
}`,
  },
  {
    id: 'widget-category-card',
    path: 'lib/widgets/category_card.dart',
    folder: 'lib/widgets',
    filename: 'category_card.dart',
    language: 'dart',
    summary: 'Grid card showing category icon, task totals, completion bar, and tap-to-filter action.',
    code: `import 'package:flutter/material.dart';
import '../models/task_category.dart';
import '../theme/app_theme.dart';

class CategoryCard extends StatelessWidget {
  const CategoryCard({
    super.key,
    required this.category,
    required this.totalTasks,
    required this.completedTasks,
    required this.onTap,
  });

  final TaskCategory category;
  final int totalTasks;
  final int completedTasks;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    final double progress =
        totalTasks == 0 ? 0 : completedTasks / totalTasks;

    return Card(
      elevation: 0,
      margin: EdgeInsets.zero,
      color: AppTheme.surfaceColor,
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(14),
        side: const BorderSide(color: AppTheme.borderColor),
      ),
      child: InkWell(
        borderRadius: BorderRadius.circular(14),
        onTap: onTap,
        child: Padding(
          padding: const EdgeInsets.all(16),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Container(
                width: 40,
                height: 40,
                decoration: BoxDecoration(
                  color: category.tint,
                  borderRadius: BorderRadius.circular(10),
                ),
                child: Icon(
                  category.icon,
                  color: category.color,
                  size: 20,
                ),
              ),
              Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    category.name,
                    maxLines: 1,
                    overflow: TextOverflow.ellipsis,
                    style: const TextStyle(
                      fontSize: 15,
                      fontWeight: FontWeight.w700,
                      color: AppTheme.inkPrimary,
                    ),
                  ),
                  const SizedBox(height: 4),
                  Text(
                    '$completedTasks of $totalTasks done',
                    style: const TextStyle(
                      fontSize: 12,
                      color: AppTheme.inkSecondary,
                    ),
                  ),
                  const SizedBox(height: 10),
                  ClipRRect(
                    borderRadius: BorderRadius.circular(4),
                    child: LinearProgressIndicator(
                      value: progress,
                      minHeight: 6,
                      backgroundColor: const Color(0xFFEFF3F8),
                      valueColor: AlwaysStoppedAnimation<Color>(
                        category.color,
                      ),
                    ),
                  ),
                ],
              ),
            ],
          ),
        ),
      ),
    );
  }
}`,
  },
  {
    id: 'widget-empty-state',
    path: 'lib/widgets/empty_state.dart',
    folder: 'lib/widgets',
    filename: 'empty_state.dart',
    language: 'dart',
    summary: 'Displays the local empty_state.png image asset with a call-to-action button.',
    code: `import 'package:flutter/material.dart';
import '../theme/app_theme.dart';

class EmptyState extends StatelessWidget {
  const EmptyState({
    super.key,
    required this.title,
    required this.message,
    required this.onAddTask,
  });

  final String title;
  final String message;
  final VoidCallback onAddTask;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.all(24),
      decoration: BoxDecoration(
        color: AppTheme.surfaceColor,
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: AppTheme.borderColor),
      ),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          ClipRRect(
            borderRadius: BorderRadius.circular(12),
            child: Image.asset(
              'assets/images/empty_state.png',
              width: 148,
              height: 148,
              fit: BoxFit.cover,
              errorBuilder: (context, error, stackTrace) {
                return Container(
                  width: 148,
                  height: 148,
                  color: const Color(0xFFEFF3F8),
                  child: const Icon(
                    Icons.task_alt_rounded,
                    size: 48,
                    color: AppTheme.primaryBlue,
                  ),
                );
              },
            ),
          ),
          const SizedBox(height: 16),
          Text(
            title,
            textAlign: TextAlign.center,
            style: const TextStyle(
              fontSize: 16,
              fontWeight: FontWeight.w700,
              color: AppTheme.inkPrimary,
            ),
          ),
          const SizedBox(height: 6),
          Text(
            message,
            textAlign: TextAlign.center,
            style: const TextStyle(
              fontSize: 13,
              height: 1.45,
              color: AppTheme.inkSecondary,
            ),
          ),
          const SizedBox(height: 16),
          FilledButton.icon(
            onPressed: onAddTask,
            icon: const Icon(Icons.add_rounded, size: 18),
            label: const Text('Add a Task'),
          ),
        ],
      ),
    );
  }
}`,
  },
  {
    id: 'screen-shell',
    path: 'lib/screens/main_shell.dart',
    folder: 'lib/screens',
    filename: 'main_shell.dart',
    language: 'dart',
    summary: 'Holds shared app state and switches between NavigationBar and NavigationRail responsively.',
    code: `import 'package:flutter/material.dart';
import '../data/sample_data.dart';
import '../models/task_category.dart';
import '../models/task_item.dart';
import 'add_task_screen.dart';
import 'categories_screen.dart';
import 'home_screen.dart';

class MainShell extends StatefulWidget {
  const MainShell({super.key});

  @override
  State<MainShell> createState() => _MainShellState();
}

class _MainShellState extends State<MainShell> {
  int _selectedIndex = 0;
  String? _selectedCategoryFilter;

  final List<TaskCategory> _categories = List.of(SampleData.categories);
  final List<TaskItem> _tasks = SampleData.initialTasks();

  void _addTask(TaskItem task) {
    setState(() {
      _tasks.insert(0, task);
      _selectedCategoryFilter = null;
      _selectedIndex = 0;
    });

    ScaffoldMessenger.of(context)
      ..hideCurrentSnackBar()
      ..showSnackBar(
        SnackBar(
          content: Text('Added "\${task.title}"'),
          behavior: SnackBarBehavior.floating,
        ),
      );
  }

  void _toggleTask(String taskId) {
    setState(() {
      final int idx = _tasks.indexWhere((t) => t.id == taskId);
      if (idx != -1) {
        final TaskItem current = _tasks[idx];
        _tasks[idx] = current.copyWith(isCompleted: !current.isCompleted);
      }
    });
  }

  void _deleteTask(TaskItem task) {
    final int removedIndex = _tasks.indexWhere((t) => t.id == task.id);
    if (removedIndex == -1) return;

    setState(() {
      _tasks.removeAt(removedIndex);
    });

    ScaffoldMessenger.of(context)
      ..hideCurrentSnackBar()
      ..showSnackBar(
        SnackBar(
          content: Text('Deleted "\${task.title}"'),
          behavior: SnackBarBehavior.floating,
          action: SnackBarAction(
            label: 'Undo',
            onPressed: () {
              setState(() {
                _tasks.insert(removedIndex, task);
              });
            },
          ),
        ),
      );
  }

  void _addCategory(TaskCategory category) {
    setState(() {
      _categories.add(category);
    });
  }

  void _openCategoryOnHome(String categoryId) {
    setState(() {
      _selectedCategoryFilter = categoryId;
      _selectedIndex = 0;
    });
  }

  @override
  Widget build(BuildContext context) {
    final List<Widget> screens = [
      HomeScreen(
        tasks: _tasks,
        categories: _categories,
        selectedCategoryId: _selectedCategoryFilter,
        onSelectCategory: (id) {
          setState(() => _selectedCategoryFilter = id);
        },
        onToggleTask: _toggleTask,
        onDeleteTask: _deleteTask,
        onNavigateToAdd: () {
          setState(() => _selectedIndex = 1);
        },
      ),
      AddTaskScreen(
        categories: _categories,
        onCreateTask: _addTask,
        onCancel: () {
          setState(() => _selectedIndex = 0);
        },
      ),
      CategoriesScreen(
        categories: _categories,
        tasks: _tasks,
        onOpenCategory: _openCategoryOnHome,
        onAddCategory: _addCategory,
      ),
    ];

    return LayoutBuilder(
      builder: (context, constraints) {
        final bool isWide = constraints.maxWidth >= 720;

        return Scaffold(
          body: Row(
            children: [
              if (isWide)
                NavigationRail(
                  selectedIndex: _selectedIndex,
                  onDestinationSelected: (index) {
                    setState(() => _selectedIndex = index);
                  },
                  labelType: NavigationRailLabelType.all,
                  destinations: const [
                    NavigationRailDestination(
                      icon: Icon(Icons.home_outlined),
                      selectedIcon: Icon(Icons.home_rounded),
                      label: Text('Home'),
                    ),
                    NavigationRailDestination(
                      icon: Icon(Icons.add_circle_outline_rounded),
                      selectedIcon: Icon(Icons.add_circle_rounded),
                      label: Text('Add Task'),
                    ),
                    NavigationRailDestination(
                      icon: Icon(Icons.grid_view_outlined),
                      selectedIcon: Icon(Icons.grid_view_rounded),
                      label: Text('Categories'),
                    ),
                  ],
                ),
              if (isWide) const VerticalDivider(width: 1),
              Expanded(
                child: IndexedStack(
                  index: _selectedIndex,
                  children: screens,
                ),
              ),
            ],
          ),
          bottomNavigationBar: isWide
              ? null
              : NavigationBar(
                  selectedIndex: _selectedIndex,
                  onDestinationSelected: (index) {
                    setState(() => _selectedIndex = index);
                  },
                  destinations: const [
                    NavigationDestination(
                      icon: Icon(Icons.home_outlined),
                      selectedIcon: Icon(Icons.home_rounded),
                      label: 'Home',
                    ),
                    NavigationDestination(
                      icon: Icon(Icons.add_circle_outline_rounded),
                      selectedIcon: Icon(Icons.add_circle_rounded),
                      label: 'Add Task',
                    ),
                    NavigationDestination(
                      icon: Icon(Icons.grid_view_outlined),
                      selectedIcon: Icon(Icons.grid_view_rounded),
                      label: 'Categories',
                    ),
                  ],
                ),
        );
      },
    );
  }
}`,
  },
  {
    id: 'screen-home',
    path: 'lib/screens/home_screen.dart',
    folder: 'lib/screens',
    filename: 'home_screen.dart',
    language: 'dart',
    summary: 'Home screen with hero Image.asset banner, summary metrics, filter tabs, and ListView.builder.',
    code: `import 'package:flutter/material.dart';
import '../models/task_category.dart';
import '../models/task_item.dart';
import '../theme/app_theme.dart';
import '../widgets/empty_state.dart';
import '../widgets/task_card.dart';

class HomeScreen extends StatelessWidget {
  const HomeScreen({
    super.key,
    required this.tasks,
    required this.categories,
    required this.selectedCategoryId,
    required this.onSelectCategory,
    required this.onToggleTask,
    required this.onDeleteTask,
    required this.onNavigateToAdd,
  });

  final List<TaskItem> tasks;
  final List<TaskCategory> categories;
  final String? selectedCategoryId;
  final ValueChanged<String?> onSelectCategory;
  final ValueChanged<String> onToggleTask;
  final ValueChanged<TaskItem> onDeleteTask;
  final VoidCallback onNavigateToAdd;

  TaskCategory _findCategory(String id) {
    return categories.firstWhere(
      (c) => c.id == id,
      orElse: () => categories.first,
    );
  }

  @override
  Widget build(BuildContext context) {
    final int completedCount = tasks.where((t) => t.isCompleted).length;
    final int pendingCount = tasks.length - completedCount;

    final List<TaskItem> filteredTasks = selectedCategoryId == null
        ? tasks
        : tasks.where((t) => t.categoryId == selectedCategoryId).toList();

    return Scaffold(
      appBar: AppBar(
        title: const Text('Taskflow'),
        actions: [
          Padding(
            padding: const EdgeInsets.only(right: 12),
            child: TextButton.icon(
              onPressed: onNavigateToAdd,
              icon: const Icon(Icons.add_rounded, size: 18),
              label: const Text('New Task'),
            ),
          ),
        ],
      ),
      body: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          // Hero card featuring local image asset
          Container(
            clipBehavior: Clip.antiAlias,
            decoration: BoxDecoration(
              color: AppTheme.surfaceColor,
              borderRadius: BorderRadius.circular(16),
              border: Border.all(color: AppTheme.borderColor),
            ),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                AspectRatio(
                  aspectRatio: 16 / 7,
                  child: Image.asset(
                    'assets/images/hero_banner.png',
                    fit: BoxFit.cover,
                    errorBuilder: (context, error, stackTrace) {
                      return Container(color: const Color(0xFFEBF3FC));
                    },
                  ),
                ),
                Padding(
                  padding: const EdgeInsets.all(16),
                  child: Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      Expanded(
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            const Text(
                              'Daily Progress',
                              style: TextStyle(
                                fontSize: 16,
                                fontWeight: FontWeight.w700,
                                color: AppTheme.inkPrimary,
                              ),
                            ),
                            const SizedBox(height: 2),
                            Text(
                              '$pendingCount pending · $completedCount completed',
                              style: const TextStyle(
                                fontSize: 13,
                                color: AppTheme.inkSecondary,
                              ),
                            ),
                          ],
                        ),
                      ),
                      Text(
                        '$completedCount/\${tasks.length}',
                        style: const TextStyle(
                          fontSize: 22,
                          fontWeight: FontWeight.w700,
                          color: AppTheme.primaryBlue,
                        ),
                      ),
                    ],
                  ),
                ),
              ],
            ),
          ),
          const SizedBox(height: 16),

          // Horizontal category filter bar
          SizedBox(
            height: 40,
            child: ListView(
              scrollDirection: Axis.horizontal,
              children: [
                ChoiceChip(
                  label: const Text('All'),
                  selected: selectedCategoryId == null,
                  onSelected: (_) => onSelectCategory(null),
                ),
                const SizedBox(width: 8),
                ...categories.map(
                  (category) => Padding(
                    padding: const EdgeInsets.only(right: 8),
                    child: ChoiceChip(
                      label: Text(category.name),
                      selected: selectedCategoryId == category.id,
                      onSelected: (_) => onSelectCategory(category.id),
                    ),
                  ),
                ),
              ],
            ),
          ),
          const SizedBox(height: 16),

          // Task cards list or empty state
          if (filteredTasks.isEmpty)
            EmptyState(
              title: 'No tasks in this view',
              message:
                  'Add a new task or switch categories to see more items.',
              onAddTask: onNavigateToAdd,
            )
          else
            ListView.separated(
              shrinkWrap: true,
              physics: const NeverScrollableScrollPhysics(),
              itemCount: filteredTasks.length,
              separatorBuilder: (_, __) => const SizedBox(height: 10),
              itemBuilder: (context, index) {
                final TaskItem task = filteredTasks[index];
                return TaskCard(
                  task: task,
                  category: _findCategory(task.categoryId),
                  onToggleComplete: () => onToggleTask(task.id),
                  onDelete: () => onDeleteTask(task),
                );
              },
            ),
        ],
      ),
    );
  }
}`,
  },
  {
    id: 'screen-add-task',
    path: 'lib/screens/add_task_screen.dart',
    folder: 'lib/screens',
    filename: 'add_task_screen.dart',
    language: 'dart',
    summary: 'Add Task form screen with TextFormField validation, dropdown, priority selector, and date picker.',
    code: `import 'package:flutter/material.dart';
import '../models/task_category.dart';
import '../models/task_item.dart';
import '../theme/app_theme.dart';

class AddTaskScreen extends StatefulWidget {
  const AddTaskScreen({
    super.key,
    required this.categories,
    required this.onCreateTask,
    required this.onCancel,
  });

  final List<TaskCategory> categories;
  final ValueChanged<TaskItem> onCreateTask;
  final VoidCallback onCancel;

  @override
  State<AddTaskScreen> createState() => _AddTaskScreenState();
}

class _AddTaskScreenState extends State<AddTaskScreen> {
  final GlobalKey<FormState> _formKey = GlobalKey<FormState>();
  final TextEditingController _titleController = TextEditingController();
  final TextEditingController _descriptionController = TextEditingController();

  late String _selectedCategoryId;
  TaskPriority _selectedPriority = TaskPriority.medium;
  DateTime _selectedDate = DateTime.now().add(const Duration(days: 1));

  @override
  void initState() {
    super.initState();
    _selectedCategoryId = widget.categories.first.id;
  }

  @override
  void dispose() {
    _titleController.dispose();
    _descriptionController.dispose();
    super.dispose();
  }

  Future<void> _pickDueDate() async {
    final DateTime? picked = await showDatePicker(
      context: context,
      initialDate: _selectedDate,
      firstDate: DateTime.now().subtract(const Duration(days: 1)),
      lastDate: DateTime.now().add(const Duration(days: 365)),
    );
    if (picked != null) {
      setState(() => _selectedDate = picked);
    }
  }

  void _resetForm() {
    _formKey.currentState?.reset();
    _titleController.clear();
    _descriptionController.clear();
    setState(() {
      _selectedCategoryId = widget.categories.first.id;
      _selectedPriority = TaskPriority.medium;
      _selectedDate = DateTime.now().add(const Duration(days: 1));
    });
  }

  void _submit() {
    if (!_formKey.currentState!.validate()) {
      return;
    }

    final TaskItem newTask = TaskItem(
      id: DateTime.now().microsecondsSinceEpoch.toString(),
      title: _titleController.text.trim(),
      description: _descriptionController.text.trim(),
      categoryId: _selectedCategoryId,
      priority: _selectedPriority,
      dueDate: _selectedDate,
    );

    widget.onCreateTask(newTask);
    _resetForm();
  }

  @override
  Widget build(BuildContext context) {
    final String formattedDate =
        '\${_selectedDate.year}-\${_selectedDate.month.toString().padLeft(2, '0')}-\${_selectedDate.day.toString().padLeft(2, '0')}';

    return Scaffold(
      appBar: AppBar(
        title: const Text('Add Task'),
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(16),
        child: Center(
          child: ConstrainedBox(
            constraints: const BoxConstraints(maxWidth: 560),
            child: Form(
              key: _formKey,
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.stretch,
                children: [
                  const Text(
                    'Task title',
                    style: TextStyle(
                      fontSize: 13,
                      fontWeight: FontWeight.w600,
                      color: AppTheme.inkPrimary,
                    ),
                  ),
                  const SizedBox(height: 6),
                  TextFormField(
                    controller: _titleController,
                    textInputAction: TextInputAction.next,
                    decoration: const InputDecoration(
                      hintText: 'e.g. Finish Flutter navigation lab',
                    ),
                    validator: (value) {
                      final String text = value?.trim() ?? '';
                      if (text.isEmpty) {
                        return 'Please enter a task title.';
                      }
                      if (text.length < 3) {
                        return 'Title must be at least 3 characters long.';
                      }
                      return null;
                    },
                  ),
                  const SizedBox(height: 16),

                  const Text(
                    'Notes (optional)',
                    style: TextStyle(
                      fontSize: 13,
                      fontWeight: FontWeight.w600,
                      color: AppTheme.inkPrimary,
                    ),
                  ),
                  const SizedBox(height: 6),
                  TextFormField(
                    controller: _descriptionController,
                    maxLines: 3,
                    maxLength: 200,
                    decoration: const InputDecoration(
                      hintText: 'Add helpful details or checklist reminders...',
                    ),
                  ),
                  const SizedBox(height: 12),

                  const Text(
                    'Category',
                    style: TextStyle(
                      fontSize: 13,
                      fontWeight: FontWeight.w600,
                      color: AppTheme.inkPrimary,
                    ),
                  ),
                  const SizedBox(height: 6),
                  DropdownButtonFormField<String>(
                    value: _selectedCategoryId,
                    items: widget.categories
                        .map(
                          (cat) => DropdownMenuItem<String>(
                            value: cat.id,
                            child: Text(cat.name),
                          ),
                        )
                        .toList(),
                    onChanged: (value) {
                      if (value != null) {
                        setState(() => _selectedCategoryId = value);
                      }
                    },
                  ),
                  const SizedBox(height: 16),

                  const Text(
                    'Priority',
                    style: TextStyle(
                      fontSize: 13,
                      fontWeight: FontWeight.w600,
                      color: AppTheme.inkPrimary,
                    ),
                  ),
                  const SizedBox(height: 6),
                  SegmentedButton<TaskPriority>(
                    segments: const [
                      ButtonSegment(
                        value: TaskPriority.low,
                        label: Text('Low'),
                      ),
                      ButtonSegment(
                        value: TaskPriority.medium,
                        label: Text('Medium'),
                      ),
                      ButtonSegment(
                        value: TaskPriority.high,
                        label: Text('High'),
                      ),
                    ],
                    selected: {_selectedPriority},
                    onSelectionChanged: (selection) {
                      setState(() => _selectedPriority = selection.first);
                    },
                  ),
                  const SizedBox(height: 16),

                  const Text(
                    'Due date',
                    style: TextStyle(
                      fontSize: 13,
                      fontWeight: FontWeight.w600,
                      color: AppTheme.inkPrimary,
                    ),
                  ),
                  const SizedBox(height: 6),
                  OutlinedButton.icon(
                    onPressed: _pickDueDate,
                    icon: const Icon(Icons.calendar_today_rounded, size: 16),
                    label: Align(
                      alignment: Alignment.centerLeft,
                      child: Text(formattedDate),
                    ),
                  ),
                  const SizedBox(height: 24),

                  Row(
                    children: [
                      Expanded(
                        child: OutlinedButton(
                          onPressed: _resetForm,
                          child: const Text('Clear'),
                        ),
                      ),
                      const SizedBox(width: 12),
                      Expanded(
                        flex: 2,
                        child: FilledButton(
                          onPressed: _submit,
                          child: const Text('Save Task'),
                        ),
                      ),
                    ],
                  ),
                ],
              ),
            ),
          ),
        ),
      ),
    );
  }
}`,
  },
  {
    id: 'screen-categories',
    path: 'lib/screens/categories_screen.dart',
    folder: 'lib/screens',
    filename: 'categories_screen.dart',
    language: 'dart',
    summary: 'Categories screen with banner asset, responsive GridView, and dialog to create categories.',
    code: `import 'package:flutter/material.dart';
import '../models/task_category.dart';
import '../models/task_item.dart';
import '../theme/app_theme.dart';
import '../widgets/category_card.dart';

class CategoriesScreen extends StatelessWidget {
  const CategoriesScreen({
    super.key,
    required this.categories,
    required this.tasks,
    required this.onOpenCategory,
    required this.onAddCategory,
  });

  final List<TaskCategory> categories;
  final List<TaskItem> tasks;
  final ValueChanged<String> onOpenCategory;
  final ValueChanged<TaskCategory> onAddCategory;

  Future<void> _showCreateCategoryDialog(BuildContext context) async {
    final TextEditingController nameController = TextEditingController();
    final GlobalKey<FormState> dialogKey = GlobalKey<FormState>();

    await showDialog<void>(
      context: context,
      builder: (dialogContext) {
        return AlertDialog(
          title: const Text('New Category'),
          content: Form(
            key: dialogKey,
            child: TextFormField(
              controller: nameController,
              autofocus: true,
              decoration: const InputDecoration(
                hintText: 'e.g. Portfolio, Errands',
              ),
              validator: (value) {
                final String name = value?.trim() ?? '';
                if (name.length < 2) {
                  return 'Enter at least 2 characters.';
                }
                return null;
              },
            ),
          ),
          actions: [
            TextButton(
              onPressed: () => Navigator.of(dialogContext).pop(),
              child: const Text('Cancel'),
            ),
            FilledButton(
              onPressed: () {
                if (!dialogKey.currentState!.validate()) return;
                final String name = nameController.text.trim();
                onAddCategory(
                  TaskCategory(
                    id: DateTime.now().microsecondsSinceEpoch.toString(),
                    name: name,
                    description: 'Custom task category',
                    color: AppTheme.primaryBlue,
                    tint: const Color(0xFFEBF3FC),
                    icon: Icons.folder_outlined,
                  ),
                );
                Navigator.of(dialogContext).pop();
              },
              child: const Text('Create'),
            ),
          ],
        );
      },
    );

    nameController.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Categories'),
        actions: [
          Padding(
            padding: const EdgeInsets.only(right: 12),
            child: TextButton.icon(
              onPressed: () => _showCreateCategoryDialog(context),
              icon: const Icon(Icons.add_rounded, size: 18),
              label: const Text('Add'),
            ),
          ),
        ],
      ),
      body: LayoutBuilder(
        builder: (context, constraints) {
          final int crossAxisCount = constraints.maxWidth >= 680 ? 3 : 2;

          return ListView(
            padding: const EdgeInsets.all(16),
            children: [
              ClipRRect(
                borderRadius: BorderRadius.circular(16),
                child: AspectRatio(
                  aspectRatio: 16 / 6,
                  child: Image.asset(
                    'assets/images/categories_banner.png',
                    fit: BoxFit.cover,
                    errorBuilder: (context, error, stackTrace) {
                      return Container(color: const Color(0xFFEEF3F9));
                    },
                  ),
                ),
              ),
              const SizedBox(height: 16),
              GridView.builder(
                shrinkWrap: true,
                physics: const NeverScrollableScrollPhysics(),
                itemCount: categories.length,
                gridDelegate: SliverGridDelegateWithFixedCrossAxisCount(
                  crossAxisCount: crossAxisCount,
                  crossAxisSpacing: 12,
                  mainAxisSpacing: 12,
                  childAspectRatio: 1.08,
                ),
                itemBuilder: (context, index) {
                  final TaskCategory category = categories[index];
                  final List<TaskItem> matching = tasks
                      .where((t) => t.categoryId == category.id)
                      .toList();
                  final int doneCount =
                      matching.where((t) => t.isCompleted).length;

                  return CategoryCard(
                    category: category,
                    totalTasks: matching.length,
                    completedTasks: doneCount,
                    onTap: () => onOpenCategory(category.id),
                  );
                },
              ),
            ],
          );
        },
      ),
    );
  }
}`,
  },
  {
    id: 'widget-test',
    path: 'test/widget_test.dart',
    folder: 'test',
    filename: 'widget_test.dart',
    language: 'dart',
    summary: 'Widget tests covering app boot, empty-title validation, and adding a new task.',
    code: `import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:codomax_todo_app/main.dart';

void main() {
  testWidgets('App loads Home screen and validates Add Task form',
      (WidgetTester tester) async {
    await tester.pumpWidget(const TaskflowApp());
    expect(find.text('Taskflow'), findsOneWidget);

    // Navigate to Add Task screen
    await tester.tap(find.text('Add Task'));
    await tester.pumpAndSettle();

    // Attempt empty submission
    await tester.tap(find.text('Save Task'));
    await tester.pumpAndSettle();
    expect(find.text('Please enter a task title.'), findsOneWidget);

    // Enter valid title and save
    await tester.enterText(
      find.byType(TextFormField).first,
      'Submit Module 02 project',
    );
    await tester.tap(find.text('Save Task'));
    await tester.pumpAndSettle();

    // Confirm task appears back on Home
    expect(find.text('Submit Module 02 project'), findsOneWidget);
  });
}`,
  },
  {
    id: 'readme',
    path: 'README.md',
    folder: 'root',
    filename: 'README.md',
    language: 'markdown',
    summary: 'Submission-ready GitHub README documenting features, folder structure, setup, and screenshots.',
    code: README_CONTENT,
  },
];

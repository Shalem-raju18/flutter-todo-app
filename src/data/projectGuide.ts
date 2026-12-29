import { ScreenshotItem } from '../types/todo';

export const FOLDER_STRUCTURE = `codomax_todo_app/
├── assets/
│   └── images/
│       ├── hero_banner.png
│       ├── empty_state.png
│       └── categories_banner.png
├── lib/
│   ├── data/
│   │   └── sample_data.dart
│   ├── models/
│   │   ├── task_category.dart
│   │   └── task_item.dart
│   ├── screens/
│   │   ├── main_shell.dart
│   │   ├── home_screen.dart
│   │   ├── add_task_screen.dart
│   │   └── categories_screen.dart
│   ├── theme/
│   │   └── app_theme.dart
│   ├── widgets/
│   │   ├── category_card.dart
│   │   ├── empty_state.dart
│   │   └── task_card.dart
│   └── main.dart
├── test/
│   └── widget_test.dart
├── screenshots/
│   ├── 01_home_screen.png
│   ├── 02_add_task_form.png
│   ├── 03_validation_error.png
│   ├── 04_categories_screen.png
│   └── 05_tablet_responsive.png
├── pubspec.yaml
└── README.md`;

export interface GuideStep {
  number: string;
  title: string;
  files: string;
  explanation: string;
  keyWidgets: string[];
  codeTip: string;
}

export const CODE_WALKTHROUGH_STEPS: GuideStep[] = [
  {
    number: '01',
    title: 'App Entry & Material 3 Theme',
    files: 'lib/main.dart · lib/theme/app_theme.dart',
    explanation:
      'main() launches TaskflowApp, a StatelessWidget returning MaterialApp with our centralized ThemeData. Keeping colors, card borders, input fields, and button styles in app_theme.dart prevents repeating styling code across screens.',
    keyWidgets: ['MaterialApp', 'ThemeData', 'ColorScheme.fromSeed', 'InputDecorationTheme'],
    codeTip: 'Use useMaterial3: true and keep consistent border radii (12–16px) for a clean, modern look.',
  },
  {
    number: '02',
    title: 'Data Models & Starter Data',
    files: 'lib/models/task_item.dart · lib/models/task_category.dart · lib/data/sample_data.dart',
    explanation:
      'Instead of loose Maps, strongly typed Dart classes (TaskItem, TaskCategory, and TaskPriority enum) catch typos at compile time. The copyWith() helper makes toggling a task complete clean and immutable.',
    keyWidgets: ['enum TaskPriority', 'class TaskItem', 'const constructors', 'copyWith()'],
    codeTip: 'Using immutable model updates with setState() is a great habit before learning Provider or Riverpod.',
  },
  {
    number: '03',
    title: 'Responsive Navigation Shell',
    files: 'lib/screens/main_shell.dart',
    explanation:
      'MainShell holds the shared tasks list and categories list, plus callbacks for adding, toggling, and deleting tasks. LayoutBuilder checks screen width: phones (< 720px) show a bottom NavigationBar, while tablets and desktop show a side NavigationRail.',
    keyWidgets: ['LayoutBuilder', 'Scaffold', 'NavigationBar', 'NavigationRail', 'SnackBar'],
    codeTip: 'Passing callbacks (onAddTask, onDeleteTask) keeps child screens focused purely on UI and validation.',
  },
  {
    number: '04',
    title: 'Home Screen & ListView Cards',
    files: 'lib/screens/home_screen.dart · lib/widgets/task_card.dart · lib/widgets/empty_state.dart',
    explanation:
      'HomeScreen combines an Image.asset hero banner, completion metrics, horizontal category filter buttons, and a ListView.builder rendering TaskCard widgets. When no tasks match the filter, EmptyState displays the second image asset.',
    keyWidgets: ['ListView.builder', 'Card', 'Checkbox', 'Image.asset', 'FilterChip', 'IconButton'],
    codeTip: 'Always prefer ListView.builder over ListView(children: ...) so Flutter only builds visible rows.',
  },
  {
    number: '05',
    title: 'Add Task Screen & Input Validation',
    files: 'lib/screens/add_task_screen.dart',
    explanation:
      'A Form wrapped around TextFormField widgets validates user input using GlobalKey<FormState>. Calling _formKey.currentState!.validate() verifies that the title is non-empty and at least 3 characters, and shows inline error messages if invalid.',
    keyWidgets: ['Form', 'GlobalKey<FormState>', 'TextFormField', 'DropdownButtonFormField', 'SegmentedButton', 'FilledButton'],
    codeTip: 'Always dispose every TextEditingController inside dispose() to prevent memory leaks.',
  },
  {
    number: '06',
    title: 'Categories Screen & GridView',
    files: 'lib/screens/categories_screen.dart · lib/widgets/category_card.dart',
    explanation:
      'CategoriesScreen displays the categories banner asset followed by a responsive GridView.builder. Each CategoryCard calculates its total and completed task counts dynamically and lets users tap to jump straight to filtered tasks on Home.',
    keyWidgets: ['GridView.builder', 'LinearProgressIndicator', 'InkWell', 'AlertDialog', 'SliverGridDelegate'],
    codeTip: 'Computing counts dynamically from the single tasks list avoids stale out-of-sync numbers.',
  },
];

export const RUN_AND_TEST_COMMANDS = `# 1. Create a fresh Flutter project (if you have not yet)
flutter create codomax_todo_app
cd codomax_todo_app

# 2. Create the assets folder and add your 3 PNG/JPG images
mkdir -p assets/images

# 3. Copy pubspec.yaml, lib/ files, and test/widget_test.dart into the project
# 4. Install dependencies and verify assets
flutter pub get

# 5. Check connected devices / emulators
flutter devices

# 6. Run the app in debug mode
flutter run

# 7. Run static analysis (should report zero errors)
flutter analyze

# 8. Run widget tests
flutter test

# 9. Build a release APK for Android submission (optional)
flutter build apk --release`;

export const TESTING_SCENARIOS = [
  {
    title: 'Empty title validation',
    action: 'Open Add Task and tap "Save Task" with an empty title.',
    expected: 'Inline red error message appears ("Please enter a task title") and form does not submit.',
  },
  {
    title: 'Short title validation',
    action: 'Type "Hi" into the task title field and tap "Save Task".',
    expected: 'Validator blocks submission with "Title must be at least 3 characters".',
  },
  {
    title: 'Create a valid task',
    action: 'Enter title, choose category, pick High priority, select a due date, and save.',
    expected: 'App navigates to Home, new card appears at the top, and confirmation SnackBar shows.',
  },
  {
    title: 'Toggle complete state',
    action: 'Tap the checkbox on any TaskCard.',
    expected: 'Text shows strikethrough, completion counter updates, and category progress bar advances.',
  },
  {
    title: 'Delete with Undo',
    action: 'Tap the trash icon on a task card.',
    expected: 'Task is removed immediately and SnackBar offers an "Undo" action to restore it.',
  },
  {
    title: 'Category filtering & empty state',
    action: 'Tap a category card on Categories screen, or delete all tasks inside one filter.',
    expected: 'Home filters to matching tasks, or shows the EmptyState image asset when none remain.',
  },
  {
    title: 'Responsive layout check',
    action: 'Resize the Chrome window / rotate emulator past 720px width.',
    expected: 'Navigation transitions cleanly from bottom NavigationBar to side NavigationRail.',
  },
];

export const GITHUB_UPLOAD_COMMANDS = `# 1. Initialize Git inside your project root folder
git init

# 2. Check files that will be staged (ensure build/ and .dart_tool/ are ignored)
git status

# 3. Stage all project files
git add .

# 4. Create your initial commit with a clear message
git commit -m "feat: build Taskflow Flutter To-Do app for Codomax Module 02"

# 5. Rename default branch to main
git branch -M main

# 6. Connect your empty GitHub repository URL
git remote add origin https://github.com/<your-username>/codomax-flutter-todo-app.git

# 7. Push your code to GitHub
git push -u origin main`;

export const SCREENSHOT_CHECKLIST: ScreenshotItem[] = [
  {
    id: 'shot-1',
    filename: '01_home_screen.png',
    screen: 'Home Screen (Populated)',
    purpose: 'Shows the hero image asset, completion summary, filter tabs, and attractive task cards in ListView.',
    tip: 'Keep 4–6 realistic tasks visible with a mix of completed and pending items.',
  },
  {
    id: 'shot-2',
    filename: '02_add_task_form.png',
    screen: 'Add Task Screen (Filled)',
    purpose: 'Proves usage of TextFormField, dropdown category selector, priority SegmentedButton, date picker, and FilledButton.',
    tip: 'Fill in a clear sample task title before capturing so the UI feels real.',
  },
  {
    id: 'shot-3',
    filename: '03_validation_error.png',
    screen: 'Input Validation Error',
    purpose: 'Directly demonstrates Requirement #8 (input validation working with inline feedback).',
    tip: 'Tap Save with a blank title or 2-character title so the red validator message is clearly visible.',
  },
  {
    id: 'shot-4',
    filename: '04_categories_screen.png',
    screen: 'Categories Screen',
    purpose: 'Shows the category banner image asset, GridView category cards, task counts, and progress indicators.',
    tip: 'Ensure each category card shows a realistic ratio like 1 of 3 done.',
  },
  {
    id: 'shot-5',
    filename: '05_task_deleted_undo.png',
    screen: 'Delete & Undo SnackBar',
    purpose: 'Demonstrates Requirement #6 (deleting tasks smoothly with user recovery).',
    tip: 'Delete one task and capture while the bottom SnackBar with Undo button is visible.',
  },
  {
    id: 'shot-6',
    filename: '06_empty_state.png',
    screen: 'Empty State Screen',
    purpose: 'Demonstrates polished edge-case handling and the second Image.asset illustration.',
    tip: 'Select a newly created empty category to trigger the EmptyState widget cleanly.',
  },
  {
    id: 'shot-7',
    filename: '07_tablet_responsive.png',
    screen: 'Tablet / Wide Responsive View',
    purpose: 'Proves Requirement #10 (responsive layout using LayoutBuilder and NavigationRail).',
    tip: 'Run in Chrome or tablet emulator at width ≥ 900px so the side NavigationRail is visible.',
  },
];

export const README_CONTENT = `# Taskflow — Flutter To-Do Mobile Application

**Codomax Digital Solutions Internship · Module 02: UI Development & Navigation**

A clean, modern, and responsive To-Do mobile application built with **Flutter** and **Dart** using Material 3 components. Users can view tasks in organized cards, add new tasks with full input validation, delete tasks with instant Undo support, and organize work across custom categories.

---

## Features

- **Modern Material 3 UI** — Clean cobalt-blue and neutral slate color system with consistent typography and spacing.
- **3 Core Screens with Multi-Screen Navigation** — Home, Add Task, and Categories connected via \`NavigationBar\` (phone) and \`NavigationRail\` (tablet/desktop).
- **Rich Flutter Widgets** — Uses \`Card\`, \`ListView.builder\`, \`GridView.builder\`, \`TextFormField\`, \`DropdownButtonFormField\`, \`SegmentedButton\`, \`FilledButton\`, \`Checkbox\`, \`SnackBar\`, and \`Image.asset\`.
- **Input Validation** — Prevents empty or overly short task titles and displays clear inline error messages.
- **Task Management** — Add tasks, toggle completion with strikethrough styling, filter by category, and delete tasks with an Undo SnackBar.
- **Category Organization** — View live task totals and completion progress bars per category, and create custom categories.
- **Responsive Layout** — Adapts smoothly across small phones, large phones, tablets, and desktop browser previews via \`LayoutBuilder\`.

---

## Project Folder Structure

\`\`\`
codomax_todo_app/
├── assets/images/
│   ├── hero_banner.png
│   ├── empty_state.png
│   └── categories_banner.png
├── lib/
│   ├── data/sample_data.dart
│   ├── models/
│   │   ├── task_category.dart
│   │   └── task_item.dart
│   ├── screens/
│   │   ├── main_shell.dart
│   │   ├── home_screen.dart
│   │   ├── add_task_screen.dart
│   │   └── categories_screen.dart
│   ├── theme/app_theme.dart
│   ├── widgets/
│   │   ├── category_card.dart
│   │   ├── empty_state.dart
│   │   └── task_card.dart
│   └── main.dart
├── test/widget_test.dart
├── screenshots/
├── pubspec.yaml
└── README.md
\`\`\`

---

## Screenshots

| Home Screen | Add Task & Validation | Categories | Tablet Responsive |
| :---: | :---: | :---: | :---: |
| ![Home](screenshots/01_home_screen.png) | ![Add Task](screenshots/03_validation_error.png) | ![Categories](screenshots/04_categories_screen.png) | ![Tablet](screenshots/07_tablet_responsive.png) |

---

## Getting Started

### Prerequisites
- Flutter SDK (3.19 or higher)
- Dart SDK (3.3 or higher)
- Android Studio, VS Code, or Chrome (for web preview)

### Installation & Run
\`\`\`bash
git clone https://github.com/<your-username>/codomax-flutter-todo-app.git
cd codomax-flutter-todo-app
flutter pub get
flutter run
\`\`\`

### Testing & Static Analysis
\`\`\`bash
flutter analyze
flutter test
\`\`\`

---

## What I Learned

- Structuring a beginner Flutter app cleanly into \`models/\`, \`data/\`, \`theme/\`, \`widgets/\`, and \`screens/\`.
- Building reusable widgets and passing state/callbacks across multiple screens.
- Implementing reliable form validation with \`Form\` and \`GlobalKey<FormState>\`.
- Designing responsive layouts using \`LayoutBuilder\` and adaptive navigation controls.
- Registering and rendering local image assets inside \`pubspec.yaml\`.

---

## Submission Details

- **Internship:** Codomax Digital Solutions
- **Module:** Module 02 — UI Development & Navigation
- **Tech Stack:** Flutter, Dart, Material 3
- **Author:** [Your Full Name]
`;

export function buildLinkedInPost(authorName: string, repoUrl: string, batchLabel: string): string {
  const safeName = authorName.trim() || 'Your Name';
  const safeRepo = repoUrl.trim() || 'https://github.com/your-username/codomax-flutter-todo-app';
  const safeBatch = batchLabel.trim() || 'Codomax Digital Solutions';

  return `Excited to share my latest milestone from my Flutter internship at ${safeBatch}!

I just completed Module 02: UI Development & Navigation by building Taskflow — a clean, responsive Flutter To-Do Mobile Application from scratch using Dart and Material 3.

What I built:
• Three connected screens: Home, Add Task, and Categories
• Multi-screen navigation that adapts from a bottom NavigationBar on phones to a NavigationRail on tablets using LayoutBuilder
• Task cards built with ListView.builder, completion toggles, priority labels, and delete actions with an Undo SnackBar
• Form input validation using Form and GlobalKey<FormState> to prevent invalid entries
• Dynamic category cards with live completion progress bars and the ability to add new categories
• Local image assets integrated cleanly via pubspec.yaml for the hero banner, category header, and empty state

Biggest takeaway from this module: separating code into models, theme, reusable widgets, and screens makes even a beginner Flutter project much easier to read, debug, and extend.

Source code & README: ${safeRepo}

I am grateful to my mentors at ${safeBatch} for the structured learning path. Next up: adding local persistence and deeper state management!

— ${safeName}

#Flutter #Dart #MobileAppDevelopment #UIUX #Material3 #CodomaxDigitalSolutions #FlutterDeveloper #InternshipJourney`;
}

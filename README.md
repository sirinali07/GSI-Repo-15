# Taskflow

A responsive task-management dashboard built with React, JavaScript, Vite, and browser LocalStorage.

## Features

- Dashboard statistics for total, to-do, in-progress, and completed tasks.
- Create, edit, and delete tasks with title, description, priority, status, and due date.
- Update status directly from a task card.
- Search by title and filter by priority or status.
- Persist tasks in LocalStorage and restore them when the page loads.
- Responsive layout with accessible labels, keyboard dismissal, and form validation.

## Getting started

Requires Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. To create a production build, run `npm run build`.

## Tests

```bash
npm test
```

The Vitest and Testing Library suite covers task creation and validation, editing and deletion, title/priority/status filtering, status updates, and LocalStorage persistence across app renders.

## Architecture

- `src/App.jsx` owns task state, dashboard statistics, filtering, and create/edit modal flow.
- `src/components/Sidebar.jsx`, `StatsGrid.jsx`, `TaskCard.jsx`, and `TaskFormModal.jsx` provide reusable layout and task UI.
- `src/utils/tasks.js` centralizes task status/priority options and guarded LocalStorage read/write operations.
- `src/styles.css` contains the responsive application styles.
- `src/App.test.jsx` exercises the main user workflows in a jsdom environment.

Task records are stored under the `taskflow.tasks` LocalStorage key as JSON. Each record has an ID, title, description, priority, status, optional due date, and creation timestamp.

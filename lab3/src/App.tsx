import { useState } from "react";
import type { Task, TaskStatus } from "./types/task";
import TaskForm, { type TaskFormData } from "./components/TaskForm/TaskForm";
import TaskList from "./components/TaskList/TaskList";
import styles from "./App.module.css";

// Твій 1-й варіант за журналом
const VARIANT = 1;

const INITIAL_TASKS: Task[] = [
  {
    id: `task-${VARIANT}-1`,
    title: `Задача А-${VARIANT}: налаштування середовища`,
    description: "Встановити Node.js, VS Code та React Developer Tools",
    status: "todo",
    priority: "high",
    createdAt: new Date(),
  },
  {
    id: `task-${VARIANT}-2`,
    title: `Задача Б-${VARIANT}: створення репозиторію`,
    description: "Ініціалізувати Git та опублікувати на GitHub",
    status: "done",
    priority: "medium",
    createdAt: new Date(),
  },
];

function App() {
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);
  const [filter, setFilter] = useState<TaskStatus | "all">("all");

  const handleAddTask = (data: TaskFormData) => {
    const newTask: Task = {
      ...data,
      description: data.description || undefined, // Zod повертає "", якщо порожньо, але наш тип очікує undefined
      id: crypto.randomUUID(), // Генеруємо унікальний ID
      status: "todo",
      createdAt: new Date(),
    };
    setTasks((prev) => [...prev, newTask]); // Іммутабельне додавання
  };

  const handleDeleteTask = (id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id)); // Іммутабельне видалення
  };

  const handleStatusChange = (id: string, status: TaskStatus) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, status } : task))
    ); // Іммутабельне оновлення
  };

  // Фільтрація задач (обчислюється перед рендером)
  const filteredTasks =
    filter === "all" ? tasks : tasks.filter((task) => task.status === filter);

  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <h1>Task Manager (Варіант {VARIANT})</h1>
        <p className={styles.stats}>
          Всього: {tasks.length} | Нові:{" "}
          {tasks.filter((t) => t.status === "todo").length} | В роботі:{" "}
          {tasks.filter((t) => t.status === "in-progress").length} | Виконані:{" "}
          {tasks.filter((t) => t.status === "done").length}
        </p>
      </header>

      <main className={styles.main}>
        <aside className={styles.sidebar}>
          <TaskForm onSubmit={handleAddTask} />
        </aside>

        <section className={styles.content}>
          <div className={styles.filters}>
            <label htmlFor="filter">Фільтр:</label>
            <select
              id="filter"
              value={filter}
              onChange={(e) => setFilter(e.target.value as TaskStatus | "all")}
            >
              <option value="all">Усі</option>
              <option value="todo">Нові</option>
              <option value="in-progress">В роботі</option>
              <option value="done">Виконані</option>
            </select>
          </div>

          <TaskList
            tasks={filteredTasks}
            onDelete={handleDeleteTask}
            onStatusChange={handleStatusChange}
          />
        </section>
      </main>
    </div>
  );
}

export default App;
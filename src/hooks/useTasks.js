import { useState, useEffect } from "react";

const STORAGE_KEY = "task-app-tasks";

export function useTasks() {
  const [tasks, setTasks] = useState(() => {
    if (typeof window === "undefined") return [];
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (task) => {
    const newTask = {
      ...task,
      id: crypto.randomUUID?.() ?? Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    setTasks((prev) => [newTask, ...prev]);
    return newTask;
  };

  const updateTask = (id, updatedData) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? { ...task, ...updatedData, updatedAt: new Date().toISOString() }
          : task,
      ),
    );
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const getTaskById = (id) => {
    return tasks.find((task) => task.id === id);
  };

  return {
    tasks,
    addTask,
    updateTask,
    deleteTask,
    getTaskById,
  };
}

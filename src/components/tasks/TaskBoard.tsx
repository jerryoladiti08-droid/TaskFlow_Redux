"use client";

import { useState, type FormEvent } from "react";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import {
  addTask,
  clearCompleted,
  selectCounts,
  selectFilter,
  selectVisibleTasks,
  setFilter,
  type Filter,
  type Priority,
} from "@/lib/features/tasks/tasksSlice";
import TaskItem from "./TaskItem";

const filters: Filter[] = ["all", "active", "completed"];

export default function TaskBoard() {
  const dispatch = useAppDispatch();
  const tasks = useAppSelector(selectVisibleTasks);
  const filter = useAppSelector(selectFilter);
  const counts = useAppSelector(selectCounts);

  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState<Priority>("medium");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return; 
    dispatch(addTask(trimmed, priority));
    setTitle("");
  };

  return (
    <div className="space-y-6 rounded-3xl border border-line bg-white p-6 sm:p-8">
      <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor="task-title" className="sr-only">
          Task title
        </label>
        <input
          id="task-title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="What needs doing?"
          maxLength={120}
          className="flex-1 rounded-xl border border-line px-4 py-3 outline-none focus:border-primary"
        />
        <label htmlFor="task-priority" className="sr-only">
          Priority
        </label>
        <select
          id="task-priority"
          value={priority}
          onChange={(e) => setPriority(e.target.value as Priority)}
          className="rounded-xl border border-line px-4 py-3 outline-none focus:border-primary"
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
        <button
          type="submit"
          disabled={!title.trim()}
          className="rounded-xl bg-primary px-6 py-3 font-bold text-white hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-50"
        >
          Add task
        </button>
      </form>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-1 rounded-xl bg-surface p-1" role="group" aria-label="Filter tasks">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => dispatch(setFilter(f))}
              aria-pressed={filter === f}
              className={`rounded-lg px-4 py-2 text-sm font-semibold capitalize ${
                filter === f ? "bg-white text-ink shadow-sm" : "text-muted hover:text-ink"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
        <p className="text-sm text-muted">
          {counts.active} left · {counts.completed} done
        </p>
      </div>

      {tasks.length === 0 ? (
        <p className="rounded-xl border border-dashed border-line py-10 text-center text-muted">
          {counts.total === 0 ? "No tasks yet. Add your first one above." : `No ${filter} tasks.`}
        </p>
      ) : (
        <ul className="space-y-3">
          {tasks.map((task) => (
            <TaskItem key={task.id} task={task} />
          ))}
        </ul>
      )}

      {counts.completed > 0 && (
        <button
          type="button"
          onClick={() => dispatch(clearCompleted())}
          className="text-sm font-semibold text-muted hover:text-red-600"
        >
          Clear completed ({counts.completed})
        </button>
      )}
    </div>
  );
}

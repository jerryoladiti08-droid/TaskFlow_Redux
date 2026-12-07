"use client";

import { useAppDispatch } from "@/lib/hooks";
import { deleteTask, toggleTask, type Priority, type Task } from "@/lib/features/tasks/tasksSlice";

const priorityStyles: Record<Priority, string> = {
  low: "bg-slate-100 text-slate-600",
  medium: "bg-amber-100 text-amber-700",
  high: "bg-rose-100 text-rose-700",
};

export default function TaskItem({ task }: { task: Task }) {
  const dispatch = useAppDispatch();

  return (
    <li className="flex items-center gap-4 rounded-xl border border-line bg-surface px-4 py-3">
      <input
        type="checkbox"
        id={`task-${task.id}`}
        checked={task.completed}
        onChange={() => dispatch(toggleTask(task.id))}
        className="size-5 accent-primary"
      />
      <label
        htmlFor={`task-${task.id}`}
        className={`flex-1 wrap-break-word ${task.completed ? "text-muted line-through" : ""}`}
      >
        {task.title}
      </label>
      <span className={`rounded-full px-3 py-1 text-xs font-bold capitalize ${priorityStyles[task.priority]}`}>
        {task.priority}
      </span>
      <button
        type="button"
        onClick={() => dispatch(deleteTask(task.id))}
        aria-label={`Delete "${task.title}"`}
        className="rounded-lg px-2 py-1 text-muted hover:bg-rose-50 hover:text-rose-600"
      >
        ✕
      </button>
    </li>
  );
}

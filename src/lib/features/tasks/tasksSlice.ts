import { createSelector, createSlice, nanoid, type PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "@/lib/store";

export type Priority = "low" | "medium" | "high";
export type Filter = "all" | "active" | "completed";

export interface Task {
  id: string;
  title: string;
  priority: Priority;
  completed: boolean;
}

interface TasksState {
  items: Task[];
  filter: Filter;
}


const initialState: TasksState = {
  items: [
    { id: "seed-1", title: "Watch the Next.js 14 complete course", priority: "high", completed: true },
    { id: "seed-2", title: "Move the task tracker into Next.js", priority: "medium", completed: true },
    { id: "seed-3", title: "Deploy TaskFlow to Vercel", priority: "high", completed: false },
    { id: "seed-4", title: "Add the live link to the delivery report", priority: "low", completed: false },
  ],
  filter: "all",
};

const tasksSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    addTask: {
      reducer(state, action: PayloadAction<Task>) {
        state.items.unshift(action.payload);
      },
     
      prepare(title: string, priority: Priority) {
        return { payload: { id: nanoid(), title, priority, completed: false } };
      },
    },
    toggleTask(state, action: PayloadAction<string>) {
      const task = state.items.find((t) => t.id === action.payload);
      if (task) task.completed = !task.completed;
    },
    deleteTask(state, action: PayloadAction<string>) {
      state.items = state.items.filter((t) => t.id !== action.payload);
    },
    clearCompleted(state) {
      state.items = state.items.filter((t) => !t.completed);
    },
    setFilter(state, action: PayloadAction<Filter>) {
      state.filter = action.payload;
    },
  },
});

export const { addTask, toggleTask, deleteTask, clearCompleted, setFilter } = tasksSlice.actions;
export default tasksSlice.reducer;

// Selectors
export const selectFilter = (state: RootState) => state.tasks.filter;
const selectItems = (state: RootState) => state.tasks.items;


export const selectVisibleTasks = createSelector([selectItems, selectFilter], (items, filter) => {
  if (filter === "active") return items.filter((t) => !t.completed);
  if (filter === "completed") return items.filter((t) => t.completed);
  return items;
});

export const selectCounts = createSelector([selectItems], (items) => {
  const completed = items.filter((t) => t.completed).length;
  return { total: items.length, completed, active: items.length - completed };
});

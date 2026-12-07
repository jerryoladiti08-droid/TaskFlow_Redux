import type { Metadata } from "next";
import TaskBoard from "@/components/tasks/TaskBoard";

export const metadata: Metadata = {
  title: "Tasks",
};


export default function TasksPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-extrabold">Tasks</h1>
        <p className="text-muted">Add, tick off and filter your tasks. State is managed with Redux Toolkit.</p>
      </div>
      <TaskBoard />
    </div>
  );
}

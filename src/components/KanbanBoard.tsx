import type { Task, TaskStatus } from "../types/types";
import { getTasksByStatus } from "../services/mockData";
import { KanbanColumn } from "./KanbanColumn";

const COLUMNS: TaskStatus[] = ["todo", "in_progress", "done"];

type KanbanBoardProps = {
  tasks: Task[];
  onTaskClick: (task: Task) => void;
  onAddTask: (status: TaskStatus) => void;
};

export function KanbanBoard({
  tasks,
  onTaskClick,
  onAddTask,
}: KanbanBoardProps) {
  return (
    <div className="flex gap-4 overflow-x-auto pb-4">
      {COLUMNS.map((status) => (
        <KanbanColumn
          key={status}
          status={status}
          tasks={getTasksByStatus(tasks, status)}
          onTaskClick={onTaskClick}
          onAddTask={onAddTask}
        />
      ))}
    </div>
  );
}

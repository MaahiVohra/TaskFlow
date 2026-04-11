import { PlusOutlined } from "@ant-design/icons";
import { Button } from "antd";
import type { Task, TaskStatus } from "../types/types";
import { STATUS_LABELS } from "../types/types";
import { TaskCard } from "./TaskCard";

type KanbanColumnProps = {
  status: TaskStatus;
  tasks: Task[];
  onTaskClick: (task: Task) => void;
  onAddTask: (status: TaskStatus) => void;
};

export function KanbanColumn({
  status,
  tasks,
  onTaskClick,
  onAddTask,
}: KanbanColumnProps) {
  return (
    <div className="flex-1 min-w-[280px]">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <h3 className="text-label-lg text-on-surface">
            {STATUS_LABELS[status]}
          </h3>
          <span className="text-label-sm text-on-surface-variant bg-surface-container px-2 py-1 rounded-lg">
            {tasks.length}
          </span>
        </div>
        <Button
          type="text"
          icon={<PlusOutlined />}
          size="small"
          onClick={() => onAddTask(status)}
          className="text-on-surface-variant"
        />
      </div>

      <div className="flex flex-col gap-2 bg-surface-container rounded-lg p-2 min-h-[200px]">
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} onClick={onTaskClick} />
        ))}
        {tasks.length === 0 && (
          <div className="flex items-center justify-center py-8 text-body-sm text-on-surface-variant">
            No tasks
          </div>
        )}
      </div>
    </div>
  );
}

import { CalendarOutlined } from "@ant-design/icons";
import type { Task } from "../types/types";
import { PriorityBadge } from "./PriorityBadge";
import { UserAvatar } from "./UserAvatar";

type TaskCardProps = {
  task: Task;
  onClick: (task: Task) => void;
};

export function TaskCard({ task, onClick }: TaskCardProps) {
  return (
    <div
      className="bg-surface-container-lowest rounded-lg p-4 cursor-pointer hover:bg-surface-container-low"
      onClick={() => onClick(task)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          onClick(task);
        }
      }}
    >
      <div className="flex items-start justify-between mb-2">
        <h4 className="text-title-sm text-on-surface flex-1 mr-2">
          {task.title}
        </h4>
        <UserAvatar user={task.assignee} size="sm" />
      </div>

      <p className="text-body-sm text-on-surface-variant mb-4 line-clamp-2">
        {task.description}
      </p>

      <div className="flex items-center justify-between">
        <PriorityBadge priority={task.priority} />
        {task.dueDate && (
          <span className="text-label-sm text-on-surface-variant flex items-center gap-1">
            <CalendarOutlined />
            {task.dueDate}
          </span>
        )}
      </div>
    </div>
  );
}

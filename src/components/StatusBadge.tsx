import type { TaskStatus } from "../types/types";
import { STATUS_LABELS } from "../types/types";

const STATUS_STYLES: Record<TaskStatus, string> = {
  todo: "bg-surface-container text-on-surface-variant",
  in_progress: "bg-surface-container-high text-primary",
  done: "bg-surface-container text-secondary",
};

type StatusBadgeProps = {
  status: TaskStatus;
};

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span
      className={`text-label-sm px-2 py-1 rounded-lg ${STATUS_STYLES[status]}`}
    >
      {STATUS_LABELS[status]}
    </span>
  );
}

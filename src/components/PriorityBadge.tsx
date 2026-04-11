import type { TaskPriority } from "../types/types";
import { PRIORITY_LABELS } from "../types/types";

const PRIORITY_STYLES: Record<TaskPriority, string> = {
  low: "bg-surface-container text-on-surface-variant",
  medium: "bg-tertiary-fixed text-on-tertiary-fixed-variant",
  high: "bg-error-container text-on-error-container",
};

type PriorityBadgeProps = {
  priority: TaskPriority;
};

export function PriorityBadge({ priority }: PriorityBadgeProps) {
  return (
    <span
      className={`text-label-sm px-2 py-1 rounded-lg ${PRIORITY_STYLES[priority]}`}
    >
      {PRIORITY_LABELS[priority]}
    </span>
  );
}

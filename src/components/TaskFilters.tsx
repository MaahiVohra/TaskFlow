import { Select } from "antd";
import type { TaskStatus, TaskPriority } from "../types/types";
import { STATUS_LABELS, PRIORITY_LABELS } from "../types/types";
import { MOCK_USERS } from "../services/mockData";

type TaskFiltersProps = {
  statusFilter: TaskStatus | "all";
  assigneeFilter: string | "all";
  onStatusChange: (value: TaskStatus | "all") => void;
  onAssigneeChange: (value: string | "all") => void;
};

const STATUS_OPTIONS = [
  { value: "all" as const, label: "All Statuses" },
  ...Object.entries(STATUS_LABELS).map(([value, label]) => ({
    value: value as TaskStatus,
    label,
  })),
];

const ASSIGNEE_OPTIONS = [
  { value: "all" as const, label: "All Assignees" },
  ...MOCK_USERS.map((user) => ({
    value: user.id,
    label: user.name,
  })),
];

export function TaskFilters({
  statusFilter,
  assigneeFilter,
  onStatusChange,
  onAssigneeChange,
}: TaskFiltersProps) {
  return (
    <div className="flex items-center gap-4">
      <Select
        value={statusFilter}
        onChange={onStatusChange}
        options={STATUS_OPTIONS}
        className="min-w-[150px]"
      />
      <Select
        value={assigneeFilter}
        onChange={onAssigneeChange}
        options={ASSIGNEE_OPTIONS}
        className="min-w-[150px]"
      />
    </div>
  );
}

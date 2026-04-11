import { useState, useMemo } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button, message } from "antd";
import { PlusOutlined, ArrowLeftOutlined } from "@ant-design/icons";
import { PageLayout } from "../components/PageLayout";
import { KanbanBoard } from "../components/KanbanBoard";
import { TaskModal } from "../components/TaskModal";
import { TaskFilters } from "../components/TaskFilters";
import { EmptyState } from "../components/EmptyState";
import {
  getTasksByProject,
  getProjectById,
} from "../services/mockData";
import type { Task, TaskStatus, TaskFormValues } from "../types/types";

export function ProjectDetail() {
  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();
  const [messageApi, contextHolder] = message.useMessage();

  const project = getProjectById(projectId ?? "");
  const projectTasks = getTasksByProject(projectId ?? "");

  const [tasks, setTasks] = useState<Task[]>(projectTasks);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [defaultStatus, setDefaultStatus] = useState<TaskStatus>("todo");
  const [statusFilter, setStatusFilter] = useState<TaskStatus | "all">("all");
  const [assigneeFilter, setAssigneeFilter] = useState<string | "all">("all");

  const filteredTasks = useMemo(() => {
    let result = tasks;
    if (statusFilter !== "all") {
      result = result.filter((t) => t.status === statusFilter);
    }
    if (assigneeFilter !== "all") {
      result = result.filter((t) => t.assignee.id === assigneeFilter);
    }
    return result;
  }, [tasks, statusFilter, assigneeFilter]);

  function handleTaskClick(task: Task) {
    setEditingTask(task);
    setModalOpen(true);
  }

  function handleAddTask(status: TaskStatus) {
    setEditingTask(null);
    setDefaultStatus(status);
    setModalOpen(true);
  }

  function handleSave(values: TaskFormValues) {
    messageApi.success(
      editingTask ? "Task updated" : "Task created"
    );
    setModalOpen(false);
    setEditingTask(null);
  }

  function handleCloseModal() {
    setModalOpen(false);
    setEditingTask(null);
  }

  if (!project) {
    return (
      <PageLayout>
        <EmptyState
          icon={<ArrowLeftOutlined />}
          title="Project not found"
          description="This project does not exist or has been removed."
          actionLabel="Back to Projects"
          onAction={() => navigate("/")}
        />
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      {contextHolder}
      <div className="mb-8">
        <button
          className="flex items-center gap-2 text-body-md text-on-surface-variant mb-4 bg-transparent border-none cursor-pointer p-0 hover:text-on-surface"
          onClick={() => navigate("/")}
        >
          <ArrowLeftOutlined />
          Back to Projects
        </button>

        <div className="flex items-start justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-headline-sm text-on-surface">
              {project.name}
            </h1>
            <p className="text-body-md text-on-surface-variant mt-1">
              {project.description}
            </p>
          </div>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => handleAddTask("todo")}
          >
            Add Task
          </Button>
        </div>
      </div>

      <div className="mb-4">
        <TaskFilters
          statusFilter={statusFilter}
          assigneeFilter={assigneeFilter}
          onStatusChange={setStatusFilter}
          onAssigneeChange={setAssigneeFilter}
        />
      </div>

      {filteredTasks.length === 0 && statusFilter === "all" && assigneeFilter === "all" ? (
        <EmptyState
          icon={<PlusOutlined />}
          title="No tasks yet"
          description="Create your first task to get started."
          actionLabel="Add Task"
          onAction={() => handleAddTask("todo")}
        />
      ) : (
        <KanbanBoard
          tasks={filteredTasks}
          onTaskClick={handleTaskClick}
          onAddTask={handleAddTask}
        />
      )}

      <TaskModal
        open={modalOpen}
        task={editingTask}
        defaultStatus={defaultStatus}
        onClose={handleCloseModal}
        onSave={handleSave}
      />
    </PageLayout>
  );
}

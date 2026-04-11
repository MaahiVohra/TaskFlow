import { Modal, Form, Input, Select, DatePicker } from "antd";
import { useState } from "react";
import type { Task, TaskFormValues, TaskStatus } from "../types/types";
import { STATUS_LABELS, PRIORITY_LABELS } from "../types/types";
import { MOCK_USERS } from "../services/mockData";
import dayjs from "dayjs";

type TaskModalProps = {
  open: boolean;
  task: Task | null;
  defaultStatus?: TaskStatus;
  onClose: () => void;
  onSave: (values: TaskFormValues) => void;
};

const STATUS_OPTIONS = Object.entries(STATUS_LABELS).map(([value, label]) => ({
  value,
  label,
}));

const PRIORITY_OPTIONS = Object.entries(PRIORITY_LABELS).map(
  ([value, label]) => ({
    value,
    label,
  })
);

const ASSIGNEE_OPTIONS = MOCK_USERS.map((user) => ({
  value: user.id,
  label: user.name,
}));

export function TaskModal({
  open,
  task,
  defaultStatus = "todo",
  onClose,
  onSave,
}: TaskModalProps) {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const isEditing = task !== null;

  function handleSubmit() {
    form
      .validateFields()
      .then((values) => {
        setLoading(true);
        const formValues: TaskFormValues = {
          ...values,
          dueDate: values.dueDate
            ? values.dueDate.format("YYYY-MM-DD")
            : "",
        };
        onSave(formValues);
        setLoading(false);
        form.resetFields();
      })
      .catch(() => {});
  }

  function handleCancel() {
    form.resetFields();
    onClose();
  }

  return (
    <Modal
      open={open}
      title={isEditing ? "Edit Task" : "Create Task"}
      okText={isEditing ? "Save Changes" : "Create Task"}
      cancelText="Cancel"
      onOk={handleSubmit}
      onCancel={handleCancel}
      confirmLoading={loading}
      destroyOnClose
      width={520}
    >
      <Form
        form={form}
        layout="vertical"
        className="mt-4"
        initialValues={
          task
            ? {
                title: task.title,
                description: task.description,
                status: task.status,
                priority: task.priority,
                assigneeId: task.assignee.id,
                dueDate: task.dueDate ? dayjs(task.dueDate) : null,
              }
            : {
                status: defaultStatus,
                priority: "medium",
              }
        }
      >
        <Form.Item
          name="title"
          label="Title"
          rules={[{ required: true, message: "Title is required" }]}
        >
          <Input placeholder="Task title" />
        </Form.Item>

        <Form.Item name="description" label="Description">
          <Input.TextArea
            placeholder="Describe the task..."
            rows={3}
          />
        </Form.Item>

        <div className="grid grid-cols-2 gap-4">
          <Form.Item name="status" label="Status">
            <Select options={STATUS_OPTIONS} />
          </Form.Item>

          <Form.Item name="priority" label="Priority">
            <Select options={PRIORITY_OPTIONS} />
          </Form.Item>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Form.Item name="assigneeId" label="Assignee">
            <Select
              options={ASSIGNEE_OPTIONS}
              placeholder="Select assignee"
              allowClear
            />
          </Form.Item>

          <Form.Item name="dueDate" label="Due Date">
            <DatePicker className="w-full" />
          </Form.Item>
        </div>
      </Form>
    </Modal>
  );
}

import { useParams } from 'react-router-dom';
import { Card, Button, Space } from 'antd';

export default function Project() {
  const { projectId } = useParams();

  return (
    <div className="min-h-screen p-8 max-w-4xl mx-auto space-y-12">
      <header className="mb-8 flex justify-between items-end">
        <div>
          <h1 className="text-display-md text-on-surface">Project {projectId}</h1>
          <p className="text-body-md text-on-surface-variant">
            Detailed view of your task objects
          </p>
        </div>
        <Button type="primary">Create Task</Button>
      </header>

      <section className="space-y-6">
        <h2 className="text-headline-sm text-on-surface">Active Tasks</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card hoverable className="shadow-fluid">
            <h3 className="text-title-sm text-on-surface mb-2">Wireframe Design</h3>
            <p className="text-body-md text-on-surface-variant mb-4">
              Complete the initial set of wireframes spanning the user's dashboard and project views.
            </p>
            <Space>
              <span className="text-label-md px-2 py-1 rounded bg-error-container text-on-error-container">
                High Priority
              </span>
            </Space>
          </Card>
          <Card hoverable className="shadow-fluid">
            <h3 className="text-title-sm text-on-surface mb-2">API Integration</h3>
            <p className="text-body-md text-on-surface-variant mb-4">
              Connect the frontend to the task management backend completely.
            </p>
            <Space>
              <span className="text-label-md px-2 py-1 rounded bg-tertiary-fixed text-on-tertiary-fixed-variant">
                Medium
              </span>
            </Space>
          </Card>
        </div>
      </section>
    </div>
  );
}

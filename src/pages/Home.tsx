import { useState } from "react";
import { Button, message } from "antd";
import { PlusOutlined, InboxOutlined } from "@ant-design/icons";
import { PageLayout } from "../components/PageLayout";
import { ProjectCard } from "../components/ProjectCard";
import { EmptyState } from "../components/EmptyState";
import { MOCK_PROJECTS } from "../services/mockData";

export function Home() {
  const [projects] = useState(MOCK_PROJECTS);
  const [messageApi, contextHolder] = message.useMessage();

  function handleCreateProject() {
    messageApi.info("Create project flow — coming soon");
  }

  if (projects.length === 0) {
    return (
      <PageLayout>
        {contextHolder}
        <EmptyState
          icon={<InboxOutlined />}
          title="No projects yet"
          description="Create your first project and start organizing your work."
          actionLabel="Create Project"
          onAction={handleCreateProject}
        />
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      {contextHolder}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-headline-sm text-on-surface">Projects</h1>
          <p className="text-body-md text-on-surface-variant mt-1">
            {projects.length} active projects
          </p>
        </div>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={handleCreateProject}
        >
          Create Project
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </PageLayout>
  );
}

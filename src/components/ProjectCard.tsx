import { Card } from "antd";
import {
  CalendarOutlined,
  TeamOutlined,
  CheckSquareOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import type { Project } from "../types/types";

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  const navigate = useNavigate();

  return (
    <Card
      hoverable
      onClick={() => navigate(`/${project.id}`)}
      className="cursor-pointer"
    >
      <h3 className="text-title-sm text-on-surface mb-2">{project.name}</h3>
      <p className="text-body-md text-on-surface-variant mb-4 line-clamp-2">
        {project.description}
      </p>
      <div className="flex items-center gap-4 text-label-md text-on-surface-variant">
        <span className="flex items-center gap-1">
          <CalendarOutlined />
          {project.createdAt}
        </span>
        <span className="flex items-center gap-1">
          <TeamOutlined />
          {project.memberCount}
        </span>
        <span className="flex items-center gap-1">
          <CheckSquareOutlined />
          {project.taskCount}
        </span>
      </div>
    </Card>
  );
}

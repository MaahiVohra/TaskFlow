import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "antd";
import {
  AppstoreOutlined,
  PlusOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  CheckSquareOutlined,
} from "@ant-design/icons";
import { MOCK_PROJECTS } from "../services/mockData";

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  if (collapsed) {
    return (
      <aside className="w-16 flex flex-col items-center py-4 border-r border-outline-variant/20 bg-surface-container-lowest shrink-0 transition-none z-10">
        <button
          className="flex items-center justify-center bg-transparent border-none cursor-pointer p-0 mb-8"
          onClick={() => navigate("/")}
        >
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center shrink-0">
            <span className="text-on-primary font-bold text-label-lg">T</span>
          </div>
        </button>

        <Button
          type="text"
          icon={<MenuUnfoldOutlined />}
          onClick={() => setCollapsed(false)}
          className="text-on-surface-variant"
        />
      </aside>
    );
  }

  return (
    <aside className="w-64 flex flex-col border-r border-outline-variant/20 bg-surface-container-lowest py-4 shrink-0 transition-none z-10">
      <div className="flex items-center justify-between px-4 mb-8">
        <button
          className="flex items-center gap-2 bg-transparent border-none cursor-pointer p-0"
          onClick={() => navigate("/")}
        >
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center shrink-0">
            <span className="text-on-primary font-bold text-label-lg">T</span>
          </div>
          <span className="text-title-md text-on-surface tracking-tight">
            TaskFlow
          </span>
        </button>
        <Button
          type="text"
          size="small"
          icon={<MenuFoldOutlined />}
          onClick={() => setCollapsed(true)}
          className="text-on-surface-variant"
        />
      </div>

      <div className="space-y-1 px-4 mb-6">
        <Link
          to="/"
          className={`flex items-center gap-3 px-3 py-2 text-body-md font-medium rounded-lg transition-none ${
            location.pathname === "/"
              ? "bg-surface-container text-primary"
              : "text-on-surface-variant hover:bg-surface-container-low"
          }`}
        >
          <AppstoreOutlined className="text-lg" />
          Dashboard
        </Link>
        <Link
          to="/my-tasks"
          className={`flex items-center gap-3 px-3 py-2 text-body-md font-medium rounded-lg transition-none ${
            location.pathname === "/my-tasks"
              ? "bg-surface-container text-primary"
              : "text-on-surface-variant hover:bg-surface-container-low"
          }`}
        >
          <CheckSquareOutlined className="text-lg" />
          My Tasks
        </Link>
      </div>

      <div className="mb-2 px-4">
        <span className="text-label-sm text-outline font-semibold tracking-widest pl-2 flex items-center h-[24px]">
          PROJECTS
        </span>
      </div>

      <div className="space-y-1 px-4">
        {MOCK_PROJECTS.map((project) => {
          const isActive = location.pathname === `/${project.id}`;
          return (
            <Link
              key={project.id}
              to={`/${project.id}`}
              className={`flex items-center gap-3 px-3 py-2 text-body-md font-medium pl-8 rounded-lg transition-none ${
                isActive
                  ? "bg-surface-container text-primary"
                  : "text-on-surface-variant hover:bg-surface-container-low"
              }`}
            >
              <div className="w-4 h-4 rounded-full border-2 flex items-center justify-center border-current shrink-0">
                <div className="w-1.5 h-1.5 rounded-full bg-current" />
              </div>
              <span className="truncate">{project.name}</span>
            </Link>
          );
        })}
      </div>

      <div className="px-4 mt-4">
        <Button
          type="text"
          icon={<PlusOutlined />}
          className="flex items-center justify-start text-primary font-medium hover:bg-surface-container-low px-3 bg-transparent border-none w-full"
        >
          New Project
        </Button>
      </div>
    </aside>
  );
}

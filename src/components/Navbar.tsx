import { Button } from "antd";
import { LogoutOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import { UserAvatar } from "./UserAvatar";
import { MOCK_USER } from "../services/mockData";

export function Navbar() {
  const navigate = useNavigate();

  return (
    <nav className="w-full bg-surface-container-lowest border-b border-outline-variant/20 px-8 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-end">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <UserAvatar user={MOCK_USER} size="sm" />
            <span className="text-label-lg text-on-surface hidden sm:inline">
              {MOCK_USER.name}
            </span>
          </div>
          <Button
            type="text"
            icon={<LogoutOutlined />}
            onClick={() => navigate("/login")}
            className="text-on-surface-variant"
          >
            Logout
          </Button>
        </div>
      </div>
    </nav>
  );
}

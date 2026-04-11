import { ConfigProvider } from "antd";
import { Routes, Route } from "react-router-dom";
import { Home } from "./pages/Home";
import { Login } from "./pages/Login";
import { Register } from "./pages/Register";
import { ProjectDetail } from "./pages/Project";
import "./index.css";

export function App() {
  return (
    <ConfigProvider
      theme={{
        token: {
          fontFamily: "'Inter', system-ui, sans-serif",
          colorPrimary: "#3525cd",
          colorTextBase: "#131b2e",
          colorTextSecondary: "#4a5568",
          colorError: "#ba1a1a",
          colorErrorBg: "#ffdad6",
          colorWarning: "#fbbf24",
          lineWidth: 0,
          borderRadius: 8,
          boxShadow: "none",
        },
        components: {
          Button: {
            colorPrimary: "#3525cd",
            colorPrimaryHover: "#4f46e5",
            colorPrimaryActive: "#3525cd",
            lineWidth: 0,
            borderRadius: 8,
          },
          Card: {
            colorBgContainer: "#ffffff",
            paddingLG: 24,
            borderRadiusLG: 16,
          },
          Input: {
            colorBgContainer: "#f2f3ff",
            colorBorder: "transparent",
            activeShadow: "none",
            borderRadius: 8,
            paddingBlock: 8,
            paddingInline: 16,
          },
          Select: {
            colorBgContainer: "#f2f3ff",
            colorBorder: "transparent",
            borderRadius: 8,
          },
          Modal: {
            borderRadiusLG: 16,
          },
          DatePicker: {
            colorBgContainer: "#f2f3ff",
            colorBorder: "transparent",
            borderRadius: 8,
          },
        },
      }}
    >
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/:projectId" element={<ProjectDetail />} />
      </Routes>
    </ConfigProvider>
  );
}

export default App;

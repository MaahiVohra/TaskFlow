import { ConfigProvider } from 'antd';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Project from './pages/Project';
import './index.css';

function App() {
  return (
    <ConfigProvider
      theme={{
        token: {
          fontFamily: "'Inter', system-ui, sans-serif",
          colorPrimary: '#3525cd',
          colorTextBase: '#131b2e',
          colorTextSecondary: '#4a5568',
          colorError: '#9f1239',
          colorErrorBg: '#ffe4e6',
          colorWarning: '#fbbf24',
          lineWidth: 0, // "The No-Line Rule"
          borderRadius: 12, // default md
          boxShadow: '0px 12px 32px rgba(19, 27, 46, 0.06)',
        },
        components: {
          Button: {
            colorPrimary: 'linear-gradient(to right, #3525cd, #4f46e5)',
            colorPrimaryHover: 'linear-gradient(to right, #4f46e5, #5a51f5)',
            colorPrimaryActive: '#3525cd',
            lineWidth: 0,
            borderRadius: 12, // md (0.75rem = 12px)
          },
          Card: {
            colorBgContainer: '#ffffff', // Active Cards/Elements max pop
            paddingLG: 24, // Generous padding
            borderRadiusLG: 24, // xl (1.5rem = 24px) for cards
          },
          Input: {
            colorBgContainer: '#f2f3ff', // surface-container-low
            colorBorder: 'transparent',
            activeShadow: '0 0 0 2px rgba(53, 37, 205, 0.2)', // 2px primary glow (box-shadow)
            borderRadius: 12,
            paddingBlock: 8,
            paddingInline: 16,
          },
        },
      }}
    >
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/:projectId" element={<Project />} />
      </Routes>
    </ConfigProvider>
  );
}

export default App;

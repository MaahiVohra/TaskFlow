import { ConfigProvider, Button, Card, Input, Space } from 'antd';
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
      <div className="min-h-screen p-8 max-w-4xl mx-auto space-y-12">
        <header className="mb-8">
          <h1 className="text-display-md text-on-surface">Digital Curator</h1>
          <p className="text-body-md text-on-surface-variant">
            A breathable, intentional, and authoritative workspace.
          </p>
        </header>

        <section className="bg-surface-container-low p-8 rounded-xl space-y-6">
          <h2 className="text-headline-sm text-on-surface">Typography & Colors</h2>
          <div className="flex gap-4">
            <Button type="primary">Primary Gradient Action</Button>
            <Button className="bg-surface-container-highest text-on-surface hover:bg-surface-variant transition-colors">
              Secondary Action
            </Button>
            <Button type="text" className="hover:bg-surface-variant">
              Tertiary (Ghost)
            </Button>
          </div>
        </section>

        <section className="space-y-6">
          <h2 className="text-headline-sm text-on-surface">Cards & Depth (No-Line)</h2>
          <div className="grid grid-cols-2 gap-6">
            <Card hoverable className="shadow-fluid">
              <h3 className="text-title-sm text-on-surface mb-2">Task Object Detail</h3>
              <p className="text-body-md text-on-surface-variant mb-4">
                This card uses surface-container-lowest (#ffffff) for max pop against the surface.
              </p>
              <Space>
                <span className="text-label-md px-2 py-1 rounded bg-surface-container text-on-surface-variant">
                  Low Priority
                </span>
                <span className="text-label-md px-2 py-1 rounded bg-tertiary-fixed text-on-tertiary-fixed-variant">
                  Medium
                </span>
                <span className="text-label-md px-2 py-1 rounded bg-error-container text-on-error-container">
                  High Priority
                </span>
              </Space>
            </Card>
            <Card hoverable className="shadow-fluid">
              <h3 className="text-title-sm text-on-surface mb-2">Input Fields</h3>
              <p className="text-body-md text-on-surface-variant mb-4">
                Focus state utilizes a 2px primary glow instead of a line.
              </p>
              <Input placeholder="Type to curate..." className="text-body-md" />
            </Card>
          </div>
        </section>
      </div>
    </ConfigProvider>
  );
}

export default App;

import { useState } from "react";
import {
  ArrowRightOutlined,
  LockOutlined,
  MailOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { Form, Input, Button } from "antd";
import { Link } from "react-router-dom";

export function Register() {
  const [loading, setLoading] = useState(false);

  function handleSubmit() {
    setLoading(true);
    setTimeout(() => setLoading(false), 1500);
  }

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4">
      <main className="w-full max-w-[1000px] grid grid-cols-1 md:grid-cols-2 bg-surface-container-lowest rounded-2xl overflow-hidden min-h-[560px]">
        {/* Branding panel */}
        <div className="hidden md:flex flex-col p-8 bg-surface-container-low justify-between">
          <div>
            <div className="flex items-center gap-2 mb-16">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-on-primary font-bold text-label-lg">
                  T
                </span>
              </div>
              <span className="text-title-md text-primary tracking-tight">
                TaskFlow
              </span>
            </div>

            <h1 className="text-display-md text-on-surface mb-4 leading-tight">
              Start
              <br />
              <span className="text-primary-container">building.</span>
            </h1>
            <p className="text-body-lg text-on-surface-variant max-w-xs">
              Create your workspace and invite your team. Ship faster with
              TaskFlow.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 mt-8">
            <div className="bg-surface-container-lowest p-4 rounded-2xl">
              <p className="text-label-lg text-on-surface mb-1">Free Plan</p>
              <p className="text-body-sm text-on-surface-variant">
                Up to 5 projects
              </p>
            </div>
            <div className="bg-surface-container-lowest p-4 rounded-2xl">
              <p className="text-label-lg text-on-surface mb-1">Teams</p>
              <p className="text-body-sm text-on-surface-variant">
                Invite unlimited
              </p>
            </div>
          </div>
        </div>

        {/* Register form */}
        <div className="flex flex-col justify-center p-8 md:p-16 bg-surface-container-lowest">
          <div className="w-full max-w-sm mx-auto">
            <header className="mb-8">
              <h2 className="text-headline-sm text-on-surface mb-2">
                Create Account
              </h2>
              <p className="text-body-md text-on-surface-variant">
                Sign up to start managing your projects.
              </p>
            </header>

            <Form layout="vertical" onFinish={handleSubmit}>
              <Form.Item
                label="Name"
                name="name"
                rules={[{ required: true, message: "Name required" }]}
              >
                <Input
                  prefix={<UserOutlined className="text-outline! mr-2" />}
                  placeholder="John Doe"
                />
              </Form.Item>

              <Form.Item
                label="Email"
                name="email"
                rules={[
                  { required: true, message: "Email required" },
                  { type: "email", message: "Invalid email" },
                ]}
              >
                <Input
                  prefix={<MailOutlined className="text-outline! mr-2" />}
                  placeholder="name@company.com"
                />
              </Form.Item>

              <Form.Item
                label="Password"
                name="password"
                rules={[
                  { required: true, message: "Password required" },
                  { min: 6, message: "Min 6 characters" },
                ]}
              >
                <Input.Password
                  prefix={<LockOutlined className="text-outline! mr-2" />}
                  placeholder="••••••••"
                />
              </Form.Item>

              <Button
                type="primary"
                htmlType="submit"
                size="large"
                loading={loading}
                className="w-full mt-2"
                icon={<ArrowRightOutlined />}
                iconPosition="end"
              >
                Create Account
              </Button>
            </Form>

            <footer className="mt-8 text-center">
              <p className="text-body-md text-on-surface-variant">
                Have an account?{" "}
                <Link
                  className="text-primary font-medium hover:underline"
                  to="/login"
                >
                  Login
                </Link>
              </p>
            </footer>
          </div>
        </div>
      </main>
    </div>
  );
}

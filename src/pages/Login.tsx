import { Card, Input, Button, Form } from 'antd';
import { Link } from 'react-router-dom';

export default function Login() {
  return (
    <div className="min-h-screen p-8 flex items-center justify-center">
      <Card hoverable className="shadow-fluid w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-display-md text-on-surface mb-2">Welcome Back</h1>
          <p className="text-body-md text-on-surface-variant">
            Enter your credentials to access your workspace.
          </p>
        </div>
        
        <Form layout="vertical" className="space-y-4">
          <Form.Item label={<span className="text-label-md text-on-surface-variant">Email</span>} name="email">
            <Input placeholder="name@example.com" size="large" className="text-body-md" />
          </Form.Item>
          
          <Form.Item label={<span className="text-label-md text-on-surface-variant">Password</span>} name="password">
            <Input.Password placeholder="••••••••" size="large" className="text-body-md" />
          </Form.Item>

          <Button type="primary" size="large" className="w-full mt-4" htmlType="submit">
            Sign In
          </Button>
          
          <div className="text-center mt-6">
            <p className="text-body-md text-on-surface-variant">
              Don't have an account? <Link to="/register" className="text-primary font-medium hover:underline">Register</Link>
            </p>
          </div>
        </Form>
      </Card>
    </div>
  );
}

import { Card, Input, Button, Form } from 'antd';
import { Link } from 'react-router-dom';

export default function Register() {
  return (
    <div className="min-h-screen p-8 flex items-center justify-center">
      <Card hoverable className="shadow-fluid w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-display-md text-on-surface mb-2">Create Account</h1>
          <p className="text-body-md text-on-surface-variant">
            Join the intentional workspace.
          </p>
        </div>
        
        <Form layout="vertical" className="space-y-4">
          <Form.Item label={<span className="text-label-md text-on-surface-variant">Name</span>} name="name">
            <Input placeholder="John Doe" size="large" className="text-body-md" />
          </Form.Item>

          <Form.Item label={<span className="text-label-md text-on-surface-variant">Email</span>} name="email">
            <Input placeholder="name@example.com" size="large" className="text-body-md" />
          </Form.Item>
          
          <Form.Item label={<span className="text-label-md text-on-surface-variant">Password</span>} name="password">
            <Input.Password placeholder="••••••••" size="large" className="text-body-md" />
          </Form.Item>

          <Button type="primary" size="large" className="w-full mt-4" htmlType="submit">
            Sign Up
          </Button>
          
          <div className="text-center mt-6">
            <p className="text-body-md text-on-surface-variant">
              Already have an account? <Link to="/login" className="text-primary font-medium hover:underline">Login</Link>
            </p>
          </div>
        </Form>
      </Card>
    </div>
  );
}

import { useState } from 'react';
import { useRouter } from 'next/router';
import { Form, Input, Button, Card, Typography, message } from 'antd';
import { MailOutlined, LockOutlined, LoginOutlined } from '@ant-design/icons';
const { Title, Text } = Typography;

// export default function Login() {
//   const [form, setForm] = useState({ email:'', password:'' });
//   const [msg, setMsg] = useState('');
//   const router = useRouter();
//   console.log(router.pathname);   // e.g. "/users/[id]"
//   console.log(router.query); 

//   async function submit(e) {
//     e.preventDefault();
//     const res = await fetch('/api/auth/login', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(form) });
//     const data = await res.json();
//     if (!res.ok) return setMsg(data.error || 'Error');
//     // store token
//     localStorage.setItem('token', data.token);
//     router.push('/users');
//   }

  // return (
  //   <div className="container">
  //     <h2>Login</h2>
  //     <form onSubmit={submit}>
  //       <div><input placeholder="Email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} /></div>
  //       <div><input placeholder="Password" type="password" value={form.password} onChange={e=>setForm({...form, password:e.target.value})} /></div>
  //       <button type="submit">Login</button>
  //     </form>
  //     <p>{msg}</p>
  //   </div>
  // );
  export default function Login() {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  // ✅ Properly defined function before render
  const handleFinish = async (values) => {
    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.error || 'Invalid email or password');

      // Save token
      localStorage.setItem('token', data.token);
      message.success('Login successful 🎉');
      router.push('/users');
    } catch (err) {
      message.error(err.message);
    } finally {
      setLoading(false);
    }
  };


    return (
    <div
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '20px',
      }}
    >
      <Card
        style={{
          width: 380,
          borderRadius: 16,
          boxShadow: '0 10px 25px rgba(0,0,0,0.15)',
          background: 'rgba(255, 255, 255, 0.95)',
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <Title level={3} style={{ color: '#333' }}>
            Login 👋
          </Title>
          {/* <Text type="secondary">Login to continue to your dashboard</Text> */}
        </div>

        <Form
          name="login"
          layout="vertical"
          onFinish={handleFinish}
          autoComplete="off"
          size="large"
        >
          <Form.Item
            name="email"
            label="Email"
            rules={[
              { required: true, message: 'Please input your email!' },
              { type: 'email', message: 'Please enter a valid email!' },
            ]}
          >
            <Input
              prefix={<MailOutlined />}
              placeholder="Enter your email"
              allowClear
            />
          </Form.Item>

          <Form.Item
            name="password"
            label="Password"
            rules={[{ required: true, message: 'Please input your password!' }]}
          >
            <Input.Password
              prefix={<LockOutlined />}
              placeholder="Enter your password"
              allowClear
            />
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              icon={<LoginOutlined />}
              loading={loading}
              block
              style={{ borderRadius: 8 }}
            >
              {loading ? 'Logging in...' : 'Login'}
            </Button>
          </Form.Item>

          <div style={{ textAlign: 'center', marginTop: 10 }}>
            <Text>
              Don’t have an account?{' '}
              <a href="/register" style={{ color: '#1677ff' }}>
                Register
              </a>
            </Text>
          </div>
        </Form>
      </Card>
    </div>
  );

}

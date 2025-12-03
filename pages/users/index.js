import { useEffect, useState } from 'react';
import Link from 'next/link';
import useSWR from 'swr';
import { Table, Card, Typography, Form, Input, Button, Space, message } from 'antd';
import { PlusOutlined, EditOutlined, HomeOutlined } from '@ant-design/icons';

const { Title } = Typography;

const fetcher = (url) => fetch(url, {
  headers: { Authorization: 'Bearer ' + localStorage.getItem('token') }
}).then(r => r.json());


export default function UsersPage() {
  const { data, error, mutate, isLoading } = useSWR('/api/users', fetcher);
  // const [form, setForm] = useState({ name:'', email:'', password:'' });
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  // async function create(e) {
  //   e.preventDefault();
  //   await fetch('/api/users', {
  //     method: 'POST',
  //     headers: { 'Content-Type':'application/json', Authorization: 'Bearer ' + localStorage.getItem('token') },
  //     body: JSON.stringify(form)
  //   });
  //   setForm({ name:'', email:'', password:'' });
  //   mutate();
  // }
    const handleCreate = async (values) => {
    setLoading(true);
    try {
      const res = await fetch('/api/users', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer ' + localStorage.getItem('token'),
        },
        body: JSON.stringify(values),
      });

      if (!res.ok) throw new Error('Failed to create user');

      message.success('User created successfully 🎉');
      form.resetFields();
      mutate(); // Refresh user list
    } catch (err) {
      message.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    { title: 'ID', dataIndex: 'id', key: 'id', width: 80 },
    { title: 'Name', dataIndex: 'name', key: 'name', width: 180 },
    { title: 'Email', dataIndex: 'email', key: 'email', width: 220 },
    {
      title: 'Actions',
      key: 'actions',
      render: (_, record) => (
        <Space>
          <Link href={`/users/${record.id}`}>
            <Button type="link" icon={<EditOutlined />} style={{ padding: 0 }}>
              Edit
            </Button>
          </Link>
        </Space>
      ),
    },
  ];

  if (error)
    return (
      <Card style={{ margin: '50px auto', maxWidth: 600, textAlign: 'center' }}>
        <Title level={4} type="danger">
          ❌ Error loading users
        </Title>
      </Card>
    );

  if (isLoading || !data)
    return (
      <Card style={{ margin: '50px auto', maxWidth: 600, textAlign: 'center' }}>
        <Title level={4}>Loading users...</Title>
      </Card>
    );

    return (
    <div style={{ padding: '40px', background: '#f4f6f8', minHeight: '100vh' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <Title level={2} style={{ margin: 0 }}>
          👥 Users
        </Title>
        <Link href="/" style={{ textDecoration: 'none' }}>
          <Button icon={<HomeOutlined />} type="default">
            Home
          </Button>
        </Link>
      </div>

      {/* User Table */}
      <Card
        title="User List"
        bordered={false}
        style={{ borderRadius: 12, boxShadow: '0 2px 10px rgba(0,0,0,0.1)', marginBottom: 32 }}
      >
        <Table
          columns={columns}
          dataSource={data.users}
          rowKey="id"
          pagination={{ pageSize: 5 }}
          bordered
        />
      </Card>

      {/* Create User Form */}
      <Card
        title="Create New User"
        bordered={false}
        style={{ borderRadius: 12, boxShadow: '0 2px 10px rgba(0,0,0,0.1)', maxWidth: 600 }}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleCreate}
          autoComplete="off"
        >
          <Form.Item
            label="Name"
            name="name"
            rules={[{ required: true, message: 'Please enter a name' }]}
          >
            <Input placeholder="Enter name" />
          </Form.Item>

          <Form.Item
            label="Email"
            name="email"
            rules={[
              { required: true, message: 'Please enter an email' },
              { type: 'email', message: 'Enter a valid email' },
            ]}
          >
            <Input placeholder="Enter email" />
          </Form.Item>

          <Form.Item
            label="Password"
            name="password"
            rules={[{ required: true, message: 'Please enter a password' }]}
          >
            <Input.Password placeholder="Enter password" />
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              icon={<PlusOutlined />}
              loading={loading}
              block
              style={{ borderRadius: 8 }}
            >
              {loading ? 'Creating...' : 'Create User'}
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );

  // if (error) return <div className='container'>Error loading users</div>;
  // if (!data) return <div className='container'>Loading...</div>;

  // return (
  //   <div className='container'>
  //     <h2>Users</h2>
  //     <p><Link href='/'>Home</Link></p>
  //     <table border="1" cellPadding="6" style={{borderCollapse:'collapse'}}>
  //       <thead><tr><th>ID</th><th>Name</th><th>Email</th><th>Actions</th></tr></thead>
  //       <tbody>
  //         {data.users.map(u => (
  //           <tr key={u.id}>
  //             <td>{u.id}</td>
  //             <td>{u.name}</td>
  //             <td>{u.email}</td>
  //             <td><Link href={'/users/' + u.id}>Edit</Link></td>
  //           </tr>
  //         ))}
  //       </tbody>
  //     </table>

  //     <h3>Create user</h3>
  //     <form onSubmit={create}>
  //       <div><input placeholder="Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} /></div>
  //       <div><input placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} /></div>
  //       <div><input placeholder="Password" type="password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} /></div>
  //       <button type="submit">Create</button>
  //     </form>
  //   </div>
  // );
}

import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';

export default function UserEdit() {
  const router = useRouter();
  const { id } = router.query;
  const [form, setForm] = useState({ name:'', email:'', password:'' });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    fetch('/api/users/' + id, { headers:{ Authorization: 'Bearer ' + localStorage.getItem('token') }})
      .then(r=>r.json()).then(data => { setForm({ name: data.user.name, email: data.user.email, password: '' }); setLoading(false); })
      .catch(()=>setLoading(false));
  }, [id]);

  async function save(e) {
    e.preventDefault();
    await fetch('/api/users/' + id, {
      method: 'PUT',
      headers: { 'Content-Type':'application/json', Authorization: 'Bearer ' + localStorage.getItem('token') },
      body: JSON.stringify(form)
    });
    router.push('/users');
  }

  async function remove(e) {
    e.preventDefault();
    if (!confirm('Delete user?')) return;
    await fetch('/api/users/' + id, { method: 'DELETE', headers:{ Authorization: 'Bearer ' + localStorage.getItem('token') }});
    router.push('/users');
  }

  if (loading) return <div className='container'>Loading...</div>;

  return (
    <div className='container'>
      <h2>Edit User</h2>
      <form onSubmit={save}>
        <div><input placeholder="Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} /></div>
        <div><input placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} /></div>
        <div><input placeholder="Password (leave blank to keep)" type="password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} /></div>
        <button type="submit">Save</button>
        <button onClick={remove} style={{marginLeft:10}}>Delete</button>
      </form>
    </div>
  );
}

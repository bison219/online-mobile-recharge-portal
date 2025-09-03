import React, { useState, useContext } from 'react';
import api from '../api/axios';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Register(){
  const [name,setName]=useState(''); const [email,setEmail]=useState(''); const [password,setPassword]=useState('');
  const { login } = useContext(AuthContext);
  const nav = useNavigate();
  const submit = async (e)=>{ e.preventDefault();
    try{
      const res = await api.post('/auth/register',{name,email,password});
      login(res.data.user, res.data.token);
      nav('/');
    }catch(err){ alert(err?.response?.data?.msg || 'Registration failed'); }
  };
  return (
    <form className="card auth-card" onSubmit={submit}>
      <h3>Register</h3>
      <input placeholder="Name" value={name} onChange={e=>setName(e.target.value)} />
      <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
      <input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
      <button type="submit">Register</button>
    </form>
  );
}

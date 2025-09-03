import React, { useState } from 'react';
import api from '../api/axios';
const OPERATORS = ['Jio','Airtel','VI','BSNL'];
export default function RechargeForm({ onSuccess }){
  const [phone,setPhone]=useState(''); const [operator,setOperator]=useState(OPERATORS[0]); const [amount,setAmount]=useState('');
  const [loading,setLoading]=useState(false);
  const submit = async (e)=>{ e.preventDefault(); setLoading(true);
    try{
      await api.post('/recharge',{phone,operator,amount: parseFloat(amount)});
      onSuccess && onSuccess();
      setPhone(''); setAmount('');
    }catch(err){ alert(err?.response?.data?.msg || 'Recharge failed'); }
    setLoading(false);
  };
  return (
    <form className="card" onSubmit={submit}>
      <h3>Recharge</h3>
      <input placeholder="Phone (10 digits)" value={phone} onChange={e=>setPhone(e.target.value)} />
      <select value={operator} onChange={e=>setOperator(e.target.value)}>{OPERATORS.map(op=> <option key={op} value={op}>{op}</option>)}</select>
      <input placeholder="Amount" value={amount} onChange={e=>setAmount(e.target.value)} />
      <button type="submit" disabled={loading}>{loading ? 'Processing...' : 'Recharge'}</button>
    </form>
  );
}

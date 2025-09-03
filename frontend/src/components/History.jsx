import React, { useEffect, useState } from 'react';
import api from '../api/axios';
export default function History(){
  const [history,setHistory]=useState([]);
  const load = async ()=>{ try{ const res = await api.get('/recharge/history'); setHistory(res.data);}catch(err){ console.error(err);} };
  useEffect(()=>{ load(); }, []);
  return (
    <div className="card">
      <h3>History</h3>
      {history.length===0 ? <p>No recharges yet.</p> : history.map(r=>(
        <div key={r._id} className="history-card">
          <div><strong>{r.operator}</strong> — {r.phone}</div>
          <div>₹{r.amount} — {new Date(r.createdAt).toLocaleString()}</div>
        </div>
      ))}
    </div>
  );
}

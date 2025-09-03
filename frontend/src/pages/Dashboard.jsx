import React, { useContext, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import RechargeForm from '../components/RechargeForm';
import History from '../components/History';
import { Navigate } from 'react-router-dom';

export default function Dashboard(){
  const { user } = useContext(AuthContext);
  const [updatedAt, setUpdatedAt] = useState(Date.now());
  if (!user) return <Navigate to="/login" replace />;
  return (
    <div className="layout">
      <RechargeForm onSuccess={() => setUpdatedAt(Date.now())} />
      <History key={updatedAt} />
    </div>
  );
}

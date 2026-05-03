import React, { useState,useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './components/MainLayout';
import Login from './components/Login'; // Importa tu nuevo componente
import { CashMovementForm } from './features/cashMovements/components/CashMovementForm';
import ProfitabilityForm from './pages/ProfitabilityForms';

const App: React.FC = () => {
  const [token,setToken] = useState<string | null>(localStorage.getItem('userToken'));
  
  useEffect(() => {
    const handleStorageChange = () => {
      setToken(localStorage.getItem('userToken'));
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
    },[]);
  
  

  return (
    <BrowserRouter>
      <Routes>
        {/* Si hay token, y tratas de ir a /login, te mandamos al home */}
        <Route 
          path="/login" 
          element={token ? <Navigate to="/" replace /> : <Login />} 
        />

        {/* Rutas Protegidas */}
        <Route 
          path="/" 
          element={token ? <MainLayout /> : <Navigate to="/login" replace />}
        >
          <Route index element={<Navigate to="/cash-movements" replace />} />
          <Route path="cash-movements" element={<CashMovementForm onRefresh={() => {}} />} />
          <Route path="profitability-report" element={<ProfitabilityForm />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;

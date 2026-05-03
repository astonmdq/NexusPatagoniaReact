import React, { useState, type ChangeEvent, type FormEvent } from 'react';
import { Mail, Lock, LogIn } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axiosConfig'; 
import './../Styles/Login.css';

interface LoginResponse {
  token: string;
}

const Login: React.FC = () => {
  const navigate = useNavigate();
  const [credentials, setCredentials] = useState({
    email: '',
    password: ''
  });

  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setCredentials(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      // Petición al backend de .NET
      const response = await api.post<LoginResponse>('/auth/login', credentials);
      const { token } = response.data;
      
      // Guardamos el JWT para futuros requests
      localStorage.setItem('userToken', token);
      
      // CAMBIO CLAVE: Usamos navigate('/') en lugar de window.location
      // Esto dispara la validación en App.tsx y carga el MainLayout
      navigate('/'); 
      window.location.reload();
      
    } catch (err: any) {
      // Capturamos el mensaje de error del backend si existe
      const message = err.response?.data?.message || 'Credenciales incorrectas';
      setError(message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
           <h2>Nexus Patagonia</h2>
           <p>Bienvenido. Por favor ingresa tus datos.</p>
        </div>
        
        <form onSubmit={handleSubmit} className="login-form">
          <div className="input-group">
            <label htmlFor="email">Correo Electrónico</label>
            <div className="input-wrapper">
              <Mail size={18} className="input-icon" />
              <input
                id="email"
                type="email"
                name="email"
                value={credentials.email}
                onChange={handleChange}
                required
                placeholder="ejemplo@nexus.com"
                autoComplete="email"
              />
            </div>
          </div>

          <div className="input-group">
            <label htmlFor="password">Contraseña</label>
            <div className="input-wrapper">
              <Lock size={18} className="input-icon" />
              <input
                id="password"
                type="password"
                name="password"
                value={credentials.password}
                onChange={handleChange}
                required
                placeholder="••••••••"
                autoComplete="current-password"
              />
            </div>
          </div>

          {error && <div className="error-message">{error}</div>}

          <button 
            type="submit" 
            className="login-button"
            disabled={isLoading}
          >
            {isLoading ? (
              'Iniciando sesión...'
            ) : (
              <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                <LogIn size={20} /> Entrar
              </span>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
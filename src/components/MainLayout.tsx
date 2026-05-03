// src/components/MainLayout.tsx
import React from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { LogOut, PieChart, DollarSign } from 'lucide-react'; // Aprovechamos lucide para los iconos del menú

const MainLayout: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Función para cerrar sesión
  const handleLogout = () => {
    localStorage.removeItem('userToken'); // Borramos el token
    navigate('/login'); // Redirigimos al login
    window.location.reload(); // Forzamos el refresh para limpiar estados de App.tsx
  };

  const navItemStyle = (path: string) => ({
    margin: '10px 0',
    padding: '12px 15px',
    borderRadius: '8px',
    backgroundColor: location.pathname === path ? '#3e5871' : 'transparent',
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    color: 'white',
    textDecoration: 'none',
    transition: 'background 0.3s',
    fontWeight: location.pathname === path ? '600' : '400'
  });

  return (
    <div style={{ display: 'flex', minHeight: '100vh', fontFamily: '"Segoe UI", Roboto, sans-serif' }}>
      {/* Barra Lateral */}
      <nav style={{ 
        width: '260px', 
        backgroundColor: '#2c3e50', 
        color: 'white', 
        padding: '25px 15px',
        display: 'flex',
        flexDirection: 'column' // Para que el botón de logout quede abajo
      }}>
        <h1 style={{ 
          fontSize: '28px', 
          fontWeight: 'bold', 
          color: '#ffffff', 
          letterSpacing: '2px',
          marginBottom: '40px',
          textAlign: 'center'
        }}>NEXUS</h1>

        <ul style={{ listStyle: 'none', padding: 0, flex: 1 }}>
          <li>
            <Link to="/cash-movements" style={navItemStyle('/cash-movements')}>
              <DollarSign size={18} />
              Cash Movement
            </Link>
          </li>
          <li>
            <Link to="/profitability-report" style={navItemStyle('/profitability-report')}>
              <PieChart size={18} />
              Rentabilidad
            </Link>
          </li>
        </ul>

        {/* Sección de usuario / Logout */}
        <div style={{ borderTop: '1px solid #3e5871', paddingTop: '20px' }}>
          <button 
            onClick={handleLogout}
            style={{
              width: '100%',
              padding: '12px',
              backgroundColor: 'transparent',
              color: '#ff7675', // Un rojo suave para el logout
              border: '1px solid #ff7675',
              borderRadius: '8px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px',
              fontWeight: 'bold',
              transition: 'all 0.3s'
            }}
            onMouseOver={(e) => {
                e.currentTarget.style.backgroundColor = '#ff7675';
                e.currentTarget.style.color = 'white';
            }}
            onMouseOut={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
                e.currentTarget.style.color = '#ff7675';
            }}
          >
            <LogOut size={18} />
            Cerrar Sesión
          </button>
        </div>
      </nav>

      {/* Contenido Principal */}
      <main style={{ flex: 1, padding: '40px', backgroundColor: '#f4f7f6', overflowY: 'auto' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
            <Outlet />
        </div>
      </main>
    </div>
  );
};

export default MainLayout;
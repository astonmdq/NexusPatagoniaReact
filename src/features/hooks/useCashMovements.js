// src/features/cashMovements/hooks/useCashMovements.js
import { useState, useEffect } from 'react';
import axios from 'axios';

export const useCashMovements = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // La URL coincide con el proxy que configuramos en vite.config.js
        const response = await axios.get('/api/CashMovements');
        setData(response.data);
      } catch (error) {
        console.error("Error al cargar movimientos:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return { data, loading };
};
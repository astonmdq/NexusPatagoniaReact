// src/features/cashMovements/components/CashMovementList.tsx
import React, { useEffect, useState } from 'react';
import axios from 'axios';

// 1. Interfaz que espeja tu CashMovementDetailDto de .NET 10
interface CashMovementDetailDto {
  invoiced: boolean;
  amount: number;
  categoryId: number;
  categoryDescription: string;
  subcategoryId?: number | null;
  subcategoryDescription?: string | null;
  date: string;
  description: string;
  employeeId?: number | null;
  employeeName?: string | null;
}

export const CashMovementList: React.FC = () => {
  const [movements, setMovements] = useState<CashMovementDetailDto[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchMovements = async () => {
    try {
      setLoading(true);
      // El proxy de Vite redirige esto a tu API de C#
      const response = await axios.get<CashMovementDetailDto[]>('/api/CashMovement');
      setMovements(response.data);
      setError(null);
    } catch (err) {
      console.error("Error fetching movements:", err);
      setError("No se pudieron cargar los movimientos de caja.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMovements();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center p-10">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <span className="ml-3 text-gray-600">Cargando registros...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 bg-red-50 text-red-700 rounded-md border border-red-200">
        {error}
      </div>
    );
  }

  return (
    <div className="overflow-x-auto bg-white rounded-xl shadow-sm border border-gray-100">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Fecha</th>
            <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Detalle</th>
            <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Categoría</th>
            <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Monto</th>
            <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Fact.</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-100">
          {movements.length === 0 ? (
            <tr>
              <td colSpan={5} className="px-6 py-10 text-center text-gray-400">
                No hay movimientos registrados hoy.
              </td>
            </tr>
          ) : (
            movements.map((item, index) => (
              <tr key={index} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                  {new Date(item.date).toLocaleDateString()}
                </td>
                <td className="px-6 py-4 text-sm text-gray-900 font-medium">
                  {item.description}
                  {item.employeeName && (
                    <span className="block text-xs text-gray-400 font-normal">
                      Resp: {item.employeeName}
                    </span>
                  )}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                    {item.categoryDescription}
                  </span>
                </td>
                <td className={`px-6 py-4 whitespace-nowrap text-sm font-bold ${item.amount < 0 ? 'text-red-600' : 'text-green-600'}`}>
                  ${item.amount.toLocaleString('es-AR', { minimumFractionDigits: 2 })}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-center">
                  {item.invoiced ? (
                    <span className="text-green-500" title="Facturado">✅</span>
                  ) : (
                    <span className="text-gray-300" title="Sin factura">❌</span>
                  )}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};
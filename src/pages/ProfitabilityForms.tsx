import React,{useState} from 'react';
import FileUploadField from '../components/FileUploadField';
import type {DocType} from '../types/profitability';
import { sharedStyles } from '../styles/sharedStyles';
import { theme } from '../styles/theme';

const ProfitabilityForm: React.FC = () => {
    const [grossRevenue, setGrossRevenue] = useState<number>(0);
    const [uploadedFiles, setUploadedFiles] = useState<Record<DocType, File | null>>({
        DDJJ: null,
        COMPRAS: null,
        RECIBOS: null,
        TISH: null,
        UTHGRA: null
    });
    const handleFileChange = (type: DocType, file: File | null) => {
        setUploadedFiles(prev => ({...prev,[type]:file}));
    };

    const handleSubmit = async(e: React.FormEvent) => {
        e.preventDefault();

        const formData = new FormData();
        formData.append('grossRevenue', grossRevenue.toString());
        Object.entries(uploadedFiles).forEach(([type,file]) =>{
            if (file){
                formData.append(type,file);

            }
        });
    };

    return (
    <div style={sharedStyles.card}>
        <h2 style={{ textAlign: 'center', color: theme.colors.secondary, marginBottom: '30px' }}>
            Informe de Rentabilidad
        </h2>
      <form onSubmit={handleSubmit}>
        
        <div style={{ marginBottom: '20px' }}>
          <label style={sharedStyles.inputLabel}>Ingresos Brutos ($)</label>
          <input 
            type="number" 
            value={grossRevenue} 
            onChange={(e) => setGrossRevenue(Number(e.target.value))}
            style={{ width: '100%', padding: '10px', marginBottom: '20px', border: `1px solid ${theme.colors.border}` }}
          />
        </div>

        <h3>Documentación PDF</h3>
        <FileUploadField label="1. DDJJ F931" docType="DDJJ" onFileSelect={(f) => handleFileChange('DDJJ', f)} />
        <FileUploadField label="2. Resumen mensual compras" docType="COMPRAS" onFileSelect={(f) => handleFileChange('COMPRAS', f)} />
        <FileUploadField label="3. Recibos concatenados" docType="RECIBOS" onFileSelect={(f) => handleFileChange('RECIBOS', f)} />
        <FileUploadField label="4. Tasa TISH (Bariloche)" docType="TISH" onFileSelect={(f) => handleFileChange('TISH', f)} />
        
        <button 
          type="submit" 
          style={{ padding: '10px 20px', backgroundColor: '#27ae60', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
        >
          Generar Informe
        </button>
      </form>
    </div>
  );
};

export default ProfitabilityForm;
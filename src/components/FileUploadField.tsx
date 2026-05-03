import React from 'react';
import { theme } from '../styles/theme';

interface FileUploadFieldProps{
    label: string;
    docType: string;
    onFileSelect: (file: File| null)=> void;
}

const FileUploadField: React.FC<FileUploadFieldProps> = ({label, onFileSelect}) => {
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]){
            onFileSelect(e.target.files[0]);
        }else{
            onFileSelect(null);
        }
    };

 return (
    <div style={{ 
      marginBottom: '15px', 
      padding: '10px', 
      backgroundColor: '#f9f9f9',
      border: `1px dashed ${theme.colors.border}`,
      borderRadius: '8px' }}>
      <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600, fontSize:'14px' }}>{label}</label>
      <input 
        type="file" 
        accept="application/pdf" 
        onChange={handleChange} 
        style={{ fontSize: '13px' }}
      />
    </div>
  );
};

export default FileUploadField;
export interface ProfitabilityData {
    grossRevenue: number;
    files:{
        [key:string]:File |null;
    };
}

// Identificadores que el backend espera (transparentes para el usuario)
export type DocType = 'DDJJ' | 'COMPRAS' | 'RECIBOS' | 'TISH' | 'UTHGRA';
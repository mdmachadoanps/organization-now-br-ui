import React, { createContext, useContext, useState, useEffect } from 'react';
import { getEmpresaInfo } from '../services/AuthService';

const EmpresaContext = createContext();

export const useEmpresa = () => {
    const context = useContext(EmpresaContext);
    if (!context) {
        throw new Error('useEmpresa deve ser usado dentro de um EmpresaProvider');
    }
    return context;
};

export const EmpresaProvider = ({ children }) => {
    const [empresa, setEmpresa] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Carregar informações da empresa do localStorage
        const loadEmpresa = () => {
            try {
                const empresaInfo = getEmpresaInfo();
                if (empresaInfo) {
                    setEmpresa(empresaInfo);
                    console.log('🏢 EmpresaContext - Empresa carregada:', empresaInfo);
                } else {
                    console.log('🏢 EmpresaContext - Nenhuma empresa encontrada');
                }
            } catch (error) {
                console.error('🏢 EmpresaContext - Erro ao carregar empresa:', error);
            } finally {
                setLoading(false);
            }
        };

        loadEmpresa();
    }, []);

    const updateEmpresa = (novaEmpresa) => {
        setEmpresa(novaEmpresa);
        console.log('🏢 EmpresaContext - Empresa atualizada:', novaEmpresa);
    };

    const clearEmpresa = () => {
        setEmpresa(null);
        console.log('🏢 EmpresaContext - Empresa limpa');
    };

    const hasEmpresa = () => {
        return empresa !== null && empresa.id !== null;
    };

    const getEmpresaId = () => {
        return empresa?.id || null;
    };

    const getEmpresaNome = () => {
        return empresa?.nome || 'Empresa não definida';
    };

    const value = {
        empresa,
        loading,
        updateEmpresa,
        clearEmpresa,
        hasEmpresa,
        getEmpresaId,
        getEmpresaNome
    };

    return (
        <EmpresaContext.Provider value={value}>
            {children}
        </EmpresaContext.Provider>
    );
};

export default EmpresaContext; 
import React, { useState } from 'react';
import { testBackendConnection } from '../../services/AuthService';

const BackendTest = () => {
    const [testResult, setTestResult] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const testConnection = async () => {
        setIsLoading(true);
        setTestResult('');
        
        try {
            const response = await testBackendConnection();
            setTestResult(`✅ Backend conectado com sucesso! Resposta: ${response.data}`);
        } catch (error) {
            setTestResult(`❌ Erro na conexão: ${error.message}`);
            console.error('Backend connection error:', error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="card">
            <div className="card-header">
                <h4 className="card-title">Teste de Conexão com Backend</h4>
            </div>
            <div className="card-body">
                <button 
                    className="btn btn-primary" 
                    onClick={testConnection}
                    disabled={isLoading}
                >
                    {isLoading ? 'Testando...' : 'Testar Conexão'}
                </button>
                
                {testResult && (
                    <div className="mt-3">
                        <div className={`alert ${testResult.includes('✅') ? 'alert-success' : 'alert-danger'}`}>
                            {testResult}
                        </div>
                    </div>
                )}
                
                <div className="mt-3">
                    <small className="text-muted">
                        Este teste verifica se o backend está rodando e acessível.
                    </small>
                </div>
            </div>
        </div>
    );
};

export default BackendTest;


import React from 'react';

const SimpleLogin = () => {
    return (
        <div style={{ padding: '20px', textAlign: 'center' }}>
            <h1>🔐 Login Simples</h1>
            <p>✅ Componente funcionando!</p>
            <div style={{ margin: '20px 0' }}>
                <button 
                    onClick={() => alert('Botão funcionando!')}
                    style={{ 
                        padding: '10px 20px', 
                        fontSize: '16px',
                        backgroundColor: '#007bff',
                        color: 'white',
                        border: 'none',
                        borderRadius: '5px',
                        cursor: 'pointer'
                    }}
                >
                    Testar Botão
                </button>
            </div>
            <div style={{ marginTop: '20px' }}>
                <a href="/debug" style={{ color: '#007bff', textDecoration: 'none' }}>
                    Ir para Debug
                </a>
            </div>
        </div>
    );
};

export default SimpleLogin;

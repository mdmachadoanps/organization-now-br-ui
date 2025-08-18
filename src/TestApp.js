import React from 'react';

const TestApp = () => {
    return (
        <div style={{ 
            padding: '50px', 
            textAlign: 'center', 
            fontFamily: 'Arial, sans-serif',
            backgroundColor: '#f0f0f0',
            minHeight: '100vh'
        }}>
            <h1 style={{ color: '#333' }}>🧪 Teste Básico</h1>
            <p style={{ fontSize: '18px', color: '#666' }}>
                Se você está vendo esta mensagem, o React está funcionando!
            </p>
            <div style={{ 
                margin: '30px 0',
                padding: '20px',
                backgroundColor: 'white',
                borderRadius: '10px',
                boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
            }}>
                <h3>✅ Status: Funcionando</h3>
                <p>O problema não está no React básico.</p>
            </div>
            <button 
                onClick={() => {
                    alert('🎉 JavaScript funcionando!');
                    console.log('Teste de console funcionando!');
                }}
                style={{ 
                    padding: '15px 30px', 
                    fontSize: '16px',
                    backgroundColor: '#28a745',
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    boxShadow: '0 2px 5px rgba(0,0,0,0.2)'
                }}
            >
                Testar JavaScript
            </button>
        </div>
    );
};

export default TestApp;


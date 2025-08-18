import React from 'react';
import { useSelector } from 'react-redux';
import { isAuthenticated, getCurrentUser } from '../../store/selectors/AuthSelectors';

const AuthDebug = () => {
    const authState = useSelector(state => state.auth);
    const isAuth = useSelector(isAuthenticated);
    const currentUser = useSelector(getCurrentUser);

    return (
        <div className="card">
            <div className="card-header">
                <h4 className="card-title">🔍 Debug de Autenticação</h4>
            </div>
            <div className="card-body">
                <div className="row">
                    <div className="col-md-6">
                        <h6>Estado da Autenticação:</h6>
                        <pre className="bg-light p-2 rounded">
                            {JSON.stringify(authState, null, 2)}
                        </pre>
                    </div>
                    <div className="col-md-6">
                        <h6>Informações do Usuário:</h6>
                        <ul className="list-unstyled">
                            <li><strong>Autenticado:</strong> {isAuth ? '✅ Sim' : '❌ Não'}</li>
                            <li><strong>Token:</strong> {authState.auth.token ? '✅ Presente' : '❌ Ausente'}</li>
                            <li><strong>Email:</strong> {currentUser.email || 'N/A'}</li>
                            <li><strong>Nome:</strong> {currentUser.nome || 'N/A'}</li>
                            <li><strong>Perfil:</strong> {currentUser.perfil || 'N/A'}</li>
                        </ul>
                    </div>
                </div>
                
                <div className="mt-3">
                    <h6>LocalStorage:</h6>
                    <pre className="bg-light p-2 rounded">
                        {localStorage.getItem('userDetails') || 'Nenhum dado encontrado'}
                    </pre>
                </div>
            </div>
        </div>
    );
};

export default AuthDebug;


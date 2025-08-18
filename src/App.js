import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './store/store';
import ThemeContextProvider from './context/ThemeContext';
import { EmpresaProvider } from './contexts/EmpresaContext';
import Markup from './jsx/index';

// Importar páginas de autenticação
import Login from './jsx/pages/Login';
import Registration from './jsx/pages/Registration';
import ForgotPassword from './jsx/pages/ForgotPassword';
import LockScreen from './jsx/pages/LockScreen';
import Error404 from './jsx/pages/Error404';
import Error403 from './jsx/pages/Error403';
import Error500 from './jsx/pages/Error500';
import Error503 from './jsx/pages/Error503';
import Error400 from './jsx/pages/Error400';

// Importar CSS principal
import './css/style.css';

function App() {
    return (
        <Provider store={store}>
            <ThemeContextProvider>
                <EmpresaProvider>
                    <BrowserRouter>
                        <Routes>
                            {/* Rotas de Autenticação - Sem Layout */}
                            <Route path="/login" element={<Login />} />
                            <Route path="/register" element={<Registration />} />
                            <Route path="/forgot-password" element={<ForgotPassword />} />
                            <Route path="/lock-screen" element={<LockScreen />} />
                            
                            {/* Rotas de Erro */}
                            <Route path="/error-400" element={<Error400 />} />
                            <Route path="/error-403" element={<Error403 />} />
                            <Route path="/error-404" element={<Error404 />} />
                            <Route path="/error-500" element={<Error500 />} />
                            <Route path="/error-503" element={<Error503 />} />
                            
                            {/* Rota Principal - Com Layout */}
                            <Route path="/*" element={<Markup />} />
                        </Routes>
                    </BrowserRouter>
                </EmpresaProvider>
            </ThemeContextProvider>
        </Provider>
    );
}

export default App; 
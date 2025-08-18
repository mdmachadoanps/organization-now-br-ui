import axios from 'axios';
import swal from "sweetalert";
import {
    loginConfirmedAction,
    Logout,
} from '../store/actions/AuthActions';
import { API_CONFIG, JWT_CONFIG } from '../config/config';

export function signUp(signupData) {
    console.log('🔐 AuthService - Tentativa de cadastro:');
    console.log('🔐 URL:', `${API_CONFIG.BASE_URL}${API_CONFIG.AUTH.REGISTER}`);
    console.log('🔐 Dados enviados:', signupData);
    
    return axios.post(
        `${API_CONFIG.BASE_URL}${API_CONFIG.AUTH.REGISTER}`,
        signupData,
    ).then(response => {
        console.log('🔐 AuthService - Cadastro realizado com sucesso:', response);
        return response;
    }).catch(error => {
        console.error('🔐 AuthService - Erro no cadastro:', error);
        console.error('🔐 AuthService - Status:', error.response?.status);
        console.error('🔐 AuthService - Dados do erro:', error.response?.data);
        throw error;
    });
}

// Método antigo para compatibilidade (deprecated)
export function signUpOld(email, password, nome, telefone = '', perfil = 'FUNCIONARIO') {
    console.warn('🔐 signUpOld está deprecated. Use signUp com objeto completo.');
    return signUp({
        email,
        senha: password,
        nome,
        telefone,
        perfil
    });
}

export function login(email, password) {
    const postData = {
        email,
        senha: password
    };
    
    console.log('🔐 AuthService - Tentativa de login:');
    console.log('🔐 URL:', `${API_CONFIG.BASE_URL}${API_CONFIG.AUTH.LOGIN}`);
    console.log('🔐 Dados enviados:', postData);
    console.log('🔐 Configuração API:', API_CONFIG);
    
    return axios.post(
        `${API_CONFIG.BASE_URL}${API_CONFIG.AUTH.LOGIN}`,
        postData,
    ).then(response => {
        console.log('🔐 AuthService - Resposta de sucesso:', response);
        return response;
    }).catch(error => {
        console.error('🔐 AuthService - Erro na requisição:', error);
        console.error('🔐 AuthService - Status:', error.response?.status);
        console.error('🔐 AuthService - Dados do erro:', error.response?.data);
        console.error('🔐 AuthService - Headers:', error.response?.headers);
        throw error;
    });
}

export function formatError(errorResponse) {
    if (typeof errorResponse === 'string') {
        return errorResponse;
    }
    
    // Handle backend specific errors
    if (errorResponse && errorResponse.message) {
        return errorResponse.message;
    }
    
    // Default error message
    return 'Erro no login. Tente novamente.';
}

export function saveTokenInLocalStorage(responseData) {
    const tokenDetails = {
        token: responseData.token,
        email: responseData.usuario.email,
        nome: responseData.usuario.nome,
        perfil: responseData.usuario.perfil,
        id: responseData.usuario.id,
        empresaId: responseData.usuario.empresa?.id,
        empresaNome: responseData.usuario.empresa?.nomeFantasia,
        expireDate: new Date().getTime() + JWT_CONFIG.EXPIRATION,
        expiresIn: JWT_CONFIG.EXPIRATION / 1000
    };
    
    console.log('🔐 AuthService - Salvando token com dados da empresa:', tokenDetails);
    localStorage.setItem(JWT_CONFIG.STORAGE_KEY, JSON.stringify(tokenDetails));
}

export function runLogoutTimer(dispatch, timer, navigate) {
    setTimeout(() => {
        dispatch(Logout(navigate));
    }, timer);
}

export function checkAutoLogin(dispatch, navigate) {
    const tokenDetailsString = localStorage.getItem(JWT_CONFIG.STORAGE_KEY);
    let tokenDetails = '';
    
    if (!tokenDetailsString) {
        return;
    }
    
    try {
        tokenDetails = JSON.parse(tokenDetailsString);
    } catch (error) {
        console.error('🔐 AuthService - Erro ao fazer parse do token:', error);
        return;
    }
    
    if (!tokenDetails.token) {
        return;
    }
    
    const expireDate = new Date(tokenDetails.expireDate).getTime();
    const currentDate = new Date().getTime();
    
    if (expireDate <= currentDate) {
        console.log('🔐 AuthService - Token expirado, fazendo logout automático');
        dispatch(Logout(navigate));
        return;
    }
    
    console.log('🔐 AuthService - Auto-login realizado com sucesso');
    dispatch(loginConfirmedAction({
        token: tokenDetails.token,
        usuario: {
            email: tokenDetails.email,
            nome: tokenDetails.nome,
            perfil: tokenDetails.perfil,
            id: tokenDetails.id,
            empresa: {
                id: tokenDetails.empresaId,
                nomeFantasia: tokenDetails.empresaNome
            }
        }
    }));
    
    navigate('/dashboard');
}

export function getAuthToken() {
    const tokenDetailsString = localStorage.getItem(JWT_CONFIG.STORAGE_KEY);
    if (!tokenDetailsString) {
        return null;
    }
    
    try {
        const tokenDetails = JSON.parse(tokenDetailsString);
        return tokenDetails.token;
    } catch (error) {
        console.error('🔐 AuthService - Erro ao obter token:', error);
        return null;
    }
}

export function getEmpresaInfo() {
    const tokenDetailsString = localStorage.getItem(JWT_CONFIG.STORAGE_KEY);
    if (!tokenDetailsString) {
        return null;
    }
    
    try {
        const tokenDetails = JSON.parse(tokenDetailsString);
        return {
            id: tokenDetails.empresaId,
            nome: tokenDetails.empresaNome
        };
    } catch (error) {
        console.error('🔐 AuthService - Erro ao obter dados da empresa:', error);
        return null;
    }
}

export function createAuthenticatedRequest() {
    const token = getAuthToken();
    if (!token) {
        throw new Error('Token não encontrado');
    }
    
    return {
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        }
    };
}

// Funções de teste (mantidas para compatibilidade)
export function testBackendConnection() {
    return axios.get(`${API_CONFIG.BASE_URL}/test`);
}

export function testSimpleEndpoint() {
    return axios.get(`${API_CONFIG.BASE_URL}/api/auth/test`);
}


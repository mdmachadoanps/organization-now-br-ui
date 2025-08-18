import axios from 'axios';
import swal from "sweetalert";
import {
    loginConfirmedAction,
    Logout,
} from '../store/actions/AuthActions';
import { API_CONFIG, JWT_CONFIG } from '../config/config';

export function signUp(email, password, nome) {
    const postData = {
        email,
        senha: password,
        nome,
        perfil: 'FUNCIONARIO' // Default profile
    };
    
    return axios.post(
        `${API_CONFIG.BASE_URL}${API_CONFIG.AUTH.REGISTER}`,
        postData,
    );
}

export function login(email, password) {
    const postData = {
        email,
        senha: password
    };
    
    return axios.post(
        `${API_CONFIG.BASE_URL}${API_CONFIG.AUTH.LOGIN}`,
        postData,
    );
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
        expireDate: new Date().getTime() + JWT_CONFIG.EXPIRATION,
        expiresIn: JWT_CONFIG.EXPIRATION / 1000
    };
    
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
        dispatch(Logout(navigate));
        return;
    }

    try {
        tokenDetails = JSON.parse(tokenDetailsString);
        let expireDate = new Date(tokenDetails.expireDate);
        let todaysDate = new Date();

        if (todaysDate > expireDate) {
            dispatch(Logout(navigate));
            return;
        }
        
        dispatch(loginConfirmedAction(tokenDetails));
        
        const timer = expireDate.getTime() - todaysDate.getTime();
        runLogoutTimer(dispatch, timer, navigate);
    } catch (error) {
        console.error('Error parsing stored token:', error);
        dispatch(Logout(navigate));
    }
}

// Test backend connection
export function testBackendConnection() {
    return axios.get(`${API_CONFIG.BASE_URL}${API_CONFIG.AUTH.TEST}`);
}

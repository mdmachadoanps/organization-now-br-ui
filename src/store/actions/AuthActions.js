import React from 'react';
//import { useNavigate } from "react-router-dom";


import { login, signUp } from '../../services/AuthService';
import { saveTokenInLocalStorage, runLogoutTimer } from '../../services/AuthService';

export const SIGNUP_CONFIRMED_ACTION = '[signup action] confirmed signup';
export const SIGNUP_FAILED_ACTION = '[signup action] failed signup';
export const LOADING_TOGGLE_ACTION = '[Loading action] toggle loading';
export const LOGIN_CONFIRMED_ACTION = '[login action] confirmed login';
export const LOGIN_FAILED_ACTION = '[login action] failed login';
export const LOGOUT_ACTION = '[Logout action] logout action';

export function signupAction(signupData, navigate) {
    return (dispatch) => {
        console.log('🔐 Signup action com dados:', signupData);
        
        signUp(signupData)
        .then((response) => {
            console.log('🔐 Signup bem-sucedido:', response.data);
            saveTokenInLocalStorage(response.data);
            runLogoutTimer(
                dispatch,
                response.data.expiresIn * 1000,
                navigate,
            );
            dispatch(confirmedSignupAction(response.data));
            navigate('/dashboard');
        })
        .catch((error) => {
            console.error('🔐 Erro no signup:', error);
            const errorMessage = formatError(error.response?.data || error.message);
            dispatch(signupFailedAction(errorMessage));
        });
    };
}

// Método antigo para compatibilidade (deprecated)
export function signupActionOld(email, password, nome, telefone, perfil, navigate) {
    console.warn('🔐 signupActionOld está deprecated. Use signupAction com objeto completo.');
    return signupAction({
        email,
        senha: password,
        nome,
        telefone,
        perfil
    }, navigate);
}

export function Logout(navigate) {
    localStorage.removeItem('userDetails');
    navigate('/login');
    
    return {
        type: LOGOUT_ACTION,
    };
}

export function loginAction(email, password, navigate) {
    return (dispatch) => {
        login(email, password)
            .then((response) => { 
                console.log('🔐 Resposta completa:', response.data);
                console.log('🔐 expiresIn:', response.data.expiresIn);
                console.log('🔐 Timer calculado:', response.data.expiresIn * 1000);
                
                saveTokenInLocalStorage(response.data);
                
                // Comentado temporariamente para evitar logout automático
                // runLogoutTimer(
                //     dispatch,
                //     response.data.expiresIn * 1000,
                //     navigate,
                // );
                
                dispatch(loginConfirmedAction(response.data));
                navigate('/dashboard');                
            })
            .catch((error) => {
                const errorMessage = formatError(error.response?.data || error.message);
                dispatch(loginFailedAction(errorMessage));
            });
    };
}

export function loginFailedAction(data) {
    return {
        type: LOGIN_FAILED_ACTION,
        payload: data,
    };
}

export function loginConfirmedAction(data) {
    return {
        type: LOGIN_CONFIRMED_ACTION,
        payload: data,
    };
}

export function confirmedSignupAction(payload) {
    return {
        type: SIGNUP_CONFIRMED_ACTION,
        payload,
    };
}

export function signupFailedAction(payload) {
    return {
        type: SIGNUP_FAILED_ACTION,
        payload,
    };
}

export function loadingToggleAction(status) {
    return {
        type: LOADING_TOGGLE_ACTION,
        payload: status,
    };
}

function formatError(error) {
    if (typeof error === 'string') {
        return error;
    }
    if (error && typeof error === 'object') {
        if (error.message) {
            return error.message;
        }
        if (error.error) {
            return error.error;
        }
    }
    return 'Erro desconhecido';
}

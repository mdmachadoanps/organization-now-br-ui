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

export function signupAction(email, password, nome, navigate) {
    return (dispatch) => {
        signUp(email, password, nome)
        .then((response) => {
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
            const errorMessage = formatError(error.response?.data || error.message);
            dispatch(signupFailedAction(errorMessage));
        });
    };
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
                saveTokenInLocalStorage(response.data);
                runLogoutTimer(
                    dispatch,
                    response.data.expiresIn * 1000,
                    navigate,
                );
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

// Helper function to format errors
function formatError(errorData) {
    if (typeof errorData === 'string') {
        return errorData;
    }
    
    if (errorData && errorData.message) {
        return errorData.message;
    }
    
    return 'Erro desconhecido. Tente novamente.';
}

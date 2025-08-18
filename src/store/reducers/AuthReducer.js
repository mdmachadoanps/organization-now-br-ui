import {
    LOADING_TOGGLE_ACTION,
    LOGIN_CONFIRMED_ACTION,
    LOGIN_FAILED_ACTION,
    LOGOUT_ACTION,
    SIGNUP_CONFIRMED_ACTION,
    SIGNUP_FAILED_ACTION,
} from '../actions/AuthActions';

const initialState = {
    auth: {
        token: '',
        email: '',
        nome: '',
        perfil: '',
        id: null,
        expiresIn: '',
        expireDate: null,
    },
    errorMessage: '',
    successMessage: '',
    showLoading: false,
};

export function AuthReducer(state = initialState, action) {
    console.log('AuthReducer called with action:', action.type, action.payload);
    
    switch (action.type) {
        case SIGNUP_CONFIRMED_ACTION:
            return {
                ...state,
                auth: action.payload,
                errorMessage: '',
                successMessage: 'Cadastro realizado com sucesso!',
                showLoading: false,
            };
        
        case LOGIN_CONFIRMED_ACTION:
            return {
                ...state,
                auth: action.payload,
                errorMessage: '',
                successMessage: 'Login realizado com sucesso!',
                showLoading: false,
            };

        case LOGOUT_ACTION:
            return {
                ...state,
                errorMessage: '',
                successMessage: '',
                auth: {
                    token: '',
                    email: '',
                    nome: '',
                    perfil: '',
                    id: null,
                    expiresIn: '',
                    expireDate: null,
                },
            };

        case SIGNUP_FAILED_ACTION:
        case LOGIN_FAILED_ACTION:
            return {
                ...state,
                errorMessage: action.payload,
                successMessage: '',
                showLoading: false,
            };

        case LOADING_TOGGLE_ACTION:
            return {
                ...state,
                showLoading: action.payload,
            };
        
        default:
            return state;
    }
}

    

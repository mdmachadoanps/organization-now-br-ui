import {
    CLIENTES_LOADING,
    CLIENTES_LOADED,
    CLIENTE_CREATED,
    CLIENTE_UPDATED,
    CLIENTE_DEACTIVATED,
    CLIENTES_ERROR,
    CLIENTES_SEARCHED
} from '../actions/ClienteActions';

const initialState = {
    clientes: [],
    loading: false,
    error: null,
    successMessage: '',
    searchResults: []
};

export function ClienteReducer(state = initialState, action) {
    console.log('🔐 ClienteReducer called with action:', action.type, action.payload);
    
    switch (action.type) {
        case CLIENTES_LOADING:
            return {
                ...state,
                loading: action.payload,
                error: null
            };
        
        case CLIENTES_LOADED:
            return {
                ...state,
                clientes: action.payload,
                loading: false,
                error: null,
                successMessage: 'Clientes carregados com sucesso!'
            };
        
        case CLIENTE_CREATED:
            return {
                ...state,
                clientes: [...state.clientes, action.payload],
                loading: false,
                error: null,
                successMessage: 'Cliente criado com sucesso!'
            };
        
        case CLIENTE_UPDATED:
            return {
                ...state,
                clientes: state.clientes.map(cliente =>
                    cliente.id === action.payload.id ? action.payload : cliente
                ),
                loading: false,
                error: null,
                successMessage: 'Cliente atualizado com sucesso!'
            };
        
        case CLIENTE_DEACTIVATED:
            return {
                ...state,
                clientes: state.clientes.map(cliente =>
                    cliente.id === action.payload ? { ...cliente, ativo: false } : cliente
                ),
                loading: false,
                error: null,
                successMessage: 'Cliente desativado com sucesso!'
            };
        
        case CLIENTES_SEARCHED:
            return {
                ...state,
                searchResults: action.payload,
                loading: false,
                error: null,
                successMessage: 'Busca realizada com sucesso!'
            };
        
        case CLIENTES_ERROR:
            return {
                ...state,
                loading: false,
                error: action.payload,
                successMessage: ''
            };
        
        default:
            return state;
    }
} 
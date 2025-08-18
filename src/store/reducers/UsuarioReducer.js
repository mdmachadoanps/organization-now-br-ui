import {
    USUARIOS_LOADING,
    USUARIOS_LOADED,
    USUARIO_CREATED,
    USUARIO_UPDATED,
    USUARIO_DEACTIVATED,
    USUARIO_ACTIVATED,
    USUARIOS_ERROR
} from '../actions/UsuarioActions';

const initialState = {
    usuarios: [],
    loading: false,
    error: null,
    successMessage: ''
};

export function UsuarioReducer(state = initialState, action) {
    console.log('🔐 UsuarioReducer called with action:', action.type, action.payload);
    
    switch (action.type) {
        case USUARIOS_LOADING:
            return {
                ...state,
                loading: action.payload,
                error: null
            };
        
        case USUARIOS_LOADED:
            return {
                ...state,
                usuarios: action.payload,
                loading: false,
                error: null,
                successMessage: 'Usuários carregados com sucesso!'
            };
        
        case USUARIO_CREATED:
            return {
                ...state,
                usuarios: [...state.usuarios, action.payload],
                loading: false,
                error: null,
                successMessage: 'Usuário criado com sucesso!'
            };
        
        case USUARIO_UPDATED:
            return {
                ...state,
                usuarios: state.usuarios.map(usuario =>
                    usuario.id === action.payload.id ? action.payload : usuario
                ),
                loading: false,
                error: null,
                successMessage: 'Usuário atualizado com sucesso!'
            };
        
        case USUARIO_DEACTIVATED:
            return {
                ...state,
                usuarios: state.usuarios.map(usuario =>
                    usuario.id === action.payload ? { ...usuario, ativo: false } : usuario
                ),
                loading: false,
                error: null,
                successMessage: 'Usuário desativado com sucesso!'
            };
        
        case USUARIO_ACTIVATED:
            return {
                ...state,
                usuarios: state.usuarios.map(usuario =>
                    usuario.id === action.payload ? { ...usuario, ativo: true } : usuario
                ),
                loading: false,
                error: null,
                successMessage: 'Usuário ativado com sucesso!'
            };
        
        case USUARIOS_ERROR:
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
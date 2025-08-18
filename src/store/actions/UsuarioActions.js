import {
    getUsuarios,
    createUsuario,
    updateUsuario,
    deactivateUsuario,
    activateUsuario
} from '../../services/UsuarioService';

// Action Types
export const USUARIOS_LOADING = '[usuarios action] loading';
export const USUARIOS_LOADED = '[usuarios action] loaded';
export const USUARIO_CREATED = '[usuarios action] created';
export const USUARIO_UPDATED = '[usuarios action] updated';
export const USUARIO_DEACTIVATED = '[usuarios action] deactivated';
export const USUARIO_ACTIVATED = '[usuarios action] activated';
export const USUARIOS_ERROR = '[usuarios action] error';

// Action Creators
export const setUsuariosLoading = (loading) => ({
    type: USUARIOS_LOADING,
    payload: loading
});

export const setUsuariosLoaded = (usuarios) => ({
    type: USUARIOS_LOADED,
    payload: usuarios
});

export const setUsuarioCreated = (usuario) => ({
    type: USUARIO_CREATED,
    payload: usuario
});

export const setUsuarioUpdated = (usuario) => ({
    type: USUARIO_UPDATED,
    payload: usuario
});

export const setUsuarioDeactivated = (id) => ({
    type: USUARIO_DEACTIVATED,
    payload: id
});

export const setUsuarioActivated = (id) => ({
    type: USUARIO_ACTIVATED,
    payload: id
});

export const setUsuariosError = (error) => ({
    type: USUARIOS_ERROR,
    payload: error
});

// Thunk Actions
export const loadUsuarios = () => {
    return async (dispatch) => {
        try {
            dispatch(setUsuariosLoading(true));
            const usuarios = await getUsuarios();
            dispatch(setUsuariosLoaded(usuarios));
        } catch (error) {
            console.error('🔐 UsuarioActions - Erro ao carregar usuários:', error);
            dispatch(setUsuariosError(error.message || 'Erro ao carregar usuários'));
        } finally {
            dispatch(setUsuariosLoading(false));
        }
    };
};

export const createUsuarioAction = (usuarioData) => {
    return async (dispatch) => {
        try {
            dispatch(setUsuariosLoading(true));
            const novoUsuario = await createUsuario(usuarioData);
            dispatch(setUsuarioCreated(novoUsuario));
            return novoUsuario;
        } catch (error) {
            console.error('🔐 UsuarioActions - Erro ao criar usuário:', error);
            dispatch(setUsuariosError(error.message || 'Erro ao criar usuário'));
            throw error;
        } finally {
            dispatch(setUsuariosLoading(false));
        }
    };
};

export const updateUsuarioAction = (id, usuarioData) => {
    return async (dispatch) => {
        try {
            dispatch(setUsuariosLoading(true));
            const usuarioAtualizado = await updateUsuario(id, usuarioData);
            dispatch(setUsuarioUpdated(usuarioAtualizado));
            return usuarioAtualizado;
        } catch (error) {
            console.error('🔐 UsuarioActions - Erro ao atualizar usuário:', error);
            dispatch(setUsuariosError(error.message || 'Erro ao atualizar usuário'));
            throw error;
        } finally {
            dispatch(setUsuariosLoading(false));
        }
    };
};

export const deactivateUsuarioAction = (id) => {
    return async (dispatch) => {
        try {
            dispatch(setUsuariosLoading(true));
            await deactivateUsuario(id);
            dispatch(setUsuarioDeactivated(id));
        } catch (error) {
            console.error('🔐 UsuarioActions - Erro ao desativar usuário:', error);
            dispatch(setUsuariosError(error.message || 'Erro ao desativar usuário'));
            throw error;
        } finally {
            dispatch(setUsuariosLoading(false));
        }
    };
};

export const activateUsuarioAction = (id) => {
    return async (dispatch) => {
        try {
            dispatch(setUsuariosLoading(true));
            await activateUsuario(id);
            dispatch(setUsuarioActivated(id));
        } catch (error) {
            console.error('🔐 UsuarioActions - Erro ao ativar usuário:', error);
            dispatch(setUsuariosError(error.message || 'Erro ao ativar usuário'));
            throw error;
        } finally {
            dispatch(setUsuariosLoading(false));
        }
    };
}; 
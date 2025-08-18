import {
    getClientes,
    createCliente,
    updateCliente,
    deactivateCliente,
    searchClientes
} from '../../services/ClienteService';

// Action Types
export const CLIENTES_LOADING = '[clientes action] loading';
export const CLIENTES_LOADED = '[clientes action] loaded';
export const CLIENTE_CREATED = '[clientes action] created';
export const CLIENTE_UPDATED = '[clientes action] updated';
export const CLIENTE_DEACTIVATED = '[clientes action] deactivated';
export const CLIENTES_ERROR = '[clientes action] error';
export const CLIENTES_SEARCHED = '[clientes action] searched';

// Action Creators
export const setClientesLoading = (loading) => ({
    type: CLIENTES_LOADING,
    payload: loading
});

export const setClientesLoaded = (clientes) => ({
    type: CLIENTES_LOADED,
    payload: clientes
});

export const setClienteCreated = (cliente) => ({
    type: CLIENTE_CREATED,
    payload: cliente
});

export const setClienteUpdated = (cliente) => ({
    type: CLIENTE_UPDATED,
    payload: cliente
});

export const setClienteDeactivated = (id) => ({
    type: CLIENTE_DEACTIVATED,
    payload: id
});

export const setClientesError = (error) => ({
    type: CLIENTES_ERROR,
    payload: error
});

export const setClientesSearched = (clientes) => ({
    type: CLIENTES_SEARCHED,
    payload: clientes
});

// Thunk Actions
export const loadClientes = () => {
    return async (dispatch) => {
        try {
            dispatch(setClientesLoading(true));
            const clientes = await getClientes();
            dispatch(setClientesLoaded(clientes));
        } catch (error) {
            console.error('🔐 ClienteActions - Erro ao carregar clientes:', error);
            dispatch(setClientesError(error.message || 'Erro ao carregar clientes'));
        } finally {
            dispatch(setClientesLoading(false));
        }
    };
};

export const createClienteAction = (clienteData) => {
    return async (dispatch) => {
        try {
            dispatch(setClientesLoading(true));
            const novoCliente = await createCliente(clienteData);
            dispatch(setClienteCreated(novoCliente));
            return novoCliente;
        } catch (error) {
            console.error('🔐 ClienteActions - Erro ao criar cliente:', error);
            dispatch(setClientesError(error.message || 'Erro ao criar cliente'));
            throw error;
        } finally {
            dispatch(setClientesLoading(false));
        }
    };
};

export const updateClienteAction = (id, clienteData) => {
    return async (dispatch) => {
        try {
            dispatch(setClientesLoading(true));
            const clienteAtualizado = await updateCliente(id, clienteData);
            dispatch(setClienteUpdated(clienteAtualizado));
            return clienteAtualizado;
        } catch (error) {
            console.error('🔐 ClienteActions - Erro ao atualizar cliente:', error);
            dispatch(setClientesError(error.message || 'Erro ao atualizar cliente'));
            throw error;
        } finally {
            dispatch(setClientesLoading(false));
        }
    };
};

export const deactivateClienteAction = (id) => {
    return async (dispatch) => {
        try {
            dispatch(setClientesLoading(true));
            await deactivateCliente(id);
            dispatch(setClienteDeactivated(id));
        } catch (error) {
            console.error('🔐 ClienteActions - Erro ao desativar cliente:', error);
            dispatch(setClientesError(error.message || 'Erro ao desativar cliente'));
            throw error;
        } finally {
            dispatch(setClientesLoading(false));
        }
    };
};

export const searchClientesAction = (searchTerm) => {
    return async (dispatch) => {
        try {
            dispatch(setClientesLoading(true));
            const clientesFiltrados = await searchClientes(searchTerm);
            dispatch(setClientesSearched(clientesFiltrados));
        } catch (error) {
            console.error('🔐 ClienteActions - Erro ao buscar clientes:', error);
            dispatch(setClientesError(error.message || 'Erro ao buscar clientes'));
        } finally {
            dispatch(setClientesLoading(false));
        }
    };
}; 
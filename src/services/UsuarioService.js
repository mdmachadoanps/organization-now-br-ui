import axios from 'axios';
import { API_CONFIG } from '../config/config';

// Função para obter o token do localStorage
const getAuthToken = () => {
    const tokenDetails = localStorage.getItem('userDetails');
    if (tokenDetails) {
        const parsed = JSON.parse(tokenDetails);
        return parsed.token;
    }
    return null;
};

// Configuração do axios com token de autenticação
const createAuthenticatedRequest = () => {
    const token = getAuthToken();
    return axios.create({
        baseURL: API_CONFIG.BASE_URL,
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        }
    });
};

// Buscar todos os usuários
export const getUsuarios = async () => {
    try {
        const api = createAuthenticatedRequest();
        const response = await api.get(API_CONFIG.USERS);
        console.log('🔐 UsuarioService - Usuários carregados:', response.data);
        return response.data;
    } catch (error) {
        console.error('🔐 UsuarioService - Erro ao buscar usuários:', error);
        throw error;
    }
};

// Buscar usuário por ID
export const getUsuarioById = async (id) => {
    try {
        const api = createAuthenticatedRequest();
        const response = await api.get(`${API_CONFIG.USERS}/${id}`);
        console.log('🔐 UsuarioService - Usuário carregado:', response.data);
        return response.data;
    } catch (error) {
        console.error('🔐 UsuarioService - Erro ao buscar usuário:', error);
        throw error;
    }
};

// Criar novo usuário
export const createUsuario = async (usuarioData) => {
    try {
        const api = createAuthenticatedRequest();
        const response = await api.post(API_CONFIG.USERS, usuarioData);
        console.log('🔐 UsuarioService - Usuário criado:', response.data);
        return response.data;
    } catch (error) {
        console.error('🔐 UsuarioService - Erro ao criar usuário:', error);
        throw error;
    }
};

// Atualizar usuário existente
export const updateUsuario = async (id, usuarioData) => {
    try {
        const api = createAuthenticatedRequest();
        const response = await api.put(`${API_CONFIG.USERS}/${id}`, usuarioData);
        console.log('🔐 UsuarioService - Usuário atualizado:', response.data);
        return response.data;
    } catch (error) {
        console.error('🔐 UsuarioService - Erro ao atualizar usuário:', error);
        throw error;
    }
};

// Desativar usuário (soft delete)
export const deactivateUsuario = async (id) => {
    try {
        const api = createAuthenticatedRequest();
        const response = await api.patch(`${API_CONFIG.USERS}/${id}/deactivate`);
        console.log('🔐 UsuarioService - Usuário desativado:', response.data);
        return response.data;
    } catch (error) {
        console.error('🔐 UsuarioService - Erro ao desativar usuário:', error);
        throw error;
    }
};

// Ativar usuário
export const activateUsuario = async (id) => {
    try {
        const api = createAuthenticatedRequest();
        const response = await api.patch(`${API_CONFIG.USERS}/${id}/activate`);
        console.log('🔐 UsuarioService - Usuário ativado:', response.data);
        return response.data;
    } catch (error) {
        console.error('🔐 UsuarioService - Erro ao ativar usuário:', error);
        throw error;
    }
};

// Buscar usuários por perfil
export const getUsuariosByPerfil = async (perfil) => {
    try {
        const api = createAuthenticatedRequest();
        const response = await api.get(`${API_CONFIG.USERS}/perfil/${perfil}`);
        console.log('🔐 UsuarioService - Usuários por perfil:', response.data);
        return response.data;
    } catch (error) {
        console.error('🔐 UsuarioService - Erro ao buscar usuários por perfil:', error);
        throw error;
    }
};

// Buscar usuários ativos
export const getUsuariosAtivos = async () => {
    try {
        const api = createAuthenticatedRequest();
        const response = await api.get(`${API_CONFIG.USERS}/ativos`);
        console.log('🔐 UsuarioService - Usuários ativos:', response.data);
        return response.data;
    } catch (error) {
        console.error('🔐 UsuarioService - Erro ao buscar usuários ativos:', error);
        throw error;
    }
}; 
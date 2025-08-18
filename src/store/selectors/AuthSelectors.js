export const isAuthenticated = (state) => {
    if (state.auth.auth.token) return true;
    return false;
};

export const getAuthToken = (state) => {
    return state.auth.auth.token;
};

export const getCurrentUser = (state) => {
    return {
        id: state.auth.auth.id,
        email: state.auth.auth.email,
        nome: state.auth.auth.nome,
        perfil: state.auth.auth.perfil
    };
};

export const getUserProfile = (state) => {
    return state.auth.auth.perfil;
};

export const isAdmin = (state) => {
    return state.auth.auth.perfil === 'ADMIN';
};

export const isGestor = (state) => {
    return state.auth.auth.perfil === 'GESTOR';
};

export const isFuncionario = (state) => {
    return state.auth.auth.perfil === 'FUNCIONARIO';
};

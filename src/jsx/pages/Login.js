import React, { useState, useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom'
import { loadingToggleAction, loginAction, signupAction } from '../../store/actions/AuthActions';
import { testBackendConnection, testSimpleEndpoint } from '../../services/AuthService';

// image
import logo from "../../images/logo.svg";
import loginbg from "../../images/pic1.png";

function Login() {
    console.log('🔐 Login component rendering...'); // Debug log
    
    const [email, setEmail] = useState('admin@limpezateste.com.br');
    const [password, setPassword] = useState('123456');
    const [showSignup, setShowSignup] = useState(false);
    const [showEmpresaSelection, setShowEmpresaSelection] = useState(false);
    
    // Signup form state
    const [signupData, setSignupData] = useState({
        nome: '',
        email: '',
        senha: '',
        confirmarSenha: '',
        telefone: '',
        perfil: 'FUNCIONARIO',
        empresa: null
    });
    
    // Empresa selection state
    const [empresas, setEmpresas] = useState([]);
    const [selectedEmpresa, setSelectedEmpresa] = useState(null);
    const [loadingEmpresas, setLoadingEmpresas] = useState(false);
    
    let errorsObj = { email: '', password: '' };
    const [errors, setErrors] = useState(errorsObj);
    const [signupErrors, setSignupErrors] = useState({});

    const navigate = useNavigate();
    const dispatch = useDispatch();
    
    // Redux state
    const errorMessage = useSelector(state => state.auth.errorMessage);
    const successMessage = useSelector(state => state.auth.successMessage);
    const showLoading = useSelector(state => state.auth.showLoading);
    
    useEffect(() => {
        console.log('🔐 Login component mounted');
        console.log('🔐 Redux state:', { errorMessage, successMessage, showLoading });
        
        // Carregar empresas disponíveis
        loadEmpresas();
    }, [errorMessage, successMessage, showLoading]);

    // Carregar empresas disponíveis
    const loadEmpresas = async () => {
        try {
            setLoadingEmpresas(true);
            const response = await fetch('http://localhost:8080/api/empresas');
            if (response.ok) {
                const data = await response.json();
                setEmpresas(data);
                console.log('🏢 Empresas carregadas:', data);
            } else {
                console.error('❌ Erro ao carregar empresas:', response.status);
            }
        } catch (error) {
            console.error('❌ Erro ao carregar empresas:', error);
        } finally {
            setLoadingEmpresas(false);
        }
    };

    function onLogin(e) {
        e.preventDefault();
        console.log('🔐 Login attempt with:', { email, password });
        
        let error = false;
        const errorObj = { ...errorsObj };
        if (email === '') {
            errorObj.email = 'Email é obrigatório';
            error = true;
        }
        if (password === '') {
            errorObj.password = 'Senha é obrigatória';
            error = true;
        }
        setErrors(errorObj);
        if (error) {
            return;
        }
        dispatch(loadingToggleAction(true));	
        dispatch(loginAction(email, password, navigate));
    }

    function onSignup(e) {
        e.preventDefault();
        console.log('🔐 Signup attempt with:', signupData);
        
        let error = false;
        const errorObj = {};
        
        if (signupData.nome === '') {
            errorObj.nome = 'Nome é obrigatório';
            error = true;
        }
        if (signupData.email === '') {
            errorObj.email = 'Email é obrigatório';
            error = true;
        } else if (!/\S+@\S+\.\S+/.test(signupData.email)) {
            errorObj.email = 'Email inválido';
            error = true;
        }
        if (signupData.senha === '') {
            errorObj.senha = 'Senha é obrigatória';
            error = true;
        } else if (signupData.senha.length < 6) {
            errorObj.senha = 'Senha deve ter pelo menos 6 caracteres';
            error = true;
        }
        if (signupData.confirmarSenha === '') {
            errorObj.confirmarSenha = 'Confirmação de senha é obrigatória';
            error = true;
        } else if (signupData.senha !== signupData.confirmarSenha) {
            errorObj.confirmarSenha = 'Senhas não coincidem';
            error = true;
        }
        if (signupData.telefone === '') {
            errorObj.telefone = 'Telefone é obrigatório';
            error = true;
        }
        if (signupData.empresa === null) {
            errorObj.empresa = 'Empresa é obrigatória';
            error = true;
        }
        
        setSignupErrors(errorObj);
        if (error) {
            return;
        }
        
        // Preparar dados para signup incluindo empresa
        const signupPayload = {
            ...signupData,
            empresa: { id: signupData.empresa }
        };
        
        dispatch(loadingToggleAction(true));
        dispatch(signupAction(signupPayload, navigate));
    }

    const handleSignupInputChange = (e) => {
        const { name, value } = e.target;
        setSignupData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleEmpresaChange = (e) => {
        const empresaId = parseInt(e.target.value);
        setSignupData(prev => ({
            ...prev,
            empresa: empresaId
        }));
    };

    const toggleSignup = () => {
        setShowSignup(!showSignup);
        setSignupData({
            nome: '',
            email: '',
            senha: '',
            confirmarSenha: '',
            telefone: '',
            perfil: 'FUNCIONARIO',
            empresa: null
        });
        setSignupErrors({});
    };

    const toggleEmpresaSelection = () => {
        setShowEmpresaSelection(!showEmpresaSelection);
    };

    return (
        <div className="auth-wrapper">
            <div className="auth-content">
                <div className="auth-bg">
                    <span className="r"></span>
                    <span className="r s"></span>
                    <span className="r s"></span>
                    <span className="r"></span>
                </div>
                <form className="card" onSubmit={onLogin}>
                    <div className="card-body text-center">
                        <div className="mb-4">
                            <img src={logo} alt="Logo" className="img-fluid mb-4" style={{ maxHeight: '60px' }} />
                        </div>
                        <h3 className="mb-4">Login</h3>
                        
                        {errorMessage && (
                            <div className="alert alert-danger" role="alert">
                                {errorMessage}
                            </div>
                        )}
                        
                        {successMessage && (
                            <div className="alert alert-success" role="alert">
                                {successMessage}
                            </div>
                        )}
                        
                        <div className="input-group mb-3">
                            <input 
                                type="email" 
                                className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                                placeholder="Email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                            {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                        </div>
                        
                        <div className="input-group mb-4">
                            <input 
                                type="password" 
                                className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                                placeholder="Senha"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                            {errors.password && <div className="invalid-feedback">{errors.password}</div>}
                        </div>
                        
                        <button 
                            className="btn btn-primary shadow-2 mb-4" 
                            type="submit"
                            disabled={showLoading}
                        >
                            {showLoading ? (
                                <>
                                    <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                                    Entrando...
                                </>
                            ) : (
                                'Entrar'
                            )}
                        </button>
                        
                        <p className="mb-2 text-muted">
                            Não tem uma conta?{' '}
                            <button 
                                type="button" 
                                className="btn btn-link p-0" 
                                onClick={toggleSignup}
                            >
                                Cadastre-se
                            </button>
                        </p>
                        
                        <div className="mt-3">
                            <button 
                                type="button" 
                                className="btn btn-outline-info btn-sm"
                                onClick={toggleEmpresaSelection}
                            >
                                {showEmpresaSelection ? 'Ocultar' : 'Ver'} Empresas Disponíveis
                            </button>
                        </div>
                        
                        {showEmpresaSelection && (
                            <div className="mt-3 p-3 border rounded bg-light">
                                <h6>🏢 Empresas Disponíveis:</h6>
                                {loadingEmpresas ? (
                                    <div className="text-center">
                                        <div className="spinner-border spinner-border-sm" role="status">
                                            <span className="visually-hidden">Carregando...</span>
                                        </div>
                                        <small>Carregando empresas...</small>
                                    </div>
                                ) : empresas.length > 0 ? (
                                    <div className="text-start">
                                        {empresas.map(empresa => (
                                            <div key={empresa.id} className="mb-2">
                                                <strong>{empresa.nomeFantasia}</strong>
                                                <br />
                                                <small className="text-muted">
                                                    CNPJ: {empresa.cnpj} | Email: {empresa.email}
                                                </small>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <small className="text-muted">Nenhuma empresa disponível</small>
                                )}
                            </div>
                        )}
                    </div>
                </form>
                
                {/* Signup Form */}
                {showSignup && (
                    <form className="card mt-3" onSubmit={onSignup}>
                        <div className="card-body">
                            <h4 className="text-center mb-4">Cadastro de Usuário</h4>
                            
                            <div className="row">
                                <div className="col-md-6">
                                    <div className="input-group mb-3">
                                        <input 
                                            type="text" 
                                            className={`form-control ${signupErrors.nome ? 'is-invalid' : ''}`}
                                            placeholder="Nome completo"
                                            name="nome"
                                            value={signupData.nome}
                                            onChange={handleSignupInputChange}
                                        />
                                        {signupErrors.nome && <div className="invalid-feedback">{signupErrors.nome}</div>}
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="input-group mb-3">
                                        <input 
                                            type="email" 
                                            className={`form-control ${signupErrors.email ? 'is-invalid' : ''}`}
                                            placeholder="Email"
                                            name="email"
                                            value={signupData.email}
                                            onChange={handleSignupInputChange}
                                        />
                                        {signupErrors.email && <div className="invalid-feedback">{signupErrors.email}</div>}
                                    </div>
                                </div>
                            </div>
                            
                            <div className="row">
                                <div className="col-md-6">
                                    <div className="input-group mb-3">
                                        <input 
                                            type="password" 
                                            className={`form-control ${signupErrors.senha ? 'is-invalid' : ''}`}
                                            placeholder="Senha"
                                            name="senha"
                                            value={signupData.senha}
                                            onChange={handleSignupInputChange}
                                        />
                                        {signupErrors.senha && <div className="invalid-feedback">{signupErrors.senha}</div>}
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="input-group mb-3">
                                        <input 
                                            type="password" 
                                            className={`form-control ${signupErrors.confirmarSenha ? 'is-invalid' : ''}`}
                                            placeholder="Confirmar senha"
                                            name="confirmarSenha"
                                            value={signupData.confirmarSenha}
                                            onChange={handleSignupInputChange}
                                        />
                                        {signupErrors.confirmarSenha && <div className="invalid-feedback">{signupErrors.confirmarSenha}</div>}
                                    </div>
                                </div>
                            </div>
                            
                            <div className="row">
                                <div className="col-md-6">
                                    <div className="input-group mb-3">
                                        <input 
                                            type="tel" 
                                            className={`form-control ${signupErrors.telefone ? 'is-invalid' : ''}`}
                                            placeholder="Telefone"
                                            name="telefone"
                                            value={signupData.telefone}
                                            onChange={handleSignupInputChange}
                                        />
                                        {signupErrors.telefone && <div className="invalid-feedback">{signupErrors.telefone}</div>}
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="input-group mb-3">
                                        <select 
                                            className={`form-select ${signupErrors.perfil ? 'is-invalid' : ''}`}
                                            name="perfil"
                                            value={signupData.perfil}
                                            onChange={handleSignupInputChange}
                                        >
                                            <option value="FUNCIONARIO">Funcionário</option>
                                            <option value="GESTOR">Gestor</option>
                                            <option value="ADMIN">Administrador</option>
                                        </select>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="input-group mb-3">
                                <select 
                                    className={`form-select ${signupErrors.empresa ? 'is-invalid' : ''}`}
                                    name="empresa"
                                    value={signupData.empresa || ''}
                                    onChange={handleEmpresaChange}
                                >
                                    <option value="">Selecione uma empresa</option>
                                    {empresas.map(empresa => (
                                        <option key={empresa.id} value={empresa.id}>
                                            {empresa.nomeFantasia} - {empresa.cnpj}
                                        </option>
                                    ))}
                                </select>
                                {signupErrors.empresa && <div className="invalid-feedback">{signupErrors.empresa}</div>}
                            </div>
                            
                            <div className="d-grid gap-2">
                                <button 
                                    className="btn btn-success" 
                                    type="submit"
                                    disabled={showLoading}
                                >
                                    {showLoading ? (
                                        <>
                                            <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                                            Cadastrando...
                                        </>
                                    ) : (
                                        'Cadastrar'
                                    )}
                                </button>
                                <button 
                                    type="button" 
                                    className="btn btn-secondary"
                                    onClick={toggleSignup}
                                >
                                    Cancelar
                                </button>
                            </div>
                        </div>
                    </form>
                )}
            </div>
        </div>
    );
}

export default Login;

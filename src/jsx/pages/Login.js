import React, { useState } from 'react'
import { connect, useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom'
import { loadingToggleAction, loginAction, signupAction } from '../../store/actions/AuthActions';

// image
import logo from "../../images/logo.svg";
import loginbg from "../../images/pic1.png";

function Login(props) {
    const [email, setEmail] = useState('demo@example.com');
    const [password, setPassword] = useState('123456');
    const [showSignup, setShowSignup] = useState(false);
    
    // Signup form state
    const [signupData, setSignupData] = useState({
        nome: '',
        email: '',
        senha: '',
        confirmarSenha: ''
    });
    
    let errorsObj = { email: '', password: '' };
    const [errors, setErrors] = useState(errorsObj);
    const [signupErrors, setSignupErrors] = useState({});

    const navigate = useNavigate();
    const dispatch = useDispatch();
    
    function onLogin(e) {
        e.preventDefault();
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
        let error = false;
        const errorObj = {};
        
        if (signupData.nome === '') {
            errorObj.nome = 'Nome é obrigatório';
            error = true;
        }
        if (signupData.email === '') {
            errorObj.email = 'Email é obrigatório';
            error = true;
        }
        if (signupData.senha === '') {
            errorObj.senha = 'Senha é obrigatória';
            error = true;
        }
        if (signupData.senha !== signupData.confirmarSenha) {
            errorObj.confirmarSenha = 'Senhas não coincidem';
            error = true;
        }
        if (signupData.senha.length < 6) {
            errorObj.senha = 'Senha deve ter pelo menos 6 caracteres';
            error = true;
        }
        
        setSignupErrors(errorObj);
        if (error) {
            return;
        }
        
        dispatch(loadingToggleAction(true));
        dispatch(signupAction(signupData.email, signupData.senha, signupData.nome, navigate));
    }

    const handleSignupChange = (e) => {
        const { name, value } = e.target;
        setSignupData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    return (
        <div className="authincation d-flex flex-column flex-lg-row flex-column-fluid">
            <div className="login-aside text-center d-flex flex-column flex-row-auto">
                <div className="d-flex flex-column-auto flex-column pt-lg-40 pt-15">
                    <div className="text-center mb-4 pt-5">
                        <img src={logo} alt="" />
                    </div>
                    <h3 className="mb-2">Bem-vindo de volta!</h3>
                    <p>Sistema de Gestão de Agendamentos<br />Organization Now BR</p>
                </div>
                <div className="aside-image" style={{backgroundImage:"url(" + loginbg + ")"}}></div>
            </div>
            <div className="container flex-row-fluid d-flex flex-column justify-content-center position-relative overflow-hidden p-7 mx-auto">
                <div className="d-flex justify-content-center h-100 align-items-center">
                    <div className="authincation-content style-2">
                        <div className="row no-gutters">
                            <div className="col-xl-12 tab-content">
                                <div id="sign-in" className="auth-form form-validation">
                                    {props.errorMessage && (
                                        <div className='bg-red-300 text-red-900 border border-red-900 p-3 my-2 rounded'>
                                            {props.errorMessage}
                                        </div>
                                    )}
                                    {props.successMessage && (
                                        <div className='bg-green-300 text-green-900 border border-green-900 p-3 my-2 rounded'>
                                            {props.successMessage}
                                        </div>
                                    )}
                                    
                                    {/* Login Form */}
                                    {!showSignup && (
                                        <form onSubmit={onLogin} className="form-validate">
                                            <h3 className="text-center mb-4 text-black">Entrar na sua conta</h3>
                                            <div className="form-group mb-3">
                                                <label className="mb-1" htmlFor="val-email"><strong>Email</strong></label>
                                                <div>
                                                    <input 
                                                        type="email" 
                                                        className="form-control"
                                                        value={email}
                                                        onChange={(e) => setEmail(e.target.value)}
                                                        placeholder="Digite seu email"
                                                    />
                                                </div>
                                                {errors.email && <div className="text-danger fs-12">{errors.email}</div>}
                                            </div>
                                            <div className="form-group mb-3">
                                                <label className="mb-1"><strong>Senha</strong></label>
                                                <input
                                                    type="password"
                                                    className="form-control"
                                                    value={password}
                                                    placeholder="Digite sua senha"
                                                    onChange={(e) => setPassword(e.target.value)}
                                                />
                                                {errors.password && <div className="text-danger fs-12">{errors.password}</div>}
                                            </div>
                                            <div className="text-center form-group mb-3">
                                                <button 
                                                    type="submit" 
                                                    className="btn btn-primary btn-block"
                                                    disabled={props.showLoading}
                                                >
                                                    {props.showLoading ? 'Entrando...' : 'Entrar'}
                                                </button>
                                            </div>
                                        </form>
                                    )}

                                    {/* Signup Form */}
                                    {showSignup && (
                                        <form onSubmit={onSignup} className="form-validate">
                                            <h3 className="text-center mb-4 text-black">Criar nova conta</h3>
                                            <div className="form-group mb-3">
                                                <label className="mb-1"><strong>Nome Completo</strong></label>
                                                <input
                                                    type="text"
                                                    className="form-control"
                                                    name="nome"
                                                    value={signupData.nome}
                                                    onChange={handleSignupChange}
                                                    placeholder="Digite seu nome completo"
                                                />
                                                {signupErrors.nome && <div className="text-danger fs-12">{signupErrors.nome}</div>}
                                            </div>
                                            <div className="form-group mb-3">
                                                <label className="mb-1"><strong>Email</strong></label>
                                                <input
                                                    type="email"
                                                    className="form-control"
                                                    name="email"
                                                    value={signupData.email}
                                                    onChange={handleSignupChange}
                                                    placeholder="Digite seu email"
                                                />
                                                {signupErrors.email && <div className="text-danger fs-12">{signupErrors.email}</div>}
                                            </div>
                                            <div className="form-group mb-3">
                                                <label className="mb-1"><strong>Senha</strong></label>
                                                <input
                                                    type="password"
                                                    className="form-control"
                                                    name="senha"
                                                    value={signupData.senha}
                                                    onChange={handleSignupChange}
                                                    placeholder="Digite sua senha"
                                                />
                                                {signupErrors.senha && <div className="text-danger fs-12">{signupErrors.senha}</div>}
                                            </div>
                                            <div className="form-group mb-3">
                                                <label className="mb-1"><strong>Confirmar Senha</strong></label>
                                                <input
                                                    type="password"
                                                    className="form-control"
                                                    name="confirmarSenha"
                                                    value={signupData.confirmarSenha}
                                                    onChange={handleSignupChange}
                                                    placeholder="Confirme sua senha"
                                                />
                                                {signupErrors.confirmarSenha && <div className="text-danger fs-12">{signupErrors.confirmarSenha}</div>}
                                            </div>
                                            <div className="text-center form-group mb-3">
                                                <button 
                                                    type="submit" 
                                                    className="btn btn-success btn-block"
                                                    disabled={props.showLoading}
                                                >
                                                    {props.showLoading ? 'Criando conta...' : 'Criar Conta'}
                                                </button>
                                            </div>
                                        </form>
                                    )}

                                    <div className="new-account mt-3 text-center">
                                        {!showSignup ? (
                                            <p>Não tem uma conta? 
                                                <button 
                                                    className="btn btn-link text-primary p-0 ml-1" 
                                                    onClick={() => setShowSignup(true)}
                                                >
                                                    Cadastre-se
                                                </button>
                                            </p>
                                        ) : (
                                            <p>Já tem uma conta? 
                                                <button 
                                                    className="btn btn-link text-primary p-0 ml-1" 
                                                    onClick={() => setShowSignup(false)}
                                                >
                                                    Faça login
                                                </button>
                                            </p>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>	
    );
}

const mapStateToProps = (state) => {
    return {
        errorMessage: state.auth.errorMessage,
        successMessage: state.auth.successMessage,
        showLoading: state.auth.showLoading,
    };
};

export default connect(mapStateToProps)(Login);

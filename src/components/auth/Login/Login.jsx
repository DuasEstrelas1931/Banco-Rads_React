// src/components/auth/Login/Login.jsx
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useAuth } from '../../../contexts/AuthContext';
import './Login.css';

const Login = () => {
    const navigate = useNavigate();
    const { login } = useAuth();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        numeroConta: '',
        senha: ''
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!formData.numeroConta || !formData.senha) {
            toast.warning('Preencha todos os campos');
            return;
        }

        setLoading(true);
        try {
            const response = await login(formData);
            
            if (response.sucesso) {
                toast.success('Login realizado com sucesso!');
                navigate('/dashboard');
            } else {
                toast.error(response.mensagem);
            }
        } catch (error) {
            toast.error('Erro ao realizar login');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-container">
            <div className="login-card">
                <div className="login-header">
                    <h2>🏦 Banco RADS</h2>
                    <p>Login</p>
                </div>
                <div className="login-body">
                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label>Número da Conta</label>
                            <input
                                type="text"
                                className="form-control"
                                name="numeroConta"
                                value={formData.numeroConta}
                                onChange={handleChange}
                                placeholder="Digite o número da conta"
                                disabled={loading}
                            />
                        </div>
                        <div className="form-group">
                            <label>Senha</label>
                            <input
                                type="password"
                                className="form-control"
                                name="senha"
                                value={formData.senha}
                                onChange={handleChange}
                                placeholder="Digite sua senha"
                                disabled={loading}
                            />
                        </div>
                        <button 
                            type="submit" 
                            className="btn-login"
                            disabled={loading}
                        >
                            {loading ? 'Entrando...' : 'Entrar'}
                        </button>
                    </form>
                    <hr />
                    <div className="text-center">
                        <Link to="/register">Não tem conta? Cadastre-se</Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
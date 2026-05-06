// src/components/auth/Register/Register.jsx
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useAuth } from '../../../contexts/AuthContext';
import { TiposConta } from '../../../models/models'; 
import './Register.css';

const Register = () => {
    const navigate = useNavigate();
    const { register } = useAuth();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        nomeCompleto: '',
        cpf: '',
        email: '',
        senha: '',
        confirmarSenha: '',
        tipoConta: TiposConta.CORRENTE
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (formData.senha !== formData.confirmarSenha) {
            toast.warning('As senhas não conferem');
            return;
        }

        if (formData.senha.length < 4) {
            toast.warning('A senha deve ter no mínimo 4 caracteres');
            return;
        }

        setLoading(true);
        try {
            const response = await register(formData);
            
            if (response.sucesso) {
                toast.success('Conta criada com sucesso! Faça login para continuar.');
                navigate('/login');
            } else {
                toast.error(response.mensagem);
            }
        } catch (error) {
            toast.error('Erro ao criar conta');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="register-container">
            <div className="register-card">
                <div className="register-header">
                    <h2>🏦 Banco RADS</h2>
                    <p>Criar nova conta</p>
                </div>
                <div className="register-body">
                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label>Nome Completo</label>
                            <input
                                type="text"
                                className="form-control"
                                name="nomeCompleto"
                                value={formData.nomeCompleto}
                                onChange={handleChange}
                                required
                                disabled={loading}
                            />
                        </div>
                        <div className="form-group">
                            <label>CPF</label>
                            <input
                                type="text"
                                className="form-control"
                                name="cpf"
                                value={formData.cpf}
                                onChange={handleChange}
                                placeholder="000.000.000-00"
                                required
                                disabled={loading}
                            />
                        </div>
                        <div className="form-group">
                            <label>Email</label>
                            <input
                                type="email"
                                className="form-control"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                disabled={loading}
                            />
                        </div>
                        <div className="form-group">
                            <label>Tipo de Conta</label>
                            <select
                                className="form-control"
                                name="tipoConta"
                                value={formData.tipoConta}
                                onChange={handleChange}
                                disabled={loading}
                            >
                                <option value={TiposConta.CORRENTE}>Conta Corrente</option>
                                <option value={TiposConta.POUPANCA}>Conta Poupança</option>
                                <option value={TiposConta.SALARIO}>Conta Salário</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <label>Senha</label>
                            <input
                                type="password"
                                className="form-control"
                                name="senha"
                                value={formData.senha}
                                onChange={handleChange}
                                required
                                disabled={loading}
                            />
                        </div>
                        <div className="form-group">
                            <label>Confirmar Senha</label>
                            <input
                                type="password"
                                className="form-control"
                                name="confirmarSenha"
                                value={formData.confirmarSenha}
                                onChange={handleChange}
                                required
                                disabled={loading}
                            />
                        </div>
                        <button 
                            type="submit" 
                            className="btn-register"
                            disabled={loading}
                        >
                            {loading ? 'Criando conta...' : 'Criar Conta'}
                        </button>
                    </form>
                    <hr />
                    <div className="text-center">
                        <Link to="/login">Já tem conta? Faça login</Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Register;
// src/components/auth/Register/Register.jsx
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useAuth } from '../../../contexts/AuthContext';
import { TiposConta } from '../../../models/models';
import { formatCpf, formatPhone } from '../../../utils/formatters';
import './Register.css';

const Register = () => {
    const navigate = useNavigate();
    const { register } = useAuth();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        nomeCompleto: '',
        cpf: '',
        telefone: '',
        email: '',
        senha: '',
        confirmarSenha: '',
        tipoConta: TiposConta.CORRENTE
    });

    // Handler para mudanças genéricas
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // Handler específico para CPF com formatação
    const handleCpfChange = (e) => {
        let value = e.target.value.replace(/\D/g, ''); // Remove tudo que não é número
        
        if (value.length <= 14) {
            // Aplica a máscara de CPF
            if (value.length > 9) {
                value = value.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
            } else if (value.length > 6) {
                value = value.replace(/(\d{3})(\d{3})(\d{3})/, '$1.$2.$3');
            } else if (value.length > 3) {
                value = value.replace(/(\d{3})(\d{3})/, '$1.$2');
            } else if (value.length > 0) {
                value = value.replace(/(\d{3})/, '$1');
            }
            
            setFormData({
                ...formData,
                cpf: value
            });
        }
    };

    // Handler específico para Telefone com formatação
    const handleTelefoneChange = (e) => {
        let value = e.target.value.replace(/\D/g, ''); // Remove tudo que não é número
        
        if (value.length <= 11) {
            // Aplica a máscara de telefone
            if (value.length > 10) {
                value = value.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
            } else if (value.length > 6) {
                value = value.replace(/(\d{2})(\d{4})(\d{4})/, '($1) $2-$3');
            } else if (value.length > 2) {
                value = value.replace(/(\d{2})(\d{4})/, '($1) $2');
            } else if (value.length > 0) {
                value = value.replace(/(\d{2})/, '($1');
            }
            
            setFormData({
                ...formData,
                telefone: value
            });
        }
    };

    // Validação de CPF
    const validarCPF = (cpf) => {
        const cpfLimpo = cpf.replace(/\D/g, '');
        
        if (cpfLimpo.length !== 11) return false;
        
        // Elimina CPFs conhecidos como inválidos
        if (/^(\d)\1{10}$/.test(cpfLimpo)) return false;
        
        // Validação do primeiro dígito verificador
        let soma = 0;
        for (let i = 0; i < 9; i++) {
            soma += parseInt(cpfLimpo.charAt(i)) * (10 - i);
        }
        let resto = 11 - (soma % 11);
        let digitoVerificador1 = resto === 10 || resto === 11 ? 0 : resto;
        
        if (digitoVerificador1 !== parseInt(cpfLimpo.charAt(9))) return false;
        
        // Validação do segundo dígito verificador
        soma = 0;
        for (let i = 0; i < 10; i++) {
            soma += parseInt(cpfLimpo.charAt(i)) * (11 - i);
        }
        resto = 11 - (soma % 11);
        let digitoVerificador2 = resto === 10 || resto === 11 ? 0 : resto;
        
        return digitoVerificador2 === parseInt(cpfLimpo.charAt(10));
    };

    // Validação de Email
    const validarEmail = (email) => {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    };

    // Validação de Telefone
    const validarTelefone = (telefone) => {
        const telefoneLimpo = telefone.replace(/\D/g, '');
        return telefoneLimpo.length >= 10 && telefoneLimpo.length <= 14;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        // Validação do Nome Completo
        if (!formData.nomeCompleto.trim()) {
            toast.warning('Nome completo é obrigatório');
            return;
        }
        
        if (formData.nomeCompleto.trim().length < 3) {
            toast.warning('Nome completo deve ter pelo menos 3 caracteres');
            return;
        }
        
        // Validação do CPF
        if (!formData.cpf) {
            toast.warning('CPF é obrigatório');
            return;
        }
        
        if (!validarCPF(formData.cpf)) {
            console.log(formData.cpf);
            toast.warning('CPF inválido. Digite um CPF válido (11 dígitos)');
            return;
        }
        
        // Validação do Email
        if (!formData.email) {
            toast.warning('Email é obrigatório');
            return;
        }
        
        if (!validarEmail(formData.email)) {
            toast.warning('Email inválido. Digite um email válido (exemplo@dominio.com)');
            return;
        }
        
        // Validação do Telefone
        if (!formData.telefone) {
            toast.warning('Telefone é obrigatório');
            return;
        }
        
        if (!validarTelefone(formData.telefone)) {
            toast.warning('Telefone inválido. Digite um telefone com DDD (10 ou 11 dígitos)');
            return;
        }
        
        // Validação da Senha
        if (!formData.senha) {
            toast.warning('Senha é obrigatória');
            return;
        }
        
        if (formData.senha.length < 4) {
            toast.warning('A senha deve ter no mínimo 4 caracteres');
            return;
        }
        
        // Validação da Confirmação de Senha
        if (formData.senha !== formData.confirmarSenha) {
            toast.warning('As senhas não conferem');
            return;
        }

        // Prepara os dados para enviar ao backend (removendo formatações)
        const dadosParaEnviar = {
            nomeCompleto: formData.nomeCompleto.trim(),
            cpf: formData.cpf.replace(/\D/g, ''), // Remove pontos e traços
            email: formData.email.toLowerCase().trim(),
            telefone: formData.telefone.replace(/\D/g, ''), // Remove parênteses, espaços e traços
            senha: formData.senha,
            confirmarSenha: formData.confirmarSenha,
            tipoConta: formData.tipoConta
        };

        console.log('📤 Enviando dados para o backend:', dadosParaEnviar);

        setLoading(true);
        try {
            const response = await register(dadosParaEnviar);
            
            console.log('📥 Resposta do backend:', response);
            
            if (response.sucesso) {
                toast.success('✅ Conta criada com sucesso! Faça login para continuar.');
                // Limpar o formulário
                setFormData({
                    nomeCompleto: '',
                    cpf: '',
                    telefone: '',
                    email: '',
                    senha: '',
                    confirmarSenha: '',
                    tipoConta: TiposConta.CORRENTE
                });
                // Redirecionar para o login após 2 segundos
                setTimeout(() => {
                    navigate('/login');
                }, 2000);
            } else {
                // Tratamento de erros detalhados do backend
                if (response.errors) {
                    // Se houver erros de validação do backend
                    Object.keys(response.errors).forEach((campo) => {
                        response.errors[campo].forEach((erro) => {
                            toast.error(`${campo}: ${erro}`);
                        });
                    });
                } else if (response.message) {
                    toast.error(response.message);
                } else if (response.mensagem) {
                    toast.error(response.mensagem);
                } else {
                    toast.error('Erro ao criar conta. Verifique os dados e tente novamente.');
                }
            }
        } catch (error) {
            console.error('❌ Erro no registro:', error);
            if (error.response?.data?.message) {
                toast.error(error.response.data.message);
            } else if (error.message) {
                toast.error(error.message);
            } else {
                toast.error('Erro ao criar conta. Tente novamente mais tarde.');
            }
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
                            <label>Nome Completo *</label>
                            <input
                                type="text"
                                className="form-control"
                                name="nomeCompleto"
                                value={formData.nomeCompleto}
                                onChange={handleChange}
                                placeholder="Digite seu nome completo"
                                required
                                disabled={loading}
                            />
                        </div>

                        <div className="form-group">
                            <label>CPF *</label>
                            <input
                                type="text"
                                className="form-control"
                                name="cpf"
                                value={formData.cpf}
                                onChange={handleCpfChange}
                                placeholder="000.000.000-00"
                                maxLength="14"
                                required
                                disabled={loading}
                            />
                            <small className="text-muted">Digite apenas números (11 dígitos)</small>
                        </div>

                        <div className="form-group">
                            <label>Email *</label>
                            <input
                                type="email"
                                className="form-control"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="seu@email.com"
                                required
                                disabled={loading}
                            />
                        </div>

                        <div className="form-group">
                            <label>Telefone *</label>
                            <input
                                type="text"
                                className="form-control"
                                name="telefone"
                                value={formData.telefone}
                                onChange={handleTelefoneChange}
                                placeholder="(00) 00000-0000"
                                maxLength="15"
                                required
                                disabled={loading}
                            />
                            <small className="text-muted">Exemplo: (11) 91234-5678</small>
                        </div>

                        <div className="form-group">
                            <label>Tipo de Conta *</label>
                            <select
                                className="form-control"
                                name="tipoConta"
                                value={formData.tipoConta}
                                onChange={handleChange}
                                disabled={loading}
                            >
                                <option value={TiposConta.CORRENTE}>💳 Conta Corrente (com cheque especial)</option>
                                <option value={TiposConta.POUPANCA}>💰 Conta Poupança (com rendimento)</option>
                                <option value={TiposConta.SALARIO}>💼 Conta Salário (para funcionários)</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label>Senha *</label>
                            <input
                                type="password"
                                className="form-control"
                                name="senha"
                                value={formData.senha}
                                onChange={handleChange}
                                placeholder="Mínimo 4 caracteres"
                                required
                                disabled={loading}
                            />
                        </div>

                        <div className="form-group">
                            <label>Confirmar Senha *</label>
                            <input
                                type="password"
                                className="form-control"
                                name="confirmarSenha"
                                value={formData.confirmarSenha}
                                onChange={handleChange}
                                placeholder="Confirme sua senha"
                                required
                                disabled={loading}
                            />
                        </div>

                        <button 
                            type="submit" 
                            className="btn-register"
                            disabled={loading}
                        >
                            {loading ? '🔄 Criando conta...' : '✅ Criar Conta'}
                        </button>
                    </form>
                    
                    <hr />
                    
                    <div className="text-center">
                        <Link to="/login">
                            🔑 Já tem conta? Faça login
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Register;
// src/components/dashboard/Transferencia/Transferencia.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import contaService from '../../../services/conta.service';
import { formatCurrency } from '../../../utils/formatters';
import './Transferencia.css';

const Transferencia = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        contaDestino: '',
        valor: '',
        senha: '',
        confirmarSenha: ''
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!formData.contaDestino || !formData.valor || !formData.senha) {
            toast.warning('Preencha todos os campos');
            return;
        }

        const valor = parseFloat(formData.valor);
        if (isNaN(valor) || valor <= 0) {
            toast.warning('Valor inválido');
            return;
        }

        if (formData.senha !== formData.confirmarSenha) {
            toast.warning('As senhas não conferem');
            return;
        }

        setLoading(true);
        try {
            const response = await contaService.transferir(
                formData.contaDestino,
                valor,
                formData.senha
            );
            
            toast.success(`Transferência de ${formatCurrency(response.valor)} realizada com sucesso!`);
            navigate('/dashboard');
        } catch (error) {
            toast.error(error.message || 'Erro ao realizar transferência');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="transferencia-container">
            <div className="transferencia-card">
                <div className="transferencia-header">
                    <h2>🔄 Transferência Bancária</h2>
                    <p>Transfira dinheiro para outras contas</p>
                </div>
                <div className="transferencia-body">
                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label>Conta Destino</label>
                            <input
                                type="text"
                                className="form-control"
                                name="contaDestino"
                                value={formData.contaDestino}
                                onChange={handleChange}
                                placeholder="Digite o número da conta destino"
                                disabled={loading}
                                required
                            />
                        </div>
                        
                        <div className="form-group">
                            <label>Valor da Transferência</label>
                            <input
                                type="number"
                                className="form-control"
                                name="valor"
                                value={formData.valor}
                                onChange={handleChange}
                                placeholder="Digite o valor"
                                step="0.01"
                                min="0.01"
                                disabled={loading}
                                required
                            />
                        </div>
                        
                        <div className="form-group">
                            <label>Sua Senha</label>
                            <input
                                type="password"
                                className="form-control"
                                name="senha"
                                value={formData.senha}
                                onChange={handleChange}
                                placeholder="Digite sua senha"
                                disabled={loading}
                                required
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
                                placeholder="Confirme sua senha"
                                disabled={loading}
                                required
                            />
                        </div>
                        
                        <div className="alert alert-info">
                            <strong>ℹ️ Informações importantes:</strong>
                            <ul>
                                <li>Transferências são processadas instantaneamente</li>
                                <li>Confira os dados da conta destino antes de confirmar</li>
                                <li>Não é possível transferir para a mesma conta</li>
                            </ul>
                        </div>
                        
                        <div className="button-group">
                            <button 
                                type="button" 
                                className="btn-cancelar"
                                onClick={() => navigate('/dashboard')}
                                disabled={loading}
                            >
                                Cancelar
                            </button>
                            <button 
                                type="submit" 
                                className="btn-transferir"
                                disabled={loading}
                            >
                                {loading ? 'Processando...' : 'Confirmar Transferência'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Transferencia;
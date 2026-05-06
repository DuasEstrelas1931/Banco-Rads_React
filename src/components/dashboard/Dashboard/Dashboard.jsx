// src/components/dashboard/Dashboard/Dashboard.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useAuth } from '../../../contexts/AuthContext';
import contaService from '../../../services/conta.service';
import { formatCurrency, formatDate } from '../../../utils/formatters';
import './Dashboard.css';

const Dashboard = () => {
    const navigate = useNavigate();
    const { user, logout } = useAuth();
    const [saldo, setSaldo] = useState(0);
    const [extrato, setExtrato] = useState([]);
    const [loading, setLoading] = useState(false);
    const [depositoValor, setDepositoValor] = useState('');
    const [saqueValor, setSaqueValor] = useState('');
    const [saqueSenha, setSaqueSenha] = useState('');
    const [transferenciaConta, setTransferenciaConta] = useState('');
    const [transferenciaValor, setTransferenciaValor] = useState('');
    const [transferenciaSenha, setTransferenciaSenha] = useState('');

    useEffect(() => {
        carregarDados();
        carregarExtrato();
    }, []);

    const carregarDados = async () => {
        try {
            const response = await contaService.getSaldo();
            setSaldo(response.saldo);
        } catch (error) {
            toast.error('Erro ao carregar saldo');
        }
    };

    const carregarExtrato = async () => {
        try {
            const response = await contaService.getExtrato();
            setExtrato(response);
        } catch (error) {
            toast.error('Erro ao carregar extrato');
        }
    };

    const handleDepositar = async (e) => {
        e.preventDefault();
        const valor = parseFloat(depositoValor);
        
        if (isNaN(valor) || valor <= 0) {
            toast.warning('Valor inválido');
            return;
        }

        setLoading(true);
        try {
            const response = await contaService.depositar(valor);
            toast.success(`Depósito de ${formatCurrency(response.valor)} realizado!`);
            await carregarDados();
            await carregarExtrato();
            setDepositoValor('');
        } catch (error) {
            toast.error(error.message || 'Erro ao depositar');
        } finally {
            setLoading(false);
        }
    };

    const handleSacar = async (e) => {
        e.preventDefault();
        const valor = parseFloat(saqueValor);
        
        if (isNaN(valor) || valor <= 0) {
            toast.warning('Valor inválido');
            return;
        }

        if (!saqueSenha) {
            toast.warning('Digite sua senha');
            return;
        }

        setLoading(true);
        try {
            const response = await contaService.sacar(valor, saqueSenha);
            toast.success(`Saque de ${formatCurrency(response.valor)} realizado!`);
            await carregarDados();
            await carregarExtrato();
            setSaqueValor('');
            setSaqueSenha('');
        } catch (error) {
            toast.error(error.message || 'Erro ao sacar');
        } finally {
            setLoading(false);
        }
    };

    const handleTransferir = async (e) => {
        e.preventDefault();
        const valor = parseFloat(transferenciaValor);
        
        if (isNaN(valor) || valor <= 0) {
            toast.warning('Valor inválido');
            return;
        }

        if (!transferenciaConta) {
            toast.warning('Digite a conta destino');
            return;
        }

        if (!transferenciaSenha) {
            toast.warning('Digite sua senha');
            return;
        }

        setLoading(true);
        try {
            const response = await contaService.transferir(transferenciaConta, valor, transferenciaSenha);
            toast.success(`Transferência de ${formatCurrency(response.valor)} realizada!`);
            await carregarDados();
            await carregarExtrato();
            setTransferenciaConta('');
            setTransferenciaValor('');
            setTransferenciaSenha('');
        } catch (error) {
            toast.error(error.message || 'Erro ao transferir');
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = () => {
        logout();
        navigate('/login');
        toast.info('Logout realizado');
    };

    const getTipoContaIcon = () => {
        switch (user?.tipoConta) {
            case 'CORRENTE':
                return '💳';
            case 'POUPANCA':
                return '💰';
            case 'SALARIO':
                return '💼';
            default:
                return '🏦';
        }
    };

    return (
        <div className="dashboard-container">
            {/* Header */}
            <div className="dashboard-header">
                <div className="container">
                    <div className="header-content">
                        <div>
                            <h2>Bem-vindo, {user?.titular}</h2>
                            <p>
                                {getTipoContaIcon()} Conta: {user?.numeroConta} | Tipo: {user?.tipoConta}
                            </p>
                        </div>
                        <button onClick={handleLogout} className="btn-logout">
                            Sair
                        </button>
                    </div>
                </div>
            </div>

            <div className="container">
                {/* Saldo */}
                <div className="saldo-card">
                    <div className="saldo-content">
                        <h5>Saldo Atual</h5>
                        <h2 className={`saldo-valor ${saldo >= 0 ? 'positive' : 'negative'}`}>
                            {formatCurrency(saldo)}
                        </h2>
                        <button onClick={carregarDados} className="btn-refresh">
                            🔄 Atualizar
                        </button>
                    </div>
                </div>

                {/* Operações */}
                <div className="row">
                    {/* Depósito */}
                    <div className="col-md-4">
                        <div className="operacao-card">
                            <div className="operacao-icon">💰</div>
                            <h5>Depositar</h5>
                            <form onSubmit={handleDepositar}>
                                <input
                                    type="number"
                                    className="form-control"
                                    placeholder="Valor"
                                    value={depositoValor}
                                    onChange={(e) => setDepositoValor(e.target.value)}
                                    disabled={loading}
                                    step="0.01"
                                />
                                <button type="submit" className="btn-depositar" disabled={loading}>
                                    Depositar
                                </button>
                            </form>
                        </div>
                    </div>

                    {/* Saque */}
                    <div className="col-md-4">
                        <div className="operacao-card">
                            <div className="operacao-icon">💸</div>
                            <h5>Sacar</h5>
                            <form onSubmit={handleSacar}>
                                <input
                                    type="number"
                                    className="form-control"
                                    placeholder="Valor"
                                    value={saqueValor}
                                    onChange={(e) => setSaqueValor(e.target.value)}
                                    disabled={loading}
                                    step="0.01"
                                />
                                <input
                                    type="password"
                                    className="form-control"
                                    placeholder="Senha"
                                    value={saqueSenha}
                                    onChange={(e) => setSaqueSenha(e.target.value)}
                                    disabled={loading}
                                />
                                <button type="submit" className="btn-sacar" disabled={loading}>
                                    Sacar
                                </button>
                            </form>
                        </div>
                    </div>

                    {/* Transferência */}
                    <div className="col-md-4">
                        <div className="operacao-card">
                            <div className="operacao-icon">🔄</div>
                            <h5>Transferir</h5>
                            <form onSubmit={handleTransferir}>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Conta Destino"
                                    value={transferenciaConta}
                                    onChange={(e) => setTransferenciaConta(e.target.value)}
                                    disabled={loading}
                                />
                                <input
                                    type="number"
                                    className="form-control"
                                    placeholder="Valor"
                                    value={transferenciaValor}
                                    onChange={(e) => setTransferenciaValor(e.target.value)}
                                    disabled={loading}
                                    step="0.01"
                                />
                                <input
                                    type="password"
                                    className="form-control"
                                    placeholder="Senha"
                                    value={transferenciaSenha}
                                    onChange={(e) => setTransferenciaSenha(e.target.value)}
                                    disabled={loading}
                                />
                                <button type="submit" className="btn-transferir" disabled={loading}>
                                    Transferir
                                </button>
                            </form>
                        </div>
                    </div>
                </div>

                {/* Extrato */}
                <div className="extrato-card">
                    <div className="extrato-header">
                        <h5>📜 Últimas Movimentações</h5>
                    </div>
                    <div className="extrato-body">
                        {extrato.length === 0 ? (
                            <p className="text-center">Nenhuma movimentação encontrada</p>
                        ) : (
                            <div className="table-responsive">
                                <table className="table">
                                    <thead>
                                        <tr>
                                            <th>Data</th>
                                            <th>Operação</th>
                                            <th>Valor</th>
                                            <th>Saldo após</th>
                                            <th>Descrição</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {extrato.map((transacao) => (
                                            <tr key={transacao.idTransacao}>
                                                <td>{formatDate(transacao.dataTransacao)}</td>
                                                <td>
                                                    <span className={`badge badge-${transacao.tipoTransacao.toLowerCase()}`}>
                                                        {transacao.tipoTransacao}
                                                    </span>
                                                </td>
                                                <td className={transacao.tipoTransacao === 'DEPOSITO' ? 'text-success' : 'text-danger'}>
                                                    {formatCurrency(transacao.valor)}
                                                </td>
                                                <td>{formatCurrency(transacao.saldoApos)}</td>
                                                <td>{transacao.descricao}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
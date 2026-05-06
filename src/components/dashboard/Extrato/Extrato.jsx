// src/components/dashboard/Extrato/Extrato.jsx
import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import contaService from '../../../services/conta.service';
import { formatCurrency, formatDate } from '../../../utils/formatters';
import './Extrato.css';

const Extrato = () => {
    const [extrato, setExtrato] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filtro, setFiltro] = useState({
        dataInicio: '',
        dataFim: ''
    });

    useEffect(() => {
        carregarExtrato();
    }, []);

    const carregarExtrato = async () => {
        setLoading(true);
        try {
            const response = await contaService.getExtrato(
                filtro.dataInicio || null,
                filtro.dataFim || null
            );
            setExtrato(response);
        } catch (error) {
            toast.error('Erro ao carregar extrato');
        } finally {
            setLoading(false);
        }
    };

    const handleFiltrar = (e) => {
        e.preventDefault();
        carregarExtrato();
    };

    const handleLimparFiltros = () => {
        setFiltro({ dataInicio: '', dataFim: '' });
        setTimeout(() => carregarExtrato(), 100);
    };

    const getTotalMovimentacao = () => {
        const total = extrato.reduce((acc, transacao) => {
            if (transacao.tipoTransacao === 'DEPOSITO') {
                return acc + transacao.valor;
            } else if (transacao.tipoTransacao === 'SAQUE') {
                return acc - transacao.valor;
            } else if (transacao.tipoTransacao === 'TRANSFERENCIA') {
                return acc - transacao.valor;
            }
            return acc;
        }, 0);
        
        return total;
    };

    if (loading) {
        return (
            <div className="extrato-loading">
                <div className="spinner"></div>
                <p>Carregando extrato...</p>
            </div>
        );
    }

    return (
        <div className="extrato-page">
            <div className="extrato-filters">
                <h3>Filtrar Extrato</h3>
                <form onSubmit={handleFiltrar}>
                    <div className="filter-group">
                        <label>Data Início</label>
                        <input
                            type="date"
                            className="form-control"
                            value={filtro.dataInicio}
                            onChange={(e) => setFiltro({...filtro, dataInicio: e.target.value})}
                        />
                    </div>
                    <div className="filter-group">
                        <label>Data Fim</label>
                        <input
                            type="date"
                            className="form-control"
                            value={filtro.dataFim}
                            onChange={(e) => setFiltro({...filtro, dataFim: e.target.value})}
                        />
                    </div>
                    <div className="filter-buttons">
                        <button type="submit" className="btn-filtrar">
                            Filtrar
                        </button>
                        <button type="button" className="btn-limpar" onClick={handleLimparFiltros}>
                            Limpar
                        </button>
                    </div>
                </form>
            </div>

            <div className="extrato-resumo">
                <div className="resumo-card">
                    <h4>Total de Transações</h4>
                    <p>{extrato.length}</p>
                </div>
                <div className="resumo-card">
                    <h4>Movimentação Total</h4>
                    <p className={getTotalMovimentacao() >= 0 ? 'text-success' : 'text-danger'}>
                        {formatCurrency(getTotalMovimentacao())}
                    </p>
                </div>
            </div>

            <div className="extrato-list">
                {extrato.length === 0 ? (
                    <div className="empty-state">
                        <p>📭 Nenhuma movimentação encontrada</p>
                    </div>
                ) : (
                    <div className="table-responsive">
                        <table className="extrato-table">
                            <thead>
                                <tr>
                                    <th>Data/Hora</th>
                                    <th>Operação</th>
                                    <th>Valor</th>
                                    <th>Saldo Após</th>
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
                                            {transacao.tipoTransacao === 'DEPOSITO' ? '+' : '-'} {formatCurrency(transacao.valor)}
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
    );
};

export default Extrato;
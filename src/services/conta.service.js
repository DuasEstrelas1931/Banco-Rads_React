// src/services/conta.service.js
import axios from 'axios';
import { API_CONFIG } from '../utils/config';
import tokenService from './token.service';

class ContaService {
    constructor() {
        this.api = axios.create({
            baseURL: API_CONFIG.BASE_URL,
            headers: {
                'Content-Type': 'application/json'
            }
        });

        // Interceptor para adicionar token
        this.api.interceptors.request.use(
            (config) => {
                const token = tokenService.getToken();
                if (token) {
                    config.headers.Authorization = `Bearer ${token}`;
                }
                return config;
            },
            (error) => {
                return Promise.reject(error);
            }
        );
    }

    async getSaldo() {
        try {
            const response = await this.api.get(API_CONFIG.ENDPOINTS.CONTA.SALDO);
            return response.data;
        } catch (error) {
            throw error.response?.data || error;
        }
    }

    async depositar(valor) {
        try {
            const response = await this.api.post(API_CONFIG.ENDPOINTS.CONTA.DEPOSITAR, { valor });
            return response.data;
        } catch (error) {
            throw error.response?.data || error;
        }
    }

    async sacar(valor, senha) {
        try {
            const response = await this.api.post(API_CONFIG.ENDPOINTS.CONTA.SACAR, { valor, senha });
            return response.data;
        } catch (error) {
            throw error.response?.data || error;
        }
    }

    async transferir(numeroContaDestino, valor, senha) {
        try {
            const response = await this.api.post(API_CONFIG.ENDPOINTS.CONTA.TRANSFERIR, {
                numeroContaDestino,
                valor,
                senha
            });
            return response.data;
        } catch (error) {
            throw error.response?.data || error;
        }
    }

    async getExtrato(dataInicio = null, dataFim = null) {
        try {
            let params = {};
            if (dataInicio) params.dataInicio = dataInicio;
            if (dataFim) params.dataFim = dataFim;
            
            const response = await this.api.get(API_CONFIG.ENDPOINTS.CONTA.EXTRATO, { params });
            return response.data;
        } catch (error) {
            throw error.response?.data || error;
        }
    }
}

export default new ContaService();
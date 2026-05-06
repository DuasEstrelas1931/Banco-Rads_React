// src/utils/config.js

export const API_CONFIG = {
    BASE_URL: import.meta.env.VITE_API_URL,
    ENDPOINTS: {
        AUTH: {
            LOGIN: '/auth/login',
            REGISTER: '/auth/register'
        },
        CONTA: {
            SALDO: '/conta/saldo',
            DEPOSITAR: '/conta/depositar',
            SACAR: '/conta/sacar',
            TRANSFERIR: '/conta/transferir',
            EXTRATO: '/conta/extrato'
        }
    }
};

export const APP_CONFIG = {
    TOKEN_KEY: 'token',
    DADOS_CONTA_KEY: 'dadosConta',
    TOKEN_EXPIRE_HOURS: 8
};

export const FORMATS = {
    CURRENCY: 'pt-BR',
    DATE: 'pt-BR',
    CURRENCY_STYLE: 'currency',
    CURRENCY_CURRENCY: 'BRL'
};
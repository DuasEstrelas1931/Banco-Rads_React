// src/utils/formatters.js
import { FORMATS } from "./config.js";

export const formatCurrency = (value) => {
    return new Intl.NumberFormat(FORMATS.CURRENCY, {
        style: FORMATS.CURRENCY_STYLE,
        currency: FORMATS.CURRENCY_CURRENCY
    }).format(value);
};

export const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString(FORMATS.DATE, {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
};

export const formatDateOnly = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString(FORMATS.DATE);
};

export const formatCpf = (cpf) => {
    if (!cpf) return '';
    const cpfLimpo = cpf.replace(/\D/g, '');
    if (cpfLimpo.length !== 11) return cpf;
    return cpfLimpo.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
};

export const formatPhone = (phone) => {
    if (!phone) return '';
    const phoneLimpo = phone.replace(/\D/g, '');
    if (phoneLimpo.length === 11) {
        return phoneLimpo.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
    } else if (phoneLimpo.length === 10) {
        return phoneLimpo.replace(/(\d{2})(\d{4})(\d{4})/, '($1) $2-$3');
    }
    return phone;
};

// Função para remover formatação (enviar ao backend)
export const unformatCpf = (cpf) => {
    return cpf.replace(/\D/g, '');
};

export const unformatPhone = (phone) => {
    return phone.replace(/\D/g, '');
};
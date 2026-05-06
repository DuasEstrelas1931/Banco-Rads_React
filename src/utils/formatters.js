// src/utils/formatters.js
import { FORMATS } from "./config";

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
    return cpf.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
};

export const formatPhone = (phone) => {
    return phone.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
};
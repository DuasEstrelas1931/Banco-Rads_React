// src/services/token.service.js
import { jwtDecode } from 'jwt-decode';
import { APP_CONFIG } from '../utils/config.js';

class TokenService {
    setToken(token) {
        localStorage.setItem(APP_CONFIG.TOKEN_KEY, token);
    }

    getToken() {
        // CORREÇÃO: Remover o parâmetro 'token' extra
        return localStorage.getItem(APP_CONFIG.TOKEN_KEY);
    }

    removeToken() {
        localStorage.removeItem(APP_CONFIG.TOKEN_KEY);
    }

    hasToken() {
        return !!this.getToken();
    }

    decodeToken() {
        const token = this.getToken();
        if (!token) return null;
        
        try {
            return jwtDecode(token);
        } catch (error) {
            console.error('Erro ao decodificar token:', error);
            return null;
        }
    }

    isTokenExpired() {
        const token = this.getToken();
        if (!token) return true;
        
        try {
            const decoded = jwtDecode(token);
            const currentTime = Date.now() / 1000;
            return decoded.exp < currentTime;
        } catch (error) {
            return true;
        }
    }

    getTokenExpirationDate() {
        const decoded = this.decodeToken();
        if (!decoded || !decoded.exp) return null;
        return new Date(decoded.exp * 1000);
    }
}

export default new TokenService();
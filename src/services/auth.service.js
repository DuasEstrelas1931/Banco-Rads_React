import axios from "axios";
import { API_CONFIG } from "../utils/config";
import tokenService from "./token.service";

class AuthService {
    constructor() {
        this.api = axios.create({
            baseURL: API_CONFIG.BASE_URL,
            headers: {
                'Content-Type': 'application/json'
            }
        });
    }

    async login(credentials) {
        try {
            const response = await this.api.post(API_CONFIG.ENDPOINTS.AUTH.LOGIN,
                credentials);
                if (response.data.sucesso && response.data.token) {
                    tokenService.setToken(response.data.token);
                    localStorage.setItem('dadosConta', JSON.stringify(response.data.dadosConta));
                }
                return response.data;
        } catch (error) {
            if (error.response) {
                return error.response.data;
            }
            throw error;            
        }
    }

    async register(userData) {
        try {            
            console.log(userData);
            const response = await this.api.post(API_CONFIG.ENDPOINTS.AUTH.REGISTER, userData);
            return response.data;
        } catch (error) {
              console.log(error.response.data);
            if (error.response) {
                return error.response.data;
            }
            throw error;
        }
    }

    logout() {
        tokenService.removeToken();
        localStorage.removeItem('dadosConta');
    }

    isAuthenticated() {
        return tokenService.hasToken() && !tokenService.isTokenExpired();
    }

    getCurrentUser() {
        const dadosConta = localStorage.getItem('dadosConta');
        if (dadosConta) {
            return JSON.parse(dadosConta);
        }
        return null;
    }
}

export default new AuthService();
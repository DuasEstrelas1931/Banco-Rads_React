export const TiposConta = {
    CORRENTE: "CORRENTE",
    POUPANCA: "POUPANCA",
    SALARIO:"SALARIO"
};

export class LoginRequest {
    constructor(numeroConta, senha) {
        this.numeroConta = numeroConta;
        this.senha = senha;
    }

}

export class RegisterRequest {
    constructor(nomeCompleto, cpf, email, senha,confirmarSenha, tipoConta) {
        this.nomeCompleto = nomeCompleto;
        this.cpf = cpf;
        this.email = email;
        this.senha = senha;
        this.confirmarSenha = confirmarSenha;
        this.tipoConta = tipoConta;
        
    }
}

export class AuthResponse {
    constructor(sucesso, mensagem, token, expiracao, dadosConta) {
        this.sucesso = sucesso;
        this.mensagem = mensagem;
        this.token = token;
        this.expiracao = expiracao;
        this.dadosConta = dadosConta;
    }
}

export class DadosConta {
    constructor(idConta, numeroConta, tipoConta, titular, saldo, status) {
        this.idConta = idConta;
        this.numeroConta = numeroConta;
        this.tipoConta = tipoConta;
        this.titular = titular;
        this.saldo = saldo;
        this.status = status;
    }
}

export class Transacao {
    constructor(idTransacao, tipoTransacao, valor, dataTransacao, descricao, saldoApos) {
        this.idTransacao = idTransacao;
        this.tipoTransacao = tipoTransacao;
        this.valor = valor;
        this.dataTransacao = dataTransacao;
        this.descricao = descricao;
        this.saldoApos = saldoApos;
    }
}
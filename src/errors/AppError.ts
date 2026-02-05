/**
* AppError automatiza a gestão de erros na aplicação.
* Ao estender a classe nativa 'Error', ela mantém o
comportamento padrão de erros,
* mas permite adicionar informações específicas para
APIs REST (como o status HTTP).
*/
export class AppError extends Error {
    // Define o código de status HTTP (ex: 400, 404, 500)

    // 'readonly' garante que o valor não seja alterado após a criação
    public readonly statusCode: number;

    // A mensagem amigável que descreve o erro
    public readonly message: string;
    constructor(status: number, message: string) {
        // Chama o construtor da classe base 'Error'
        super();
        // Atribui o código de status recebido à propriedade da classe
        this.statusCode = status;
        // Atribui a mensagem recebida à propriedade da classe
        this.message = message;
    }
}
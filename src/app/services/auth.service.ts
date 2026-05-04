import { Injectable } from '@angular/core';

// Tipo que define os perfis de acesso disponíveis no sistema
export type Perfil = 'admin' | 'user' | 'tecnico';

// Interface que representa a estrutura de um usuário no sistema
interface Usuario {
  usuario: string;
  senha: string;
  perfil: Perfil;
  nome: string;
  email?: string;
  telefone?: string;
  departamento?: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  // Array que simula o banco de dados de usuários (sem persistência em banco externo)
  private readonly usuarios: Usuario[] = [
    { usuario: 'admin',  senha: '1234', perfil: 'admin',  nome: 'Administrador' },
    { usuario: 'user',   senha: '1234', perfil: 'user',   nome: 'Usuário Padrão' },
    { usuario: 'tecnico',senha: '1234', perfil: 'tecnico',nome: 'Técnico Padrão' }
  ];

  private perfilAtual: Perfil | null = null;
  // Estado da sessão atual (null = não autenticado)
  private nomeAtual: string | null = null;

  /**
   * Autentica verificando as credenciais no array de usuários.
   * Retorna o perfil em caso de sucesso ou null se inválido.
   */
  login(usuario: string, senha: string): Perfil | null {
    const encontrado = this.usuarios.find(
      u => u.usuario === usuario && u.senha === senha
    );
    if (encontrado) {
      this.perfilAtual = encontrado.perfil;
      this.nomeAtual   = encontrado.nome;
      return encontrado.perfil;
    }
    return null;
  }

  logout(): void {
    // Encerra a sessão limpando os dados do usuário autenticado
    this.perfilAtual = null;
    this.nomeAtual   = null;
  }

  isLoggedIn(): boolean {
    // Verifica se há sessão ativa
    return this.perfilAtual !== null;
  }

  getProfile(): Perfil | null {
    return this.perfilAtual;
  }

  getNome(): string | null {
    return this.nomeAtual;
  }

  cadastrarUsuario(dados: { nome: string; email: string; telefone: string; departamento: string; usuario: string; senha: string }): boolean {
    // Verifica se já existe usuário com o mesmo login
    const existe = this.usuarios.some(u => u.usuario === dados.usuario);
    if (existe) {
      return false;
    }
    this.usuarios.push({
      usuario: dados.usuario,
      senha: dados.senha,
      perfil: 'user',
      nome: dados.nome,
      email: dados.email,
      telefone: dados.telefone,
      departamento: dados.departamento
    });
    return true;
  }
}

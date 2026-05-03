import { Injectable } from '@angular/core';

export type Perfil = 'admin' | 'user' | 'tecnico';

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
  private readonly usuarios: Usuario[] = [
    { usuario: 'admin',  senha: '1234', perfil: 'admin',  nome: 'Administrador' },
    { usuario: 'user',   senha: '1234', perfil: 'user',   nome: 'Usuário Padrão' },
    { usuario: 'tecnico',senha: '1234', perfil: 'tecnico',nome: 'Técnico Padrão' }
  ];

  private perfilAtual: Perfil | null = null;
  private nomeAtual: string | null = null;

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
    this.perfilAtual = null;
    this.nomeAtual   = null;
  }

  isLoggedIn(): boolean {
    return this.perfilAtual !== null;
  }

  getProfile(): Perfil | null {
    return this.perfilAtual;
  }

  getNome(): string | null {
    return this.nomeAtual;
  }

  cadastrarUsuario(dados: { nome: string; email: string; telefone: string; departamento: string; usuario: string; senha: string }): boolean {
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

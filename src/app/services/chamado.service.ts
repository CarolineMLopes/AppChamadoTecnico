import { Injectable } from '@angular/core';
import { Chamado } from '../models/chamado.model';
import { Tecnico } from '../models/tecnico.model';

@Injectable({
  providedIn: 'root'
})
export class ChamadoService {
  private chamados: Chamado[] = [
    {
      id: '1',
      solicitante: 'João Silva',
      setor: 'Financeiro',
      titulo: 'Computador não liga',
      descricao: 'O computador do setor financeiro não está ligando após queda de energia.',
      prioridade: 'alta',
      status: 'aberto',
      dataAbertura: new Date(),
      tecnicoResponsavel: 'Carlos Souza'
    },
    {
      id: '2',
      solicitante: 'Maria Oliveira',
      setor: 'RH',
      titulo: 'Impressora com atolamento',
      descricao: 'Impressora apresenta atolamento de papel constante, impossibilitando impressões.',
      prioridade: 'media',
      status: 'em_andamento',
      dataAbertura: new Date(Date.now() - 86400000),
      tecnicoResponsavel: 'Ana Lima',
      observacao: 'Verificado o rolete de alimentação, aguardando peça de reposição.'
    }
  ];

  private tecnicos: Tecnico[] = [
    { id: '1', nome: 'Carlos Souza', especialidade: 'Hardware', contato: '(11) 99999-1111', situacao: 'ativo' },
    { id: '2', nome: 'Ana Lima', especialidade: 'Software', contato: '(11) 99999-2222', situacao: 'ativo' }
  ];

  // ---- Chamados ----

  getChamados(): Chamado[] {
    return this.chamados;
  }

  getChamadoById(id: string): Chamado | undefined {
    return this.chamados.find(c => c.id === id);
  }

  adicionarChamado(chamado: Omit<Chamado, 'id' | 'dataAbertura'>): void {
    const novo: Chamado = {
      ...chamado,
      id: Date.now().toString(),
      dataAbertura: new Date()
    };
    this.chamados.unshift(novo);
  }

  atualizarChamado(chamado: Chamado): void {
    const idx = this.chamados.findIndex(c => c.id === chamado.id);
    if (idx !== -1) {
      this.chamados[idx] = { ...chamado };
    }
  }

  atualizarStatus(id: string, status: 'aberto' | 'em_andamento' | 'concluido' | 'cancelado', observacao: string): void {
    const chamado = this.chamados.find(c => c.id === id);
    if (chamado) {
      chamado.status = status;
      chamado.observacao = observacao;
    }
  }

  excluirChamado(id: string): void {
    this.chamados = this.chamados.filter(c => c.id !== id);
  }

  // ---- Técnicos ----

  getTecnicos(): Tecnico[] {
    return this.tecnicos;
  }

  getTecnicoById(id: string): Tecnico | undefined {
    return this.tecnicos.find(t => t.id === id);
  }

  adicionarTecnico(tecnico: Omit<Tecnico, 'id'>): void {
    const novo: Tecnico = {
      ...tecnico,
      id: Date.now().toString()
    };
    this.tecnicos.push(novo);
  }

  excluirTecnico(id: string): void {
    this.tecnicos = this.tecnicos.filter(t => t.id !== id);
  }

  // ---- Resumo ----

  getResumo() {
    const total = this.chamados.length;
    const abertos = this.chamados.filter(c => c.status === 'aberto').length;
    const emAndamento = this.chamados.filter(c => c.status === 'em_andamento').length;
    const concluidos = this.chamados.filter(c => c.status === 'concluido').length;
    const cancelados = this.chamados.filter(c => c.status === 'cancelado').length;
    const alta = this.chamados.filter(c => c.prioridade === 'alta').length;
    const urgente = this.chamados.filter(c => c.prioridade === 'urgente').length;
    const media = this.chamados.filter(c => c.prioridade === 'media').length;
    const baixa = this.chamados.filter(c => c.prioridade === 'baixa').length;
    return { total, abertos, emAndamento, concluidos, cancelados, alta, urgente, media, baixa };
  }
}

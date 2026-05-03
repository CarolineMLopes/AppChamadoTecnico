import { Injectable } from '@angular/core';
import { Chamado } from '../models/chamado.model';
import { Tecnico } from '../models/tecnico.model';

@Injectable({
  providedIn: 'root'
})
export class ChamadoService {
  private chamados: Chamado[] = [
    {
      id: 'teste-tecnico-1',
      solicitante: 'Usuário de Teste',
      setor: 'Administrativo',
      titulo: 'Erro ao acessar impressora de rede',
      descricao: 'A estação não consegue localizar a impressora compartilhada do setor.',
      prioridade: 'media',
      dataAbertura: new Date(),
      tecnicoResponsavel: 'Técnico Padrão',
      status: 'aberto',
      observacao: 'Chamado criado automaticamente para teste do fluxo técnico.'
    }
  ];

  private tecnicos: Tecnico[] = [];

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

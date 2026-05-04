import { Injectable } from '@angular/core';
import { Chamado } from '../models/chamado.model';
import { Tecnico } from '../models/tecnico.model';

/**
 * Serviço central de dados do aplicativo.
 * Armazena e gerencia chamados e técnicos em arrays (sem banco de dados).
 * Compartilhado entre todas as páginas via injeção de dependência Angular.
 */
@Injectable({
  providedIn: 'root'
})
export class ChamadoService {
  // Array principal de chamados - dados persistem apenas durante a sessão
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

  // Array de técnicos cadastrados
  private tecnicos: Tecnico[] = [];

  // ---- Operações de Chamados ----

  // Retorna todos os chamados cadastrados
  getChamados(): Chamado[] {
    return this.chamados;
  }

  // Busca chamado pelo identificador único
  getChamadoById(id: string): Chamado | undefined {
    return this.chamados.find(c => c.id === id);
  }

  // Gera ID automático com timestamp e registra a data de abertura
  adicionarChamado(chamado: Omit<Chamado, 'id' | 'dataAbertura'>): void {
    const novo: Chamado = {
      ...chamado,
      id: Date.now().toString(),
      dataAbertura: new Date()
    };
    this.chamados.unshift(novo);
  }

  // Substitui o chamado completo no array pelo índice encontrado
  atualizarChamado(chamado: Chamado): void {
    const idx = this.chamados.findIndex(c => c.id === chamado.id);
    if (idx !== -1) {
      this.chamados[idx] = { ...chamado };
    }
  }

  // Atualiza apenas status e observação do chamado
  atualizarStatus(id: string, status: 'aberto' | 'em_andamento' | 'concluido' | 'cancelado', observacao: string): void {
    const chamado = this.chamados.find(c => c.id === id);
    if (chamado) {
      chamado.status = status;
      chamado.observacao = observacao;
    }
  }

  // Remove o chamado do array filtrando pelo ID
  excluirChamado(id: string): void {
    this.chamados = this.chamados.filter(c => c.id !== id);
  }

  // ---- Operações de Técnicos ----

  // Retorna todos os técnicos cadastrados
  getTecnicos(): Tecnico[] {
    return this.tecnicos;
  }

  // Busca técnico pelo identificador único
  getTecnicoById(id: string): Tecnico | undefined {
    return this.tecnicos.find(t => t.id === id);
  }

  // Gera ID automático com timestamp antes de adicionar ao array
  adicionarTecnico(tecnico: Omit<Tecnico, 'id'>): void {
    const novo: Tecnico = {
      ...tecnico,
      id: Date.now().toString()
    };
    this.tecnicos.push(novo);
  }

  // Remove o técnico do array filtrando pelo ID
  excluirTecnico(id: string): void {
    this.tecnicos = this.tecnicos.filter(t => t.id !== id);
  }

  // ---- Resumo ----

  /**
   * Calcula e retorna métricas agregadas dos chamados.
   * Utilizado pela página de Resumo do administrador.
   */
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

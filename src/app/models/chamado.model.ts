export interface Chamado {
  id: string;
  solicitante: string;
  setor: string;
  titulo: string;
  descricao: string;
  prioridade: 'baixa' | 'media' | 'alta' | 'urgente';
  dataAbertura: Date;
  tecnicoResponsavel?: string;
  status: 'aberto' | 'em_andamento' | 'concluido' | 'cancelado';
  observacao?: string;
}

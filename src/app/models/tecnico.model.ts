export interface Tecnico {
  id: string;
  nome: string;
  especialidade: string;
  contato: string;
  situacao: 'ativo' | 'inativo';
}

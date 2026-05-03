# Projeto: App de Controle de Chamados Técnicos

Este projeto consiste no desenvolvimento de um aplicativo mobile utilizando **Ionic/Angular** para o gerenciamento de chamados de suporte. [cite_start]O foco principal é a manipulação de dados em memória e a comunicação entre telas via Services[cite: 5, 8].

---

## 1. Objetivo do Projeto
[cite_start]Desenvolver um aplicativo mobile para controle de chamados técnicos que permita o cadastro, listagem, acompanhamento e atualização de chamados e técnicos[cite: 5, 6]. [cite_start]O objetivo pedagógico é praticar conceitos de rotas, formulários (`ngModel`), manipulação de arrays e serviços sem o uso de banco de dados[cite: 8, 17, 18].

## 2. Regras do Projeto
* [cite_start]**Tecnologia:** Uso obrigatório de Ionic/Angular[cite: 16].
* [cite_start]**Armazenamento:** Proibido o uso de banco de dados; os dados devem ser armazenados em **arrays** temporários[cite: 17, 18, 141].
* [cite_start]**Compartilhamento:** Os dados devem ser compartilhados entre páginas exclusivamente por meio de um **Service Angular**[cite: 19, 88].
* [cite_start]**Interface:** Layout organizado e adaptado para dispositivos mobile[cite: 22].
* [cite_start]**Navegação:** O sistema deve possuir navegação estruturada entre todas as telas[cite: 20].

## 3. Telas Obrigatórias
* [cite_start]**Tela de Login:** Acesso ao sistema mediante preenchimento de usuário e senha[cite: 25, 26].
* [cite_start]**Menu Principal:** Botões para navegar entre todas as funcionalidades do App[cite: 28, 29].
* [cite_start]**Cadastro de Chamado:** Formulário para registrar novos problemas técnicos[cite: 30, 31].
* [cite_start]**Lista de Chamados:** Exibição dos chamados armazenados no array[cite: 32, 33].
* [cite_start]**Detalhes do Chamado:** Visualização completa das informações de um chamado específico[cite: 34, 35].
* [cite_start]**Atualização de Status:** Alteração do estado do chamado (ex: de "Aberto" para "Concluído")[cite: 36, 37].
* [cite_start]**Cadastro de Técnico:** Registro dos profissionais que realizarão os atendimentos[cite: 38, 39].
* [cite_start]**Lista de Técnicos:** Listagem e exclusão dos técnicos cadastrados[cite: 40, 41].
* [cite_start]**Resumo dos Chamados:** Tela com estatísticas e totais por status e prioridade[cite: 42, 43].
* [cite_start]**Sobre:** Informações sobre o desenvolvedor e o projeto[cite: 44, 45].

## 4. Campos Sugeridos

### [cite_start]Para Chamados [cite: 47, 48, 49, 50, 51, 52, 54, 55, 56, 57, 58]
* ID, Solicitante, Setor, Título, Descrição, Prioridade, Data de Abertura, Técnico Responsável, Status e Observação.

### [cite_start]Para Técnicos [cite: 59, 60, 61, 62, 63, 64]
* ID, Nome, Especialidade (Hardware, Software, etc.), Contato e Situação (Ativo/Inativo).

## 5. Exemplo da Estrutura de Dados
[cite_start]Os dados serão tratados como objetos dentro de arrays no Service[cite: 66, 67, 79, 80]:

```typescript
// Exemplo de Chamado
{
  id: 1,
  solicitante: 'João Silva',
  setor: 'Financeiro',
  titulo: 'Computador não liga',
  prioridade: 'Alta',
  status: 'Aberto'
}

// Exemplo de Técnico
{
  id: 1,
  nome: 'Carlos Técnico',
  especialidade: 'Hardware',
  situacao: 'Ativo'
}

## 6. Service Obrigatório
O Service é o "coração" do app, centralizando as funções de lógica e armazenamento.

// Estrutura base sugerida no projeto
chamados: any[] = [];
tecnicos: any[] = [];

adicionarChamado(chamado: any) {
  this.chamados.push(chamado); [cite: 91, 92]
}

listarChamados() {
  return this.chamados; [cite: 94, 96]
}

excluirChamado(id: number) {
  this.chamados = this.chamados.filter(c => c.id !== id); [cite: 97, 98]
}

atualizarStatus(id: number, status: string, observacao: string) {
  const chamado = this.chamados.find(c => c.id === id); [cite: 100, 101]
  if (chamado) {
    chamado.status = status; [cite: 103]
    chamado.observacao = observacao; [cite: 104, 105]
  }
}

## 7. Fluxo do Aplicativo

Menu Usuário
Login -> Menu Usuário
        --> Cadastrar Chamado (Abertura de nova solicitação)   
        --> Acompanhar Meus Chamados (Visualizar status e interações do técnico) 
        --> Sobre (Informações sobre o desenvolvedor e o projeto)     
        --> Sair (Encerrar sessão) 

Menu Técnico
Login -> Menu Técnico
        --> Lista de Chamados (Visualizar chamados abertos/pendentes)   
          --> Visualizar Detalhes (Dados completos do problema)   
          --> Aceitar Atendimento (Mudar status para "Em atendimento")   
          --> Atualizar Status / Concluir (Finalizar com observações)   
        --> Cadastrar Técnico (Permissão para registrar parceiros de equipe)
        --> Sobre (Informações sobre o desenvolvedor e o projeto)     
        --> Sair 

Menu Administrador
Login -> Menu Administrador
        --> Visualizar Todos os Chamados (Filtros por status/prioridade)   
        --> Resumo dos Chamados (Dashboard com indicadores e totais)   
        --> Lista de Técnicos (Visualizar e excluir registros)   
        --> Cadastrar Técnico (Inserir novos técnicos no sistema) 
        --> Sobre (Informações sobre o desenvolvedor e o projeto)    
        --> Sair 


## 8. Validações ObrigatóriasLogin: 
Login: Usuário e senha são obrigatórios.  
Cadastro de Chamado: Solicitante, Título, Descrição, Prioridade e Técnico são obrigatórios.  

## 9. Observações Importantes
Volatilidade: Como não há banco de dados, ao fechar ou atualizar o app (F5), todos os dados serão perdidos.
Objetivo: O foco é a prática técnica de lógica com arrays e a navegação entre componentes Angular.


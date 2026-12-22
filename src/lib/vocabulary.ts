import type { Profile } from './types';

const words = (s: string) => new Set(s.split(/\s+/));

export const STOP_WORDS = words(
  'a o e é de da do das dos em no na nos nas um uma uns umas para pra por com sem que se não nao mais mas ou como qual quais quando onde porque porquê sobre ser ter tem são está estou esta este essa esse isso isto aqui ali já ja muito muita bem só so me mim meu minha meus minhas seu sua seus suas você voce vocês eu ele ela eles elas nós nos lhe lhes ao aos à às pelo pela pelos pelas até ate também tambem cada todo toda todos todas fazer faz pode posso poderia quero queria preciso gostaria seria fosse foi era vai vou vamos ainda depois antes entre então entao assim agora outro outra outros outras mesmo mesma tudo nada algum alguma alguns algumas coisa coisas dia dias ano anos vez vezes forma parte tipo favor obrigado obrigada olá ola oi sim bom boa melhor menos maior menor novo nova pois desse dessa deste desta nesse nessa neste nesta disso nisso dele dela qualquer the and for you with this that are have can your what from claude texto ajuda ajudar exemplo seguinte abaixo acima feito ficar fica deixa deixar usar uso',
);

export const PROFILES: (Profile & { keywords: Set<string> })[] = [
  {
    name: 'Modo Estudo',
    description: 'Seu ano foi de livros, leis e prazos. O Claude virou parceiro de estudo.',
    keywords: words('direito lei leis jurídico juridico tcc artigo prova norma banca constituição constituicao processo trabalho trabalhista doutrina jurisprudência jurisprudencia monografia faculdade aula resumo questão questao código codigo civil penal'),
  },
  {
    name: 'Modo Negócios',
    description: 'Vendas, marca e clientes: você usou o Claude para fazer o negócio andar.',
    keywords: words('venda vendas marca cliente clientes instagram logo produto produtos preço preco post legenda lucro custo estoque pedido pedidos delivery cardápio cardapio'),
  },
  {
    name: 'Modo Criação',
    description: 'Apps, planilhas e sites: você transformou ideia em coisa funcionando.',
    keywords: words('app site html código codigo planilha sistema página pagina projeto jogo design layout tela botão botao dados'),
  },
  {
    name: 'Modo Movimento',
    description: 'Treinos e corridas marcaram o seu ano de conversas.',
    keywords: words('corrida correr treino tênis tenis academia pace km maratona exercício exercicio'),
  },
];

export const DEFAULT_PROFILE: Profile = {
  name: 'Modo Curiosidade',
  description: 'Um pouco de tudo: você perguntou sobre o mundo inteiro.',
};

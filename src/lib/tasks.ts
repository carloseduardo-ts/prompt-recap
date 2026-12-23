import { fold } from './text';
import type { TaskId } from './types';

const TITLE_WEIGHT = 5;
/** Só o começo da mensagem conta: é onde fica o pedido, e o resto costuma ser material colado. */
const REQUEST_LENGTH = 600;

const words = (...lists: string[]) => new Set(lists.flatMap((s) => fold(s).split(/\s+/)));

// Em cada grupo, a ordem é português, inglês e espanhol.
const KEYWORDS: Record<TaskId, Set<string>> = {
  code: words(
    'código programar programação app aplicativo site sistema api bug função banco servidor deploy commit componente botão página tela html css javascript typescript python java react node docker git github sql backend frontend',
    'code coding website bug function server component database script endpoint debug refactor',
    'código programar aplicación sitio servidor función botón página pantalla',
  ),
  writing: words(
    'texto escreva escrever reescreva redação email mensagem revise revisar revisão corrigir legenda carta parágrafo post roteiro',
    'write writing rewrite essay email letter paragraph caption proofread edit blog',
    'escribe escribir reescribe redacción correo mensaje carta párrafo publicación guion',
  ),
  study: words(
    'estudar estudo prova resumo tcc aula faculdade artigo exercício questão questões matéria direito lei monografia professor concurso',
    'study exam summary thesis class homework lecture college law quiz research',
    'estudiar examen resumen tesis clase tarea universidad derecho ley investigación',
  ),
  design: words(
    'logo logotipo imagem imagens design cores paleta layout banner ilustração capa arte figma ícone foto',
    'logo image images design colors palette layout banner illustration cover icon photo',
    'logotipo imagen imágenes diseño colores paleta ilustración portada icono foto',
  ),
  data: words(
    'planilha planilhas excel tabela fórmula dados gráfico csv relatório dashboard',
    'spreadsheet excel table formula data chart csv report dashboard',
    'hoja tabla fórmula datos gráfico informe',
  ),
  business: words(
    'venda vendas cliente clientes marca marketing produto preço lucro negócio empresa loja estoque anúncio campanha contrato',
    'sales customer customers client brand marketing product price pricing profit business company store campaign contract',
    'venta ventas cliente marca producto precio negocio empresa tienda anuncio campaña contrato',
  ),
  translation: words(
    'traduzir traduza tradução traduz inglês espanhol idioma',
    'translate translation spanish portuguese french',
    'traducir traduce traducción inglés portugués',
  ),
  career: words(
    'currículo vaga entrevista emprego linkedin carreira portfólio estágio',
    'resume cv job interview career linkedin portfolio internship',
    'currículum vacante entrevista empleo carrera pasantía',
  ),
  health: words(
    'treino corrida correr academia dieta saúde sono exercícios maratona médico sintomas remédio ansiedade',
    'workout running gym diet health sleep marathon doctor symptoms medicine anxiety',
    'entrenamiento correr gimnasio dieta salud sueño maratón médico síntomas ansiedad',
  ),
  money: words(
    'dinheiro investimento investir imposto orçamento dívida salário financiamento juros cartão',
    'money investment invest tax taxes budget debt salary loan mortgage',
    'dinero inversión invertir impuesto presupuesto deuda salario préstamo',
  ),
  everyday: words(
    'receita viagem hotel casa comida cozinhar presente festa filme passeio jardim',
    'recipe travel trip hotel home food cook gift party movie garden',
    'receta viaje hotel casa comida cocinar regalo fiesta película jardín',
  ),
  ideas: words(
    'ideia ideias plano planejar planejamento brainstorm sugestão sugestões nomes estratégia',
    'idea ideas plan planning brainstorm suggestions names strategy',
    'idea ideas planificar planificación sugerencias nombres estrategia',
  ),
};
const TASKS = Object.entries(KEYWORDS) as [TaskId, Set<string>][];

const wordsOf = (s: string) => new Set(fold(s).match(/[a-z]+/g));

/** Assunto principal de uma conversa, ou null quando nenhuma palavra conhecida aparece. */
export function classifyTask(title: string, requests: string[]): TaskId | null {
  const texts = [
    { found: wordsOf(title), weight: TITLE_WEIGHT },
    ...requests.map((r) => ({ found: wordsOf(r.slice(0, REQUEST_LENGTH)), weight: 1 })),
  ];
  let best: TaskId | null = null;
  let bestScore = 0;
  for (const [id, keywords] of TASKS) {
    let score = 0;
    for (const { found, weight } of texts) for (const w of found) if (keywords.has(w)) score += weight;
    if (score > bestScore) {
      best = id;
      bestScore = score;
    }
  }
  return best;
}

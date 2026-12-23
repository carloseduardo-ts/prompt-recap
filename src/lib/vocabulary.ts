import type { ProfileId } from './types';

const words = (...lists: string[]) => new Set(lists.flatMap((s) => s.split(/\s+/)));

// As conversas podem estar em qualquer idioma, diferente do da tela: as listas valem todas juntas.
// Em cada grupo, a ordem é português, inglês e espanhol.

export const STOP_WORDS = words(
  'a o e é de da do das dos em no na nos nas um uma uns umas para pra por com sem que se não nao mais mas ou como qual quais quando onde porque porquê sobre ser ter tem são está estou esta este essa esse isso isto aqui ali já ja muito muita bem só so me mim meu minha meus minhas seu sua seus suas você voce vocês eu ele ela eles elas nós nos lhe lhes ao aos à às pelo pela pelos pelas até ate também tambem cada todo toda todos todas fazer faz pode posso poderia quero queria preciso gostaria seria fosse foi era vai vou vamos ainda depois antes entre então entao assim agora outro outra outros outras mesmo mesma tudo nada algum alguma alguns algumas coisa coisas dia dias ano anos vez vezes forma parte tipo favor obrigado obrigada olá ola oi sim bom boa melhor menos maior menor novo nova pois desse dessa deste desta nesse nessa neste nesta disso nisso dele dela qualquer the and for you with this that are have can your what from claude texto ajuda ajudar exemplo seguinte abaixo acima feito ficar fica deixa deixar usar uso',
  'that this these those with from have has had having been being were will would could should shall might must does doing done make makes made want wants need needs like just also more most some such than then them they their theirs there here when where which while what whom whose your yours yourself mine myself ours into onto over under about above below after before again against between both each every either neither other others another only same very really much many please help helps using used uses give gives show tell know think look good great better best well okay sure yeah thanks thank hello first last next still even ever never always maybe because since until though although however without within through during isn aren wasn weren doesn didn don won wouldn couldn shouldn haven hasn hadn thing things something anything nothing everything example text following time times year years today write',
  'los las del una unos unas con sin que por para como cual cuales cuando donde porque sobre ser tener tiene tienen son estoy está están esta este esto estos estas ese esa eso esos esas aquí allí ahí muy mucho mucha muchos muchas más menos bien solo sólo también tampoco cada todo toda todos todas hacer hace hago haz puede puedes puedo podría podrías quiero quieres quería necesito gustaría sería fuera fue era eran vamos aún todavía después antes entre entonces así ahora otro otra otros otras mismo misma nada algo algún alguna algunos algunas cosa cosas días año años vez veces forma parte tipo favor gracias hola bueno buena mejor mayor menor nuevo nueva pues desde hasta hacia ellos ellas nosotros usted ustedes sus mis tus nuestro nuestra texto ayuda ayudar ayúdame ejemplo siguiente abajo arriba hecho quedar deja dejar usar hay pero sino dame dime',
  // pedidos comuns, que não são assunto
  'faça faca crie criar corrija corrigir mostre mostrar gere gerar adicione adicionar coloque colocar mude mudar altere alterar remova remover escreva escrever explique explicar analise melhore continue nome',
  'create fix change update remove show generate explain review check continue name',
  'crea crear corrige corregir muestra mostrar genera generar agrega agregar añade cambia cambiar quita escribe explica revisa nombre',
  // código colado nas mensagens
  'null undefined true false const return import export function class string number boolean async await void type interface public private static self none https http href span classname',
);

/** Nomes e descrições ficam em src/i18n. */
export const PROFILES: { id: Exclude<ProfileId, 'curiosity'>; keywords: Set<string> }[] = [
  {
    id: 'study',
    keywords: words(
      'direito lei leis jurídico juridico tcc artigo prova norma banca constituição constituicao processo trabalho trabalhista doutrina jurisprudência jurisprudencia monografia faculdade aula resumo questão questao código codigo civil penal',
      'legal exam exams study studying thesis essay class classes court lawsuit homework research school college university chapter quiz',
      'derecho leyes tesis examen exámenes estudiar estudio clase clases universidad proceso laboral jurídica ensayo investigación capítulo escuela tarea',
    ),
  },
  {
    id: 'business',
    keywords: words(
      'venda vendas marca cliente clientes instagram logo produto produtos preço preco post legenda lucro custo estoque pedido pedidos delivery cardápio cardapio',
      'sales sale selling brand branding customer customers client clients product products price prices pricing caption profit cost costs stock orders business marketing invoice',
      'ventas cliente productos precio precios publicación ganancia costo costos coste costes inventario negocio pedidos factura tienda empresa',
    ),
  },
  {
    id: 'creation',
    keywords: words(
      'app site html código codigo planilha sistema página pagina projeto jogo design layout tela botão botao dados',
      'website code coding spreadsheet system page project game screen button data database component function script',
      'código hoja sitio página proyecto juego diseño pantalla botón datos aplicación programa función',
    ),
  },
  {
    id: 'movement',
    keywords: words(
      'corrida correr treino tênis tenis academia pace km maratona exercício exercicio',
      'running runner workout workouts training fitness exercise exercises marathon sneakers cardio',
      'correr carrera carreras entrenamiento entrenar entreno gimnasio ritmo maratón ejercicio ejercicios zapatillas',
    ),
  },
];

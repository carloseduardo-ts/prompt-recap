/** Minúsculas, sem acentos e com apóstrofo simples, para comparar "Não" com "nao" e "don’t" com "don't". */
export const fold = (s: string) =>
  s.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replaceAll('’', "'");

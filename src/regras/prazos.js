import { diasAte, somarDias } from '../utils/datas.js';

export function pesoDaPrioridade(prioridade) {
  switch (prioridade) {
    case 'alta': return 3;
    case 'media': return 2;
    case 'baixa': return 1;
    default: return 0;
  }
}

export function situacaoDoPrazo(prazo, hoje) {
  if (prazo === null) return 'sem-prazo';
  const dias = diasAte(prazo, hoje);
  if (dias < 0) return 'atrasada';
  else if (dias === 0) return 'vence-hoje';
  return 'em-dia';
}

export function proximoPrazo(prazo, frequencia, hoje) {
  const intervalo = frequencia === 'diaria' ? 1 : 7;
  let proximo = somarDias(prazo, intervalo);
  while (diasAte(proximo, hoje) <= 0) {
    proximo = somarDias(proximo, intervalo);
  }
  return proximo;
}

export function textoDoPrazo(prazo, hoje) {
  if (prazo === null) return 'Sem prazo';
  const dias = diasAte(prazo, hoje);
  if (dias < 0) {
    const atraso = Math.abs(dias);
    return `Atrasada há ${atraso} ${atraso === 1 ? 'dia' : 'dias'}`;
  } else if (dias === 0) {
    return 'Vence hoje';
  } else if (dias === 1) {
    return 'Vence amanhã';
  }
  return `Vence em ${dias} dias`;
}

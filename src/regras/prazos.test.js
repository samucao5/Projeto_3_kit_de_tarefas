import { pesoDaPrioridade, situacaoDoPrazo, proximoPrazo, textoDoPrazo } from './prazos.js';
import { diasAte } from '../utils/datas.js';

const HOJE = new Date(2026, 10, 10);

test.each([['alta', 3], ['media', 2], ['baixa', 1], ['urgente', 0]])('pesoDaPrioridade %s', (p, esperado) => {
  expect(pesoDaPrioridade(p)).toBe(esperado);
});

test.each([
  [null, 'sem-prazo'], ['2026-11-07', 'atrasada'], ['2026-11-09', 'atrasada'],
  ['2026-11-10', 'vence-hoje'], ['2026-11-11', 'em-dia'], ['2026-11-15', 'em-dia'],
])('situacaoDoPrazo %s', (prazo, esperado) => expect(situacaoDoPrazo(prazo, HOJE)).toBe(esperado));

test('a hora de hoje não altera a situação do prazo', () => {
  expect(situacaoDoPrazo('2026-11-10', new Date(2026, 10, 10, 23, 59))).toBe('vence-hoje');
});

test.each([
  ['2026-11-10', 'semanal', '2026-11-17'], ['2026-11-10', 'diaria', '2026-11-11'],
  ['2026-11-12', 'semanal', '2026-11-19'], ['2026-10-27', 'semanal', '2026-11-17'],
  ['2026-11-28', 'semanal', '2026-12-05'],
])('proximoPrazo %s %s', (prazo, freq, esperado) => expect(proximoPrazo(prazo, freq, HOJE)).toBe(esperado));

test.each([
  [null, 'Sem prazo'], ['2026-11-07', 'Atrasada há 3 dias'], ['2026-11-09', 'Atrasada há 1 dia'],
  ['2026-11-10', 'Vence hoje'], ['2026-11-11', 'Vence amanhã'], ['2026-11-15', 'Vence em 5 dias'],
])('textoDoPrazo %s', (prazo, esperado) => expect(textoDoPrazo(prazo, HOJE)).toBe(esperado));

import ListaDeTarefas, { criarTarefa } from '../modelos/ListaDeTarefas.js';
import { CHAVE, esperar, salvarTarefas, carregarTarefas } from './armazenamento.js';

class ArmazenamentoFalso {
  constructor() { this.dados = {}; }
  getItem(chave) { return Object.prototype.hasOwnProperty.call(this.dados, chave) ? this.dados[chave] : null; }
  setItem(chave, valor) { this.dados[chave] = String(valor); }
}

test('esperar devolve uma Promise', async () => {
  const promessa = esperar(1);
  expect(typeof promessa.then).toBe('function');
  await promessa;
});
test('salvar grava JSON na chave combinada', async () => {
  const lista = new ListaDeTarefas();
  lista.adicionar(criarTarefa({ titulo: 'Pagar conta' }));
  const armazenamento = new ArmazenamentoFalso();
  await salvarTarefas(lista, armazenamento);
  expect(JSON.parse(armazenamento.getItem(CHAVE))[0].titulo).toBe('Pagar conta');
});
test('primeira visita carrega lista vazia', async () => {
  const lista = await carregarTarefas(new ArmazenamentoFalso());
  expect(lista.tarefas).toEqual([]);
});
test('carrega tarefas e mantém a frequência recorrente', async () => {
  const armazenamento = new ArmazenamentoFalso();
  const lista = new ListaDeTarefas();
  lista.adicionar(criarTarefa({ titulo: 'Regar plantas', prazo: '2026-11-10', frequencia: 'semanal' }));
  await salvarTarefas(lista, armazenamento);
  const carregada = await carregarTarefas(armazenamento);
  expect(carregada.tarefas[0].frequencia).toBe('semanal');
});
test('texto quebrado vira lista vazia', async () => {
  const armazenamento = new ArmazenamentoFalso();
  armazenamento.setItem(CHAVE, '{quebrado');
  expect((await carregarTarefas(armazenamento)).tarefas).toEqual([]);
});

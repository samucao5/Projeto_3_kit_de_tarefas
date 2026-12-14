import ListaDeTarefas, { criarTarefa } from './ListaDeTarefas.js';
import Tarefa from './Tarefa.js';
import TarefaRecorrente from './TarefaRecorrente.js';

const HOJE = new Date(2026, 10, 10);

test('começa vazia e com próximo id 1', () => {
  const l = new ListaDeTarefas();
  expect(l.tarefas).toEqual([]);
  expect(l.proximoId).toBe(1);
});
test('adicionar atribui ids e devolve a tarefa', () => {
  const l = new ListaDeTarefas();
  const a = l.adicionar(new Tarefa({ titulo: 'Ler livro' }));
  const b = l.adicionar(new Tarefa({ titulo: 'Fazer compras' }));
  expect([a.id, b.id]).toEqual([1, 2]);
  expect(l.buscar(2)).toBe(b);
});
test('criarTarefa escolhe classe pela frequência', () => {
  expect(criarTarefa({ titulo: 'Tarefa comum' })).toBeInstanceOf(Tarefa);
  expect(criarTarefa({ titulo: 'Tarefa semanal', prazo: '2026-11-10', frequencia: 'semanal' })).toBeInstanceOf(TarefaRecorrente);
});
test('concluir uma recorrente adiciona a próxima', () => {
  const l = new ListaDeTarefas();
  l.adicionar(criarTarefa({ titulo: 'Regar plantas', prazo: '2026-11-10', frequencia: 'semanal' }));
  l.concluir(1, HOJE);
  expect(l.tarefas).toHaveLength(2);
  expect(l.buscar(1).concluida).toBe(true);
  expect(l.buscar(2).prazo).toBe('2026-11-17');
});
test('concluir tarefa comum não adiciona outra', () => {
  const l = new ListaDeTarefas();
  l.adicionar(criarTarefa({ titulo: 'Ler livro' }));
  l.concluir(1, HOJE);
  expect(l.tarefas).toHaveLength(1);
  expect(l.buscar(1).concluida).toBe(true);
});
test('remover tira a tarefa pelo id', () => {
  const l = new ListaDeTarefas();
  l.adicionar(criarTarefa({ titulo: 'Ler livro' }));
  l.remover(1);
  expect(l.tarefas).toEqual([]);
});
test('resumo conta pendentes, atrasadas e concluídas', () => {
  const l = new ListaDeTarefas();
  l.adicionar(criarTarefa({ titulo: 'Atrasada', prazo: '2026-11-09' }));
  l.adicionar(criarTarefa({ titulo: 'Em dia', prazo: '2026-11-15' }));
  l.adicionar(criarTarefa({ titulo: 'Concluída', concluida: true, prazo: '2026-11-01' }));
  expect(l.resumo(HOJE)).toEqual({ pendentes: 2, atrasadas: 1, concluidas: 1 });
});
test('resumo de lista vazia', () => expect(new ListaDeTarefas().resumo(HOJE)).toEqual({ pendentes: 0, atrasadas: 0, concluidas: 0 }));
test('não permite título pendente repetido sem diferenciar maiúsculas', () => {
  const l = new ListaDeTarefas();
  l.adicionar(criarTarefa({ titulo: 'Pagar conta' }));
  expect(() => l.adicionar(criarTarefa({ titulo: 'PAGAR CONTA' }))).toThrow('Já existe uma tarefa pendente com esse título.');
});
test('permite repetir título quando a anterior foi concluída', () => {
  const l = new ListaDeTarefas();
  l.adicionar(criarTarefa({ titulo: 'Pagar conta' }));
  l.concluir(1, HOJE);
  expect(l.adicionar(criarTarefa({ titulo: 'Pagar conta' })).id).toBe(2);
});
test('importar pula dados inválidos e títulos repetidos', () => {
  const l = new ListaDeTarefas();
  const quantidade = l.importar([
    { titulo: 'Pagar conta' }, { titulo: '' }, { titulo: 'pagar conta' },
    { titulo: 'Regar plantas', prazo: '2026-11-10', frequencia: 'semanal' },
  ]);
  expect(quantidade).toBe(2);
  expect(l.tarefas).toHaveLength(2);
});

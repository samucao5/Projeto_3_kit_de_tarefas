import TarefaRecorrente from './TarefaRecorrente.js';
import Tarefa from './Tarefa.js';

const HOJE = new Date(2026, 10, 10);

test('é uma Tarefa e guarda frequência semanal por padrão', () => {
  const t = new TarefaRecorrente({ titulo: 'Regar plantas', prazo: '2026-11-10' });
  expect(t).toBeInstanceOf(Tarefa);
  expect(t.frequencia).toBe('semanal');
});
test('guarda frequência informada', () => expect(new TarefaRecorrente({ titulo: 'Tomar remédio', prazo: '2026-11-10', frequencia: 'diaria' }).frequencia).toBe('diaria'));
test('concluir marca a atual e devolve outra pendente com próximo prazo', () => {
  const t = new TarefaRecorrente({ titulo: 'Regar plantas', prazo: '2026-11-10' });
  const proxima = t.concluir(HOJE);
  expect(t.concluida).toBe(true);
  expect(proxima).toBeInstanceOf(TarefaRecorrente);
  expect(proxima.prazo).toBe('2026-11-17');
  expect(proxima.concluida).toBe(false);
});
test('recorrente sem prazo é inválida', () => expect(() => new TarefaRecorrente({ titulo: 'Regar plantas' })).toThrow('Tarefa que se repete precisa de prazo.'));

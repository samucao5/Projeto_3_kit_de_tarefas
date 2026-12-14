import Tarefa from './Tarefa.js';

const HOJE = new Date(2026, 10, 10);

test('cria tarefa com todos os dados', () => {
  const t = new Tarefa({ titulo: 'Ler livro', prioridade: 'alta', prazo: '2026-11-15', concluida: true });
  expect([t.titulo, t.prioridade, t.prazo, t.concluida]).toEqual(['Ler livro', 'alta', '2026-11-15', true]);
});

test('usa os valores padrão quando recebe só o título', () => {
  const t = new Tarefa({ titulo: 'Ler livro' });
  expect([t.prioridade, t.prazo, t.concluida]).toEqual(['media', null, false]);
});

test('concluir marca a tarefa e devolve null', () => {
  const t = new Tarefa({ titulo: 'Ler livro' });
  expect(t.concluir()).toBeNull();
  expect(t.concluida).toBe(true);
});

test.each([['alta', 'Alta'], ['media', 'Média'], ['baixa', 'Baixa']])('rótulo %s', (p, rotulo) => {
  expect(new Tarefa({ titulo: 'Ler livro', prioridade: p }).rotuloDaPrioridade).toBe(rotulo);
});

test('peso vem da regra de prioridade', () => expect(new Tarefa({ titulo: 'Ler livro', prioridade: 'alta' }).peso).toBe(3));
test('situação e texto do prazo usam as regras', () => {
  const t = new Tarefa({ titulo: 'Ler livro', prazo: '2026-11-09' });
  expect(t.situacao(HOJE)).toBe('atrasada');
  expect(t.prazoEmTexto(HOJE)).toBe('Atrasada há 1 dia');
});
test('tarefa concluída tem situação e texto próprios', () => {
  const t = new Tarefa({ titulo: 'Ler livro', concluida: true });
  expect(t.situacao(HOJE)).toBe('concluida');
  expect(t.prazoEmTexto(HOJE)).toBe('Concluída');
});
test('guarda título sem espaços nas pontas', () => expect(new Tarefa({ titulo: '  Ler livro  ' }).titulo).toBe('Ler livro'));
test('recusa título vazio', () => expect(() => new Tarefa({ titulo: '   ' })).toThrow('Escreva o título da tarefa.'));
test('recusa título com menos de três letras', () => expect(() => new Tarefa({ titulo: 'ab' })).toThrow('O título precisa de pelo menos 3 letras.'));
test('aceita título com três letras', () => expect(new Tarefa({ titulo: 'abc' }).titulo).toBe('abc'));
test('recusa prioridade inválida', () => expect(() => new Tarefa({ titulo: 'Ler livro', prioridade: 'urgente' })).toThrow('Escolha a prioridade: alta, média ou baixa.'));
test('recusa prazo inválido', () => expect(() => new Tarefa({ titulo: 'Ler livro', prazo: '10/11/2026' })).toThrow('Use uma data no formato AAAA-MM-DD.'));

import ErroDeTarefa from './ErroDeTarefa.js';

test('é um Error com nome e campo', () => {
  const erro = new ErroDeTarefa('Teste', 'titulo');
  expect(erro).toBeInstanceOf(Error);
  expect(erro.name).toBe('ErroDeTarefa');
  expect(erro.message).toBe('Teste');
  expect(erro.campo).toBe('titulo');
});
test('campo é null quando não é informado', () => expect(new ErroDeTarefa('Teste').campo).toBeNull());

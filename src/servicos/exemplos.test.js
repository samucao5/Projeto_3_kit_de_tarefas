import { URL_DOS_EXEMPLOS, converterTodo, buscarExemplos } from './exemplos.js';

class RespostaFalsa {
  constructor(status, dados) {
    this.status = status;
    this.ok = status >= 200 && status < 300;
    this.dados = dados;
  }
  async json() { return this.dados; }
}

const dados = { todos: [
  { id: 1, todo: 'Do something nice', completed: false, userId: 1 },
  { id: 2, todo: 'Memorize a poem', completed: true, userId: 2 },
] };

test('usa o endereço da API combinado', () => expect(URL_DOS_EXEMPLOS).toBe('https://dummyjson.com/todos?limit=10'));
test('converterTodo adapta o formato da API', () => {
  expect(converterTodo({ id: 4, todo: 'Watch a documentary', completed: false, userId: 84 })).toEqual({
    titulo: 'Watch a documentary', prioridade: 'media', prazo: null,
  });
});
test('buscarExemplos pede a URL e devolve tarefas pendentes convertidas', async () => {
  const buscar = jest.fn(async (url) => {
    expect(url).toBe(URL_DOS_EXEMPLOS);
    return new RespostaFalsa(200, dados);
  });
  expect(await buscarExemplos(buscar)).toEqual([{ titulo: 'Do something nice', prioridade: 'media', prazo: null }]);
});
test('resposta HTTP com erro lança ErroDeTarefa com status', async () => {
  await expect(buscarExemplos(async () => new RespostaFalsa(500, null))).rejects.toThrow('O servidor de exemplos respondeu 500. Tente mais tarde.');
});
test('falha de conexão vira mensagem em português', async () => {
  await expect(buscarExemplos(async () => { throw new TypeError('Failed to fetch'); })).rejects.toThrow('Sem conexão com a internet. Confira e tente de novo.');
});

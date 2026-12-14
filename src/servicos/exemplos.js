import ErroDeTarefa from '../modelos/ErroDeTarefa.js';

export const URL_DOS_EXEMPLOS = 'https://dummyjson.com/todos?limit=10';

export function converterTodo(todo) {
  return {
    titulo: todo.todo,
    prioridade: 'media',
    prazo: null,
  };
}

export async function buscarExemplos(buscar) {
  let resposta;
  try {
    resposta = await buscar(URL_DOS_EXEMPLOS);
  } catch (erro) {
    throw new ErroDeTarefa('Sem conexão com a internet. Confira e tente de novo.');
  }

  if (!resposta.ok) {
    throw new ErroDeTarefa(`O servidor de exemplos respondeu ${resposta.status}. Tente mais tarde.`);
  }

  const dados = await resposta.json();
  return dados.todos.filter((todo) => !todo.completed).map(converterTodo);
}

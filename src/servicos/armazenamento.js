import ListaDeTarefas from '../modelos/ListaDeTarefas.js';

export const CHAVE = 'lista-de-tarefas';

export function esperar(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function salvarTarefas(lista, armazenamento) {
  await esperar(300);
  armazenamento.setItem(CHAVE, JSON.stringify(lista.tarefas));
}

export async function carregarTarefas(armazenamento) {
  await esperar(300);
  const texto = armazenamento.getItem(CHAVE) ?? '[]';
  let dados;
  try {
    dados = JSON.parse(texto);
  } catch (erro) {
    dados = [];
  }
  const lista = new ListaDeTarefas();
  lista.importar(Array.isArray(dados) ? dados : []);
  return lista;
}

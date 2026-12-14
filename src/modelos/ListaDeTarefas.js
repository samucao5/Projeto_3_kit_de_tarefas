import Tarefa from './Tarefa.js';
import TarefaRecorrente from './TarefaRecorrente.js';
import ErroDeTarefa from './ErroDeTarefa.js';

export function criarTarefa(dados) {
  if (dados.frequencia) return new TarefaRecorrente(dados);
  return new Tarefa(dados);
}

export default class ListaDeTarefas {
  constructor() {
    this.tarefas = [];
    this.proximoId = 1;
  }

  adicionar(tarefa) {
    const titulo = tarefa.titulo.trim().toLowerCase();
    const repetida = this.tarefas
      .filter((item) => !item.concluida)
      .some((item) => item.titulo.trim().toLowerCase() === titulo);
    if (repetida) {
      throw new ErroDeTarefa('Já existe uma tarefa pendente com esse título.', 'titulo');
    }
    tarefa.id = this.proximoId;
    this.proximoId += 1;
    this.tarefas.push(tarefa);
    return tarefa;
  }

  buscar(id) {
    return this.tarefas.find((tarefa) => tarefa.id === id);
  }

  concluir(id, hoje) {
    const tarefa = this.buscar(id);
    if (!tarefa) return null;
    const proxima = tarefa.concluir(hoje);
    if (proxima) this.adicionar(proxima);
    return tarefa;
  }

  remover(id) {
    this.tarefas = this.tarefas.filter((tarefa) => tarefa.id !== id);
  }

  resumo(hoje) {
    const pendentes = this.tarefas.filter((tarefa) => !tarefa.concluida);
    return {
      pendentes: pendentes.length,
      atrasadas: pendentes.filter((tarefa) => tarefa.situacao(hoje) === 'atrasada').length,
      concluidas: this.tarefas.filter((tarefa) => tarefa.concluida).length,
    };
  }

  importar(listaDeDados) {
    let adicionadas = 0;
    for (const dados of listaDeDados) {
      try {
        this.adicionar(criarTarefa(dados));
        adicionadas += 1;
      } catch (erro) {
        if (!(erro instanceof ErroDeTarefa)) throw erro;
      }
    }
    return adicionadas;
  }
}

import Tarefa from './Tarefa.js';
import { proximoPrazo } from '../regras/prazos.js';
import ErroDeTarefa from './ErroDeTarefa.js';

export default class TarefaRecorrente extends Tarefa {
  constructor(dados) {
    super(dados);
    this.frequencia = dados.frequencia ?? 'semanal';
    if (this.prazo === null) {
      throw new ErroDeTarefa('Tarefa que se repete precisa de prazo.', 'prazo');
    }
  }

  concluir(hoje) {
    super.concluir();
    return new TarefaRecorrente({
      titulo: this.titulo,
      prioridade: this.prioridade,
      prazo: proximoPrazo(this.prazo, this.frequencia, hoje),
      frequencia: this.frequencia,
    });
  }
}

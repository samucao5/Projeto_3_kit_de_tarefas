export default class ErroDeTarefa extends Error {
  constructor(mensagem, campo = null) {
    super(mensagem);
    this.name = 'ErroDeTarefa';
    this.campo = campo;
  }
}

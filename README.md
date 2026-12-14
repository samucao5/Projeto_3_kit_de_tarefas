# Lista de tarefas

Aplicação web para organizar tarefas por prioridade e prazo. Permite criar, concluir, remover e repetir tarefas, validar os dados, salvar a lista no navegador e importar exemplos de uma API.

## Capturas de tela

Salve os prints pedidos pelo enunciado na pasta `docs/` com estes nomes:

- `agenda-celular.png` — tela em tamanho de celular, com o DevTools aberto.
- `agenda-computador.png` — tela em tamanho de computador.

![Lista de tarefas no celular](docs/agenda-celular.png)

![Lista de tarefas no computador](docs/agenda-computador.png)

## Como executar

Na pasta do projeto, instale as dependências:

```bash
npm install
```

Inicie o servidor:

```bash
npx serve .
```

Abra o endereço informado pelo servidor e acesse `/web/`.

## Como testar

```bash
npm test
```

Os testes usam datas fixas, armazenamento falso e respostas falsas da API. Não precisam de internet.

## Arquivos de src/

- `utils/datas.js`: funções prontas para calcular e validar datas.
- `regras/prazos.js`: peso da prioridade, situação, próximo prazo e texto do prazo.
- `modelos/Tarefa.js`: classe da tarefa e suas validações.
- `modelos/TarefaRecorrente.js`: tarefa que cria a próxima ocorrência ao ser concluída.
- `modelos/ListaDeTarefas.js`: lista, criação, busca, conclusão, remoção, resumo e importação.
- `modelos/ErroDeTarefa.js`: erro próprio para mensagens de validação.
- `servicos/armazenamento.js`: espera, salvamento e carregamento da lista.
- `servicos/exemplos.js`: busca, tratamento e conversão de tarefas da DummyJSON.

Cada arquivo de código tem um arquivo `.test.js` ao lado.

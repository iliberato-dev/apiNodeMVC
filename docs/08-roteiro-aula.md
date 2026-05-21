# Roteiro de aula - API Node + Express + Sequelize

## Objetivo da aula

Ao final, a turma deve entregar uma API CRUD funcional de produtos.

## Sequencia sugerida (90 a 120 min)

1. Introducao e arquitetura (10 min)
2. Setup do projeto (15 min)
3. Conexao com banco (15 min)
4. Model (15 min)
5. Controller (20 min)
6. Rotas e servidor (15 min)
7. Testes HTTP e correcoes (20 min)

## Arquivos de apoio

1. `docs/00-fluxo-geral-api.md`
2. `docs/01-etapa-setup-projeto.md`
3. `docs/02-etapa-conexao-banco.md`
4. `docs/03-etapa-model-produto.md`
5. `docs/04-etapa-controller-produto.md`
6. `docs/05-etapa-rotas.md`
7. `docs/06-etapa-servidor.md`
8. `docs/07-etapa-testes-http.md`

## Atividade final para alunos

Implementar validacoes:

- Nao permitir descricao vazia.
- Retornar `400` para payload invalido.
- Ajustar rotas para padrao REST com `:codigo`.

## Criterios de avaliacao

- API sobe sem erro.
- CRUD completo funcional.
- Tratamento de erro coerente.
- Codigo organizado por camadas.

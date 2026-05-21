# Etapa 5 - Rotas da API

## Objetivo

Conectar URLs HTTP aos metodos do controller.

## Arquivo

- `src/routes/route.js`

## Passo a passo

1. Criar instancia de `Router` do Express.
2. Importar `ProdutoController`.
3. Mapear cada endpoint para um metodo.
4. Exportar as rotas.

## Mapeamento atual

- `GET /List` -> `List`
- `POST /Create` -> `Create`
- `POST /Update` -> `Update`
- `GET /GetOne` -> `GetOne`
- `POST /Delete` -> `Delete`

## Sugestao didatica (padrao REST)

Depois da versao inicial, evoluir para:

- `GET /produtos`
- `GET /produtos/:codigo`
- `POST /produtos`
- `PUT /produtos/:codigo`
- `DELETE /produtos/:codigo`

## Checkpoint da aula

- Rotas respondendo e chamando o controller correto.

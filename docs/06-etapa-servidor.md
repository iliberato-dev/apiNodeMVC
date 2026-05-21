# Etapa 6 - Servidor Express

## Objetivo

Subir o servidor HTTP e registrar as rotas.

## Arquivo

- `src/server.js`

## Passo a passo

1. Importar Express.
2. Criar instancia da aplicacao (`api`).
3. Habilitar `express.json()`.
4. Aplicar arquivo de rotas com `api.use(routes)`.
5. Subir servidor na porta desejada com `listen`.

## Exemplo de execucao

```bash
npm run dev
```

## Resultado esperado no terminal

- Mensagem de servidor ativo na porta 4200.
- Endpoints exibidos para consulta rapida.

## Checkpoint da aula

- Servidor online.
- API pronta para receber requests.

# Etapa 7 - Testes HTTP passo a passo

## Objetivo

Validar cada endpoint com requests reais.

## Ferramentas

- Postman
- Insomnia
- Thunder Client

Base URL: `http://localhost:4200`

## 1) Criar produto

Metodo: `POST`
URL: `/Create`
Body JSON:

```json
{
  "descricao": "Teclado mecanico"
}
```

Esperado: `201` com objeto criado.

## 2) Listar produtos

Metodo: `GET`
URL: `/List`

Esperado: `200` com array de produtos.

## 3) Buscar produto por codigo

Metodo: `GET`
URL: `/GetOne?codigo=1` (ou ajustar para parametro de rota)

Esperado: `200` se existir, `404` se nao existir.

## 4) Atualizar produto

Metodo: `POST`
URL: `/Update`
Body JSON:

```json
{
  "codigo": 1,
  "descricao": "Teclado mecanico RGB"
}
```

Esperado: `200` com produto atualizado.

## 5) Deletar produto

Metodo: `POST`
URL: `/Delete`
Body JSON:

```json
{
  "codigo": 1
}
```

Esperado: `200` com mensagem de sucesso.

## Checkpoint da aula

- Aluno executou todos os endpoints.
- Aluno interpretou codigos HTTP.
- Aluno identificou diferenca entre erro de rota, erro de validacao e erro de servidor.

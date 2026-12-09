# ADO 2

## Tema
Catálogo de perfumes. Escolhi porque queria um assunto diferente e simples de organizar, com marcas e produtos que a maioria das pessoas conhece.

## Banco de dados
Tem as tabelas `brands` e `perfumes`. Uma marca tem vários perfumes e cada perfume é de uma marca só (1:N). A chave estrangeira `brand_id` fica em `perfumes`. A tabela `users` serve para o login.

## Conexão
A conexão fica em `src/config/db.js` e lê os dados do `.env`, para a senha não ir para o GitHub.

## Listagem com JOIN
O `GET /perfumesa` usa JOIN para mostrar o nome da marca junto com o perfume.
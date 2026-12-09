# Perfume API

## Sobre o projeto
Essa é uma API de perfumes. Escolhi esse tema porque queria um assunto diferente e simples de organizar, com marcas e produtos que a maioria das pessoas conhece.

## Como rodar
Você vai precisar do Node e do MySQL.
1. Rode `npm install`
2. No Workbench, execute o `database/schema.sql` e depois o `database/seed.sql`
3. Copie o `.env.example` para `.env` e coloque seu usuário e senha
4. Rode `node src/server.js`

## Banco de dados
Uma marca pode ter vários perfumes, mas cada perfume é de uma marca só (1:N). Tem também a tabela de usuários, para o login.
### MER
![MER](docs/mer.png)

### DER
![DER](docs/der.png)

## Arquitetura
Usei MVC sem a view:
- `routes`: vê a URL e o método e chama a função certa
- `controllers`: confere os dados e responde
- `models`: é a única parte que mexe no banco
Gostei de separar porque, quando dá erro, fica mais fácil saber onde procurar.

## Endpoints
| Método | Rota | O que faz | Status |
|---|---|---|---|
| GET | `/perfumes` | lista os perfumes com a marca | 200, 500 |
| GET | `/perfumes?brand=1` | filtra por marca | 200, 500 |
| GET | `/perfumes/:id` | mostra um perfume | 200, 404, 500 |
| POST | `/perfumes` | cadastra (só admin) | 201, 400, 401, 403, 500 |
| PUT | `/perfumes/:id` | edita (só admin) | 200, 400, 401, 403, 404, 500 |
| DELETE | `/perfumes/:id` | apaga (só admin) | 200, 401, 403, 404, 500 |
| POST | `/register` | cria uma conta | 201, 400, 409, 500 |
| POST | `/login` | entra e recebe o token | 200, 400, 401, 500 |
| POST | `/logout` | sai | 200, 401, 500 |
| GET | `/brands` | lista as marcas | 200, 500 |
| GET | `/brands/:id` | mostra uma marca | 200, 404, 500 |
| POST | `/brands` | cadastra (só admin) | 201, 400, 401, 403, 409, 500 |
| PUT | `/brands/:id` | edita (só admin) | 200, 400, 401, 403, 404, 409, 500 |
| DELETE | `/brands/:id` | apaga (só admin) | 200, 401, 403, 404, 409, 500 |

Para testar como admin: `admin@email.com` e senha `admin123`. Mande o token no cabeçalho `Authorization: Bearer SEU_TOKEN`.

### Exemplos
- `GET /perfumes/1` devolve `{ "id": 1, "name": "Chanel No. 5", "releaseYear": 1921, "brandId": 1, "brand": "Chanel" }`
- `POST` e `PUT` recebem `{ "name": "Miss Dior", "releaseYear": 1947, "brandId": 2 }` e devolvem o perfume salvo
- `DELETE /perfumes/7` devolve `{ "message": "Perfume deleted" }`
- `GET /brands/1` devolve `{ "id": 1, "name": "Chanel", "country": "França" }`
- `POST` e `PUT` em `/brands` recebem `{ "name": "Avon", "country": "Estados Unidos" }` e devolvem a marca salva
- `DELETE /brands/5` devolve `{ "message": "Brand deleted" }`

## Referências
NODE.JS. HTTP. Disponível em: https://nodejs.org/api/http.html. Acesso em: 8 dez. 2026.
MYSQL2. Documentation. Disponível em: https://sidorares.github.io/node-mysql2/docs. Acesso em: 8 dez. 2026.
MOZILLA. HTTP response status codes. Disponível em: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status. Acesso em: 8 dez. 2026.

## Collection
O arquivo está em `docs/collection/perfume-api.json`. No Postman, clique em **Import** e escolha esse arquivo. Rode o "Login admin" antes das rotas de cadastrar, editar e apagar.

## Declaração de uso de IA
ANTHROPIC. Claude (Claude Sonnet 5.5). Ferramenta de inteligência artificial generativa.
Data de uso: 08 e 09 dez. 2026.
Finalidade: ajuda na geração do código, dos scripts SQL e correção de erros.
Arquivos impactados: src/, database/, .env.example, .gitignore, README.md
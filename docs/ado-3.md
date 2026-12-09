# ADO 3

## Camadas
- `routes`: olha a URL e o método e chama a função certa
- `controllers`: confere os dados e responde
- `models`: faz os comandos SQL

Separando assim, quando dá erro fica mais fácil achar onde ele está.

## CRUD de marcas
Dá para listar, buscar, cadastrar, editar e apagar marcas em `/brands`.

## Validação e erros
- 400: dados faltando ou JSON inválido
- 404: não encontrado
- 405: método não permitido
- 409: marca repetida ou marca que ainda tem perfumes
- 500: erro no servidor
# 📦 Projeto Node.js - API de Transferências e Usuários

## 🧩 Descrição
Este projeto é uma **API desenvolvida em Node.js com Express e suporte a GraphQL**, que permite o gerenciamento de **usuários e transferências bancárias**.  
O objetivo é disponibilizar endpoints **REST e GraphQL** para autenticação, cadastro, consulta e operações de transferência entre contas.

---

## 🚀 Tecnologias Utilizadas
- **Node.js**
- **Express**
- **GraphQL**
- **JWT (JSON Web Token)** para autenticação
- **Swagger** para documentação
- **Jest / Supertest** para testes automatizados
- **Arquitetura MVC (Model, View, Controller)**

---

## 🗂️ Estrutura do Projeto
```
├── app.js
├── server.js
├── routes.js
├── controller/
│   ├── userController.js
│   └── transferController.js
├── service/
│   ├── userService.js
│   └── transferService.js
├── model/
│   ├── userModel.js
│   └── transferModel.js
├── middleware/
│   └── authenticateToken.js
├── graphql/
│   ├── app.js
│   ├── resolvers.js
│   ├── typeDefs.js
│   └── server.js
├── test/
│   ├── rest/
│   └── graphql/
├── swagger.json
└── package.json
```

---

## ⚙️ Instalação e Execução

1️⃣ **Clonar o repositório**
 ```sh
   git clone <repo-url>
   cd pgats-02-api
   ```

2️⃣ **Instalar dependências**
```sh
   npm install express swagger-ui-express bcryptjs
   ```

3️⃣ **Executar o servidor**
```sh
  node server.js
  ```

A API será iniciada em:  
➡️ `http://localhost:3000`

---

## 🔐 Autenticação
O projeto utiliza **JWT (Bearer Token)**.  
Para acessar rotas protegidas, envie o token no header:

```
Authorization: Bearer <seu_token_aqui>
```

---

## 🧠 Endpoints Principais (REST)

| Método | Rota         | Descrição |
|--------|---------------|------------|
| POST   | /login        | Autentica um usuário e retorna um token JWT |
| POST   | /register     | Cadastra um novo usuário |
| GET    | /users        | Lista todos os usuários |
| POST   | /transfer     | Realiza uma transferência entre contas |
| GET    | /transfers    | Lista todas as transferências realizadas |

---

## 🧪 Testes Automatizados
Execute todos os testes REST e GraphQL:
```bash
npm test
```

A estrutura cobre testes de:
- Endpoints REST
- GraphQL resolvers
- Casos de sucesso e erro
- Integração com autenticação JWT

---

## 📘 Documentação Swagger
Acesse a documentação completa dos endpoints REST em:  
➡️ `http://localhost:3000/api-docs`

---
## ✅ Testes Automatizados (Supertest / Mocha / Chai)
Exemplo dos resultados obtidos após a execução dos testes automatizados:

## 📊 Relatórios
Resultado dos testes com Supertest
O relatório completo do Supertest pode ser visualizado no arquivo abaixo:

📂 [`mochawesome-report\mochawesome.html`](./mochawesome-report/mochawesome.html)

![Login](image.png)
![Register](image-1.png)
![Transfer List](image-2.png)
![Transfer](image-3.png)
![Users](image-4.png)

---

# 🧭 Testes de Performance com K6

## 🚀 Escopo
Foram elaborados **testes automatizados de performance** baseados na collection **“PGATS02-API”** de Julio de Lima, simulando operações de **cadastro de usuários** e **transferências de valores**.

---

## 🧰 Ferramentas Utilizadas
- 🧪 **K6** → criação e automação dos testes de carga  
- 📊 **Grafana** → visualização dos resultados via dashboards interativos

---

## 📂 Collections
- Caminho: `collections/Api_transferência.postman_collection.json`  
- O token é gerado automaticamente ao realizar a requisição de **login**.

---

## ⚙️ Pré-Condições
- Node.js e Express instalados localmente  
- K6 instalado na máquina  
- Conta no Grafana configurada  
- Servidor local executando com:
  ```bash
  node server.js
  ```
- A aplicação deve estar disponível em:  
  🔗 `http://localhost:3000`

- Para operações de **transferência**, é necessário um token JWT válido.

---

## 🧾 Requisitos de Teste
| Requisito | Resultado Esperado |
|------------|--------------------|
| Cadastrar usuário | Retorna **201** |
| Logar usuário | Retorna **201** |
| Listar usuários | Retorna **200** |
| Realizar transferência | Retorna **201** |
| Listar transferências | Retorna **201** |

---

## 🗺️ Mapeamento dos Campos da API
| Campo | Descrição | Tipo | Obrigatório |
|--------|------------|------|-------------|
| username | Nome do usuário | texto | ✅ |
| password | Senha do usuário | texto | ✅ |
| favorecidos | Lista de favorecidos | texto | ❌ |
| from | Remetente da transferência | texto | ✅ |
| to | Destinatário da transferência | texto | ✅ |
| value | Valor a ser transferido | número | ✅ |
| token | Token JWT de autenticação | texto | ❌ |

---

## 📁 Estrutura dos Scripts
Pasta de scripts K6:
```
test/k6/
└── Desafio03.js
```

---

## ▶️ Executando os Testes de Performance

No terminal, dentro da pasta do projeto:
```bash
k6 run --out web-dashboard=export=Relatorio.html test/k6/Desafio03.js
```

**Observações:**
1. Certifique-se de que **K6** e **Node.js** estão instalados.  
2. O servidor local deve estar ativo (`node server.js`) antes da execução.

---

## 📊 Relatórios

O relatório completo pode ser visualizado aqui:  
📂 [`test/k6/Relatorio/Relatorio.html`](./test/k6/Relatorio/Relatorio.html)

![alt text](image-7.png)
![alt text](image-8.png)
![alt text](image-9.png)
![alt text](image-10.png)
![alt text](image-11.png)
---

## 📈 Análise dos Resultados

Os testes foram executados com sucesso ✅

**Thresholds definidos:**
```js
http_req_failed: ['rate < 0.20'], // Erros HTTP < 0.20%
http_req_duration: ['p(95) < 100'], // 95% das respostas abaixo de 100ms
checks: ['rate > 0.95'] // 95% dos checks devem passar
```

**Resultados:**  
- StatusCodes dentro do esperado  
- Tempo de resposta dentro dos limites  
- Nenhum erro crítico identificado  

---

## 👥 Integrantes do Grupo
| Nome | E-mail |
|------|--------|
| Ana Carolina Rossi | anacarolinaragghianti@hotmail.com |
| Antonio Gonçalves Martins | agmartins2018@gmail.com |
| Norton Berbeti | *email* |
| Ricardo Rodrigues | *email* |
| Diego Rodrigues | diego.rodriguestti@gmail.com |

const request = require("supertest");
const { expect } = require("chai");
const { it } = require("mocha");
const { obterToken } = require("../helpers/autenticacao.js");
const postUsersRegister = require("../fixture/postUsersRegister.json");

describe("Login", () => {
  beforeEach(async () => {
    token = await obterToken("julio.lima", "123456");
  });

  describe("POST /users/register", () => {
    it("1) Registrar novo usuário com sucesso", async () => {
      const bodyRegister = { ...postUsersRegister };
      const random = Math.floor(Math.random() * 100000);
      bodyRegister.username = `${bodyRegister.username}${random}`;

      const res = await request("http://localhost:3000")
        .post("/users/register")
        .set("Content-Type", "application/json")
        .send(bodyRegister);

      expect(res.status).to.equal(201);
      expect(res.body.username).to.equal(bodyRegister.username);
      expect(res.body.favorecidos[0]).to.equal(bodyRegister.favorecidos[0]);
      expect(res.body.saldo).to.equal(10000);
    });

    it("2) Erro ao registrar usuário já existente", async () => {
      const bodyRegister = { ...postUsersRegister };

      const res = await request("http://localhost:3000")
        .post("/users/register")
        .set("Content-Type", "application/json")
        .send(bodyRegister);

      expect(res.status).to.equal(400);
      expect(res.body).to.have.property("error", "Usuário já existe");
    });
  });

  describe("POST /users/login", () => {
    it("3) Logar com sucesso", async () => {
      const bodyRegister = { ...postUsersRegister };
      const res = await request("http://localhost:3000")
        .post("/users/login")
        .set("Content-Type", "application/json")
        .send(bodyRegister);
        
      expect(res.status).to.equal(200);
      expect(res.body.user.username).to.equal(bodyRegister.username);
      expect(res.body.user.favorecidos[0]).to.equal(bodyRegister.favorecidos[0]);
      expect(res.body.user.saldo).to.not.be.null;
      expect(res.body.token).to.not.be.empty;
    });

    it("4) Logar com usuario não cadastrado", async () => {
      const bodyRegister = { ...postUsersRegister };
      bodyRegister.username = `${bodyRegister.username}xpto`;

      const res = await request("http://localhost:3000")
        .post("/users/login")
        .set("Content-Type", "application/json")
        .send(bodyRegister);
       
      expect(res.status).to.equal(401);
    });
  });

  describe("GET /users", () => {
    it("5) Listar usuários com sucesso", async () => {
      const res = await request("http://localhost:3000")
        .get("/users")
        .set("Authorization", `Bearer ${token}`);

      expect(res.status).to.equal(200);
      expect(res.body).to.not.be.empty;
    });
  });
});

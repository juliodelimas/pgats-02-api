const request = require("supertest");
const { expect } = require("chai");
const { it } = require("mocha");
const { obterToken } = require("../helpers/autenticacao.js");
const postUsersRegister = require("../fixture/postUsersRegister.json");
const postTransfer = require("../fixture/postTransfer.json");

describe("Transferências", () => {
  beforeEach(async () => {
    token = await obterToken("julio.lima", "123456");
  });

  describe("POST /transfers", () => {
    it("6) Realizar transferência com sucesso", async () => {
      const bodyRegister = { ...postUsersRegister };
      const bodyTransfer = { ...postTransfer };

      const res = await request("http://localhost:3000")
        .post("/transfers")
        .set("Content-Type", "application/json")
        .set("Authorization", `Bearer ${token}`)
        .send({
          'from': bodyTransfer.from,
          'to': bodyTransfer.to,
          'value': bodyTransfer.value
        });

      expect(res.status).to.equal(201);
      expect(res.body.from).to.equal(bodyTransfer.from);
      expect(res.body.to).to.equal(bodyTransfer.to);
      expect(res.body.value).to.equal(bodyTransfer.value);
      expect(res.body.date).to.not.be.empty;
    });

    it("7) Realizar transferência para usuário inexistente", async () => {
      const bodyRegister = { ...postUsersRegister };
      const bodyTransfer = { ...postTransfer };
      bodyTransfer.to = `${bodyTransfer.to}xpto`;

      const res = await request("http://localhost:3000")
        .post("/transfers")
        .set("Content-Type", "application/json")
        .set("Authorization", `Bearer ${token}`)
        .send({
          'from': bodyTransfer.from,
          'to': bodyTransfer.to,
          'value': bodyTransfer.value
        });

      expect(res.status).to.equal(400);
      expect(res.body).to.have.property("error", "Usuário remetente ou destinatário não encontrado");
    });
    it("8) Realizar transferência para Token não fornecido ou inválido", async () => {
      const bodyRegister = { ...postUsersRegister };
      const bodyTransfer = { ...postTransfer };
      bodyTransfer.to = `${bodyTransfer.to}xpto`;

      const res = await request("http://localhost:3000")
        .post("/transfers")
        .set("Content-Type", "application/json")
        .set("Authorization", `TokenInvalido`)
        .send({
          'from': bodyTransfer.from,
          'to': bodyTransfer.to,
          'value': bodyTransfer.value
        });

      expect(res.status).to.equal(401);
      expect(res.body).to.have.property("message", "Token não fornecido.");
    });
  });

  describe("GET /transfers", () => {
    it("9) Listar transferência com sucesso", async () => {
      const bodyRegister = { ...postUsersRegister };

      const res = await request("http://localhost:3000")
        .get("/transfers")
        .set("Authorization", `Bearer ${token}`)

      expect(res.status).to.equal(200);
      expect(res.body).to.not.be.empty;
    });
    it("10) Listar transferência com Token não fornecido ou inválido", async () => {
      const bodyRegister = { ...postUsersRegister };

      const res = await request("http://localhost:3000")
        .get("/transfers")
        .set("Authorization", 'TokenInvalido')

      expect(res.status).to.equal(401);
      expect(res.body).to.not.be.empty;
    });
  });
});

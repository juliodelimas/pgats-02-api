const request = require('supertest');
const chai = require('chai');
const expect = chai.expect;
const app = require('../../graphql/app');

describe('GraphQL API Tests - Novos', function() {
  it('deve retornar erro para query inválida', async function() {
    const res = await request(app)
      .post('/graphql')
      .send({ query: '{ rotaInexistente }' });
    expect(res.status).to.equal(400);
    expect(res.body).to.have.property('errors');
  });

  it('deve retornar erro ao tentar acessar dados protegidos sem autenticação', async function() {
    const res = await request(app)
      .post('/graphql')
      .send({ query: '{ transferencias { id valor } }' });
  expect(res.status).to.equal(400);
  });
});

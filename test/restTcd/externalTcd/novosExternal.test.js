const request = require('supertest');
const chai = require('chai');
const expect = chai.expect;
const app = require('../../../server'); // ajuste se necessário

describe('External API Tests - Novos', function() {
  it('deve retornar 404 para rota inexistente', async function() {
    const res = await request(app)
      .get('/rota-inexistente');
    expect(res.status).to.equal(404);
  });

  it('deve falhar ao criar transferência sem autenticação', async function() {
    const res = await request(app)
      .post('/transfers')
      .send({ from: 'conta1', to: 'conta2', amount: 100 });
    expect(res.status).to.be.oneOf([401, 403]);
  });
});

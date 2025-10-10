// Bibliotecas
const request = require('supertest');
const { expect, use } = require('chai');

const chaiExclude = require('chai-exclude');
use(chaiExclude)

require('dotenv').config();

let token;

// Testes
describe('TransferExternal', () => {
    describe('POST /transfers', () => {
        before(async () => {
            const login = require('../fixture/requisicoes/login/login.json');

            const respostaLogin = await request('http://localhost:3000')
                .post('/users/login')
                .send(login);


            token = respostaLogin.body.token;
        });

        it('Quando informo valores válidos eu tenho sucesso com 201 CREATED', async () => {

            const postTransfer = require('../fixture/requisicoes/transferencias/postTransfer.json');
            
            const resposta = await request('http://localhost:3000')
                .post('/transfers')
                .set('Content-Type', 'application/json')
                .set('Authorization', `Bearer ${token}`)
                .send(postTransfer);


            expect(resposta.status).to.equal(201);

    //     const testesDeErrosDeNegocio = require('../fixture/requisicoes/transferencias/postTransferWithErrors.json');
    //     testesDeErrosDeNegocio.forEach(teste => {
    //         it(`Testando a regra relacionada a ${teste.nomeDoTeste}`, async () => {
    //             const postTransfer = require('../fixture/requisicoes/transferencias/postTransfer.json');

    //             const resposta = await request(process.env.BASE_URL_REST)
    //                 .post('/transfers')
    //                 .set('Authorization', `Bearer ${token}`)
    //                 .send(teste.postTransfer);
                
    //             expect(resposta.status).to.equal(teste.statusCode);
    //             expect(resposta.body).to.have.property('error', teste.mensagemEsperada)
    //         });
         });

          it('Quando não informo token valido deve retorma 401', async () => {
            const postTransfer = require('../fixture/requisicoes/transferencias/postTransfer.json');
            
            const resposta = await request('http://localhost:3000')
                .post('/transfers')
                .send(postTransfer);

            expect(resposta.status).to.equal(401);
            
            // Validação com um Fixture
            const respostaEsperada = require('../fixture/respostas/tokenNãoInformadoDeveRetorna401.json')
            expect(resposta.body)
                .excluding('date')
                .to.deep.equal(respostaEsperada);
        });

        it('Quando não informo os campos válidos deve retorna 400', async () => {
            const postTransfer = require('../fixture/requisicoes/transferencias/postTransferInvalid.json');
            
            const resposta = await request('http://localhost:3000')
                .post('/transfers')
                .set('Authorization', `Bearer ${token}`)
                .send(postTransfer);

            expect(resposta.status).to.equal(400);
      });

    });
    
});
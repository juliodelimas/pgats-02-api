const request = require('supertest');
const { expect } = require('chai');
require('dotenv').config();
const { gerarUsuario } = require('../helpers/gerarUsuario');
const userData = require('../fixtures/postUsersRegister.json');


describe('POST /users/register', () => {


    describe('Quando o usuário envia dados válidos deve retornar 201 Created', () => {
        it('Retorna o status 201 e a mensagem de sucesso', async () => {
            const username = gerarUsuario();
            const response = await request(process.env.BASE_URL)
                .post('/users/register')
                .send({
                    ...userData,
                    username,
                })
                expect(response.status).to.equal(201)
                expect(response.body.username).to.equal(username)
               
            })
    });

    describe('Quando o usuário já existe deverá retornar 400 Bad Request', () => {
        it('Usuário já existente', async () => {
            const response = await request(process.env.BASE_URL)
                .post('/users/register')
                .send({
                    username: 'brenaa.vitoria',
                    password: '123456',
                    favorecidos: []
                })
            expect(response.status).to.equal(400)
            expect(response.body.error).to.equal('Usuário já existe')
        });
    });
})
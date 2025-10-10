const request = require('supertest');
const { expect } = require('chai');

describe('Register', () =>{
    describe('POST /users/register', () => {
        it('Deve retornar 201 quando usuario novo com sucesso for cadastrado', async () =>{
            const usernameUnico = `usuario_${Date.now()}`; // gera um nome único

            const resposta = await request('http://localhost:3000')
                .post('/users/register')
                .set('Content-Type', 'application/json')
                .send({
                    'username': 'desafio'+usernameUnico,
                    'password': 'teste@123',
                    'avorecidos': [
                        'Login'
                    ]
                })

            console.log(resposta.status)
            console.log(resposta.body)    

            expect(resposta.status).to.equal(201);

        })

        it('Deve retornar falha 400 quando usuario ja registrado tenta se cadastrar novamente', async () =>{
            const registerCreat = require('../fixture/requisicoes/register/registerCreate.json');
            
            const resposta = await request('http://localhost:3000')
                .post('/users/register')
                .set('Content-Type', 'application/json')
                .send(registerCreat)

            console.log(resposta.status)
            console.log(resposta.body)    

            expect(resposta.status).to.equal(400);

        })
    })

})
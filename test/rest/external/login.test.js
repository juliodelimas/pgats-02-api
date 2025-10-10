const request = require('supertest');
const { expect } = require('chai');

describe('Login', () =>{
    describe('POST /users/login', () => {
        it('Deve retornar Login bem-sucedido 200', async () =>{
            const login = require('../fixture/requisicoes/login/login.json');
            
            const resposta = await request('http://localhost:3000')
                .post('/users/login')
                .set('Content-Type', 'application/json')
                .send(login)

            console.log(resposta.status)
            console.log(resposta.body)    

            expect(resposta.status).to.equal(200);

            const token = resposta.body.token;
            console.log("Token capturado: "+token)

        })

        const loginError = require('../fixture/requisicoes/login/postLoginWithErrors.json');
        loginError.forEach(teste => { 
            it(`Testando a regra relacionada a ${teste.nomeDoTeste}`, async () => {
                const resposta = await request('http://localhost:3000')
                    .post('/users/login')
                    .set('Content-Type', 'application/json')
                    .send(teste.postLogin)

                console.log(resposta.status)
                console.log(resposta.body)    

                expect(resposta.status).to.equal(400);
            })
    });

})
})
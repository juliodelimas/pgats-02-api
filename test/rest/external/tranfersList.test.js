const request = require('supertest');
const { expect } = require('chai');

let token;

describe('Tranfers List', () =>{
    describe('POST /transfers', () => {
            before(async () => {
                const login = require('../fixture/requisicoes/login/login.json');
    
                const respostaLogin = await request('http://localhost:3000')
                    .post('/users/login')
                    .send(login);
    
               token = respostaLogin.body.token;
            });
        it('Deve retornar 200 com lista de transferencia', async () =>{            
            const resposta = await request('http://localhost:3000')
                .get('/transfers')
                .set('Authorization', `Bearer ${token}`)
                .set('Content-Type', 'application/json')

            console.log(resposta.status)
            console.log(resposta.body)    

            expect(resposta.status).to.equal(200);
        });

        it('Deve retornar 403 quando token não informado', async () =>{  
            token = 'nao tem token';          
            const resposta = await request('http://localhost:3000')
                .get('/transfers')
                .set('Authorization', `Bearer ${token}`)
                .set('Content-Type', 'application/json')

            console.log(resposta.status)
            console.log(resposta.body)    

            expect(resposta.status).to.equal(403);
        })

    })

    
})
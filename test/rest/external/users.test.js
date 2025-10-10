const request = require('supertest');
const { expect } = require('chai');

describe('Users', () =>{
    describe('GET /users', () => {
        it('Deve retornar 200 com lista de usuarios', async () =>{            
            const resposta = await request('http://localhost:3000')
                .get('/users')
                .set('Content-Type', 'application/json')

            console.log(resposta.status)
            console.log(resposta.body)    

            expect(resposta.status).to.equal(200);
        })
    })

})
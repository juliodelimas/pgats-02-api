const request = require('supertest');
const postRegister = require('../fixture/postUsersRegister.json');

const obterToken = async (username, password) => {
    const bodyLogin = {...postRegister }
    const respostaLogin = await request('http://localhost:3000') 
                    .post('/users/login')
                    .set('Content-Type', 'application/json')
                    .send(bodyLogin)
    
                return respostaLogin.body.token;
}

module.exports = { 
    obterToken 
}
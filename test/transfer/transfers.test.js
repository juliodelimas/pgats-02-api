const request = require('supertest')
const { expect, use } = require('chai')
const chaiExclude = require('chai-exclude')
use(chaiExclude)
const loginFixture = require('../fixtures/login.json')
const transferFixture = require('../fixtures/transfers.json')
require('dotenv').config()

describe('/transfers', () => {
    let token

    before(async () => {
            const resposta = await request(process.env.BASE_URL)
                .post('/users/login')
                .send(loginFixture.request)

            expect(resposta.status).to.equal(200)
            token = resposta.body.token
    })

    describe('GET', () => {
        it('deve consultar com sucesso as transferências já realizadas', async () => {
            const resposta = await request(process.env.BASE_URL)
                .get('/transfers')
                .set('Authorization', `Bearer ${token}`)

            expect(resposta.status).to.equal(200)
            expect(resposta.body).to.be.an('array')
            expect(resposta.body.length).to.be.greaterThan(0)
        })
    })

    describe('POST', () => {
        it('deve realizar uma nova transferência com sucesso', async () => {
            const resposta = await request(process.env.BASE_URL)
                .post('/transfers')
                .set('Authorization', `Bearer ${token}`)
                .send(transferFixture.request)

            expect(resposta.status).to.equal(201)
            expect(resposta.body).excluding('date').to.deep.equal(transferFixture.response)

            const date = new Date(resposta.body.date)
            const hoje = new Date()

            expect(date.getFullYear()).to.equal(hoje.getFullYear())
            expect(date.getMonth()).to.equal(hoje.getMonth())
            expect(date.getDate()).to.equal(hoje.getDate())
        })
    })
})
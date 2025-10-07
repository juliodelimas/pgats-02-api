import http from 'k6/http'
import { check, sleep } from 'k6'

const transferData = JSON.parse(open('./fixtures/transfersGet.json'))

export const options = {
    stages: [
        { duration: '10s', target: 20 },
        { duration: '30s', target: 20 },
        { duration: '10s', target: 0 },
    ],
    thresholds: {
    http_req_failed: ['rate<0.01'],
    http_req_duration: ['p(95)<1000'],
  }
}

export function setup() {
    const url = `${__ENV.BASE_URL}/users/login`

    const body = JSON.stringify(transferData.user)

    const params = {
        headers: {
            'Content-Type': 'application/json',
        },
    }
    const resposta = http.post(url, body, params)

    check(resposta, { '(login) status code é 200': (r) => r.status == 200 })

    const token = resposta.json('token')

    return { token }
}

export default (data) => {

    const url = `${__ENV.BASE_URL}/transfers`

    const params = {
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${data.token}`,
        },
    }

    const resposta = http.get(url, params)

    check(resposta, { '(transfer) status code é 200': (r) => r.status == 200 })
    
    sleep(1)
}
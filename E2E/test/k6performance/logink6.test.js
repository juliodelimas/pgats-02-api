import http from 'k6/http';
import { sleep,check } from 'k6';
const postUsersRegister = JSON.parse(open('../../fixture/postUsersRegister.json'));
import { pegarBaseURL } from '../../utils/variables.js';




export const options = {
  iterations: 1,
};

export default function () {
  const url = pegarBaseURL() + '/users/register';
  const payload = JSON.stringify(postUsersRegister);
  const params = { headers: { 'Content-Type': 'application/json' } };

  const res = http.post(url, payload, params);


  check(res, {
    'Validar que o status é 201': (r) => r.status === 201,
  })
  console.log(res)
  sleep(1);
}

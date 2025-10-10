import http from "k6/http";
import { sleep, check } from "k6";
import { pegarBaseURL } from "../../utils/variables.js";

const postRegister = JSON.parse(open('../../fixture/postUsersRegister.json'));

export const options = {
  iterations: 1,
    // stages: [
    //   { duration: '5s', target: 10 },
    //   { duration: '20s', target: 10 },
    //   { duration: '5s', target: 0 }
    // ],
    // thresholds: {
    //   http_req_duration: ['p(90)<3000', 'max<5000'],
    //   http_req_failed: ['rate<0.01'],
    // }
};

export default function () {

  const url = pegarBaseUrl() + "/users/register";
  const random = Math.floor(Math.random() * 100000);
  const username = `user${random}`;

  const payload = JSON.stringify({
    username: username,
    password: "123456",
    favorecidos:  [
		"child"
	]
  });

  const params = {
    headers: {
      "Content-Type": "application/json"
    },
  };

  const resposta = http.post(url, payload, params);

  check(resposta, {
    "Validar que o Status é 201": (r) => r.status === 201,
  });

  sleep(1);
}

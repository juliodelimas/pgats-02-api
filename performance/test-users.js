import http from 'k6/http';
import { check, sleep } from 'k6';

// Configuração do teste de carga
export let options = {
  vus: 10,           // número de usuários virtuais simultâneos
  duration: '30s',   // tempo total de execução do teste
};

export default function () {
  // URL do endpoint
  const url = 'http://localhost:3000/users/register';

  // Geração dinâmica de nome de usuário para evitar conflito
  const random = Math.floor(Math.random() * 10000);
  const payload = JSON.stringify({
    username: `k6user_${random}`,
    password: '123456',
    favorecidos: []
  });

  // Cabeçalhos HTTP
  const params = {
    headers: {
      'Content-Type': 'application/json',
    },
  };

  // Envio da requisição POST
  const res = http.post(url, payload, params);

  // Validações (checks)
  check(res, {
    'status é 201 Created': (r) => r.status === 201,
    'resposta contém username': (r) => r.body.includes(`k6user_${random}`),
  });

  // Intervalo entre as requisições (simula comportamento humano)
  sleep(1);
}

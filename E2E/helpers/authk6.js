import http from "k6/http";
const postLogin = JSON.parse(open('../fixture/postUsersLogin.json')); // ✅ Relativo
import { pegarBaseURL } from "/Users/djalmamelos/Projects/pgats-02-api/E2E/utils/variables.js";

export function obterToken() {
    const url = pegarBaseURL() + "/users/login";
    
    const payload = JSON.stringify(postLogin);
    
    const params = {
        headers: {
            "Content-Type": "application/json",
        },
    };
    
    const res = http.post(url, payload, params);
    return res.json("token");
}
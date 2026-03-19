import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3001/api/auth",
});

export async function signupUser(payload) {
  const { data } = await api.post("/signup", payload);
  return data;
}

export async function loginUser(payload) {
  const { data } = await api.post("/login", payload);
  return data;
}

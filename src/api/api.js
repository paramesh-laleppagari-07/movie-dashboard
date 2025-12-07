import axios from 'axios';

export const api = axios.create({
  baseURL: 'https://6929c0349d311cddf34b1f27.mockapi.io/api/v1/movies',
  headers: { 'Content-Type': 'application/json' }
});


export function handleError(err) {
  console.error("API ERROR:", err);
  throw err;
}

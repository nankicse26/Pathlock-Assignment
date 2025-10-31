npm create vite@latest frontend-react -- --template react-ts
cd frontend-react
npm install axios react-router-dom



import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_BASE ?? "http://localhost:5000"
});

export default API;

export interface Task {
  id: number;
  description: string;
  isCompleted: boolean;
  createdAt: string;
}

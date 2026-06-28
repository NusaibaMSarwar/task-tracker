import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api/tasks";

const client = axios.create({
  baseURL: API_URL,
  headers: { "Content-Type": "application/json" },
});

// Unwraps { success, data } envelopes and turns API errors into readable messages.
const unwrap = (promise) =>
  promise
    .then((res) => res.data.data)
    .catch((err) => {
      const message =
        err.response?.data?.message || err.message || "Something went wrong";
      throw new Error(message);
    });

export const fetchTasks = (params = {}) => unwrap(client.get("/", { params }));

export const fetchTask = (id) => unwrap(client.get(`/${id}`));

export const createTask = (payload) => unwrap(client.post("/", payload));

export const updateTask = (id, payload) => unwrap(client.put(`/${id}`, payload));

export const deleteTask = (id) => unwrap(client.delete(`/${id}`));

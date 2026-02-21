import axios from "axios";

export const api = axios.create({
  baseURL: "https://api.github.com/",
  headers: {
    Accept: "application/vnd.github+json",
  },
});

export const searchUsers = (name: string, limit?: number) => {
  return api.get("search/users", { params: { q: name, per_page: limit } });
};

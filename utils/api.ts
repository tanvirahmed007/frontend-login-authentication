const API_BASE = "http://localhost:4000/api";

export const api = async (url: string, options: any = {}) => {
  const token = localStorage.getItem("token");

  options.headers = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const res = await fetch(`${API_BASE}${url}`, options);

  if (res.status === 401) {
    throw new Error("Unauthorized");
  }

  return res.json();
};

export const login = (userId: string, password: string) =>
  api("/auth/login", {
    method: "POST",
    body: JSON.stringify({ userId, password }),
  });

export const getMe = () => api("/auth/me");

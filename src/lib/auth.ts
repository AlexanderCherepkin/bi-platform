import { jwtDecode } from "jwt-decode";

export type Role = "admin" | "ceo" | "cfo" | "sales_head" | "manager" | "viewer";

export interface User {
  username: string;
  role: Role;
}

const TOKEN_KEY = "bi_access_token";

export function setToken(token: string) {
  if (typeof window !== "undefined") {
    localStorage.setItem(TOKEN_KEY, token);
  }
}

export function getToken(): string | null {
  if (typeof window !== "undefined") {
    return localStorage.getItem(TOKEN_KEY);
  }
  return null;
}

export function clearToken() {
  if (typeof window !== "undefined") {
    localStorage.removeItem(TOKEN_KEY);
  }
}

export function parseToken(token: string): User | null {
  try {
    const payload = jwtDecode<{ sub: string; role?: Role }>(token);
    return {
      username: payload.sub,
      role: payload.role || "viewer",
    };
  } catch {
    return null;
  }
}

export function getCurrentUser(): User | null {
  const token = getToken();
  if (!token) return null;
  return parseToken(token);
}

export function hasRole(user: User | null, ...allowed: Role[]): boolean {
  if (!user) return false;
  return allowed.includes(user.role);
}

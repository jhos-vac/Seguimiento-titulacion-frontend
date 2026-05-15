// src/services/adminUserService.ts
import { api } from "../api/api";
import type { CreateUserRequest, UserResponse } from "../utils/typesService";


export async function createUser(req: CreateUserRequest): Promise<UserResponse> {
  const res = await api.post<UserResponse>("/admin/users", req);
  return res.data;
}

export async function listUsers(role?: string): Promise<UserResponse[]> {
  const res = await api.get<UserResponse[]>("/admin/users", {
    params: role ? { role } : undefined,
  });
  return res.data;
}

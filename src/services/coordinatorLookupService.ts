// src/services/coordinatorLookupService.ts
import { api } from "../api/api";
import type { CareerOption, UserOption } from "../utils/typesService";



export async function listTutorsForCoordinator(periodId: number): Promise<UserOption[]> {
  const res = await api.get<any[]>("/coordinator/tutors", {
    params: { periodId },
  });

  return (res.data ?? []).map((u) => ({
    id: Number(u.id),
    fullName: String(u.fullName ?? ""),
    username: String(u.username ?? ""),
    email: String(u.email ?? ""),
  }));
}

export async function listCareers(): Promise<CareerOption[]> {
  const res = await api.get<CareerOption[]>("/careers");
  return res.data ?? [];
}

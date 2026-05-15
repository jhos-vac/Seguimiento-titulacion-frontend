import { api } from "../api/api";
import type { CreatePredefenseWindowRequest, PredefenseWindowDto } from "../utils/typesService";



export async function createWindow(req: CreatePredefenseWindowRequest) {
  const res = await api.post<PredefenseWindowDto>("/admin/predefense/windows", req);
  return res.data;
}

export async function listWindows(periodId?: number) {
  const res = await api.get<PredefenseWindowDto[]>("/admin/predefense/windows", {
    params: periodId ? { periodId } : undefined,
  });
  return res.data ?? [];
}

export async function closeWindow(windowId: number) {
  await api.post(`/admin/predefense/windows/${windowId}/close`);
}

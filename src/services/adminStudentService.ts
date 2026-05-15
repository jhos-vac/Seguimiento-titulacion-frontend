import { api } from "../api/api";
import type { AdminStudentRow, ImportBatchResponse } from "../utils/typesService";

export async function importStudentsXlsx(file: File, academicPeriodId: number) {
  const fd = new FormData();
  fd.append("file", file);

  const res = await api.post("/admin/students/import/xlsx", fd, {
    params: { academicPeriodId }, // ✅ coincide con tu controller de import
    headers: { "Content-Type": "multipart/form-data" },
  });

  return res.data as ImportBatchResponse;
}

// ✅ LISTA POR PERIODO (usa academicPeriodId)
export async function listStudents(academicPeriodId?: number) {
  const { data } = await api.get<AdminStudentRow[]>("/admin/students", {
    params: academicPeriodId ? { academicPeriodId } : undefined,
  });
  return Array.isArray(data) ? data : [];
}

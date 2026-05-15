import { api } from "../api/api";
import type { AcademicPeriodDto } from "../utils/typesService";

export async function listAcademicPeriods(onlyActive?: boolean) {
  const res = await api.get<AcademicPeriodDto[]>("/admin/academic-periods", {
    params: { onlyActive },
  });
  return res.data;
}

import { api } from "../api/api";
import type { AssignProjectRequest, CreateIncidentRequest, CreateObservationRequest, StudentDetailDto } from "../utils/typesService";

/** ✅ GET detalle con periodId */
export async function getStudentDetail(
  id: number | string,
  periodId: number
): Promise<StudentDetailDto> {
  const res = await api.get<StudentDetailDto>(`/coordinator/students/${id}`, {
    params: { periodId },
  });
  return res.data;
}

/** ✅ POST incidencia con periodId */
export async function createIncident(
  studentId: number | string,
  periodId: number,
  body: CreateIncidentRequest
) {
  await api.post(`/coordinator/students/${studentId}/incidents`, body, {
    params: { periodId },
  });
}

/** ✅ POST observación con periodId */
export async function createObservation(
  studentId: number | string,
  periodId: number,
  body: CreateObservationRequest
) {
  await api.post(`/coordinator/students/${studentId}/observations`, body, {
    params: { periodId },
  });
}

/** ✅ POST asignación proyecto+tutor con periodId */
export async function assignProject(
  studentId: number | string,
  periodId: number,
  body: AssignProjectRequest
) {
  await api.post(`/coordinator/students/${studentId}/assign`, body, {
    params: { periodId },
  });
}

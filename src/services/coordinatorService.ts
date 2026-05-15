import { api } from "../api/api";
import type { AssignProjectRequest, CoordinatorStudentRow, CreateIncidentRequest, CreateObservationRequest, StudentDetailDto } from "../utils/typesService";

// ✅ DETAIL (2 argumentos)
export async function getStudentDetail(
  id: number | string,
  periodId: number
): Promise<StudentDetailDto> {
  const res = await api.get<StudentDetailDto>(`/coordinator/students/${id}`, {
    params: { periodId },
  });
  return res.data;
}

// ✅ CREATE INCIDENT (3 argumentos)
export async function createIncident(
  studentId: number | string,
  periodId: number,
  body: CreateIncidentRequest
) {
  await api.post(`/coordinator/students/${studentId}/incidents`, body, {
    params: { periodId },
  });
}

// ✅ CREATE OBSERVATION (3 argumentos)
export async function createObservation(
  studentId: number | string,
  periodId: number,
  body: CreateObservationRequest
) {
  await api.post(`/coordinator/students/${studentId}/observations`, body, {
    params: { periodId },
  });
}

// ✅ ASSIGN PROJECT + TUTOR (3 argumentos)
export async function assignProject(
  studentId: number | string,
  periodId: number,
  body: AssignProjectRequest
) {
  // ⚠️ Ajusta el endpoint si tu backend lo tiene diferente
  await api.post(`/coordinator/students/${studentId}/assign-project`, body, {
    params: { periodId },
  });
}
export async function listCoordinatorStudents(periodId: number): Promise<CoordinatorStudentRow[]> {
  const res = await api.get<CoordinatorStudentRow[]>("/coordinator/students", {
    params: { periodId },
  });
  return res.data;
}
